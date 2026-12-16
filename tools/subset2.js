// Rebuild subset font preserving original cmap + glyph ids (only glyph data kept for used gids, others empty)
const fs=require('fs');
const src=fs.readFileSync('C:/Windows/Fonts/msyh.ttc');
const outPath='C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/zh_subset2.ttf';
const codepoints=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/codepoints.json','utf8'));
// parse ttc: first font at offset 0x20 (we saw)
const fontOff=src.readUInt32BE(12);
function readTables(buf,base){
  const n=buf.readUInt16BE(base+4); const t={};
  for(let i=0;i<n;i++){const o=base+12+i*16;t[buf.toString('ascii',o,o+4)]={off:buf.readUInt32BE(o+8),len:buf.readUInt32BE(o+12)};}
  return t;
}
const t=readTables(src,fontOff);
const head=src.slice(t.head.off,t.head.off+t.head.len);
const maxp=src.slice(t.maxp.off,t.maxp.off+t.maxp.len);
const numGlyphs=maxp.readUInt16BE(4);
const ilf=head.readUInt16BE(50);
console.log('numGlyphs',numGlyphs,'ilf',ilf);
const loca=src.slice(t.loca.off,t.loca.off+t.loca.len);
const glyfOff=t.glyf.off;
function glyphRange(g){ const a= ilf===0? loca.readUInt16BE(g*2)*2: loca.readUInt32BE(g*4); const b= ilf===0? loca.readUInt16BE(g*2+2)*2: loca.readUInt32BE(g*4+4); return [a,b]; }
// original cmap: parse format 4 (we know it's format 4, platform 3,1)
const cmap=src.slice(t.cmap.off,t.cmap.off+t.cmap.len);
function findSub(plat,enc){ const n=cmap.readUInt16BE(2); for(let i=0;i<n;i++){const o=4+i*8; if(cmap.readUInt16BE(o)===plat && cmap.readUInt16BE(o+2)===enc) return cmap.readUInt32BE(o+4);} return -1; }
function lookup(cp){ const off=findSub(3,1); if(off<0) return 0;
  const so=off; const fmt=cmap.readUInt16BE(so);
  if(fmt!==4) return 0;
  const sx2=cmap.readUInt16BE(so+6), sc=sx2>>1;
  const endO=so+14, startO=endO+sx2+2, delO=startO+sx2, roO=delO+sx2;
  for(let s=0;s<sc;s++){ const e=cmap.readUInt16BE(endO+s*2); if(cp>e) continue; const st=cmap.readUInt16BE(startO+s*2); if(cp<st) return 0;
    const d=cmap.readInt16BE(delO+s*2), r=cmap.readUInt16BE(roO+s*2);
    if(r===0) return (cp+d)&0xFFFF;
    const idx=roO+s*2+r+(cp-st)*2; let g=cmap.readUInt16BE(idx); if(g!==0) g=(g+d)&0xFFFF; return g; }
  return 0; }
const needed=new Set();
for(const cp of codepoints){ const g=lookup(cp); if(g) needed.add(g); }
// add composite dependencies
function addDeps(g){
  const [a,b]=glyphRange(g); if(b<=a) return;
  const nc=src.readInt16BE(glyfOff+a); if(nc>=0) return;
  let p=glyfOff+a+10;
  while(true){ const cf=src.readUInt16BE(p); p+=2; const comp=src.readUInt16BE(p); p+=2;
    if(!needed.has(comp)){needed.add(comp);addDeps(comp);}
    p += (cf&1)?4:2;
    if(cf&8)p+=2; else if(cf&0x40)p+=4; else if(cf&0x80)p+=8;
    if(!(cf&0x20))break; }
}
for(const g of [...needed]) addDeps(g);
console.log('needed glyphs',needed.size,'of',numGlyphs);
// build new glyf: keep only needed glyphs (with original positions but empty others), and new loca (long)
const parts=[]; const locs=[]; let cur=0;
for(let g=0; g<numGlyphs; g++){
  locs.push(cur);
  if(needed.has(g)){
    const [a,b]=glyphRange(g);
    if(b>a){
      const buf=Buffer.from(src.slice(glyfOff+a, glyfOff+b));
      // patch composite component gids? gids unchanged -> no need
      const pad=(4-(buf.length%4))%4;
      const p= pad? Buffer.concat([buf,Buffer.alloc(pad)]):buf;
      parts.push(p); cur+=p.length;
    }
  }
}
locs.push(cur);
const newGlyf=Buffer.concat(parts);
const newLoca=Buffer.alloc(locs.length*4); locs.forEach((v,i)=>newLoca.writeUInt32BE(v,i*4));
// hhea: numberOfHMetrics = numGlyphs (long) -> use original hmtx entries per gid
const hhea=Buffer.from(src.slice(t.hhea.off,t.hhea.off+t.hhea.len));
const hmtx=src.slice(t.hmtx.off,t.hmtx.off+t.hmtx.len);
const nHM=hhea.readUInt16BE(34);
const newHmtx=Buffer.alloc(numGlyphs*4);
for(let g=0; g<numGlyphs; g++){
  let adv, lsb;
  if(g<nHM){ adv=hmtx.readUInt16BE(g*4); lsb=hmtx.readInt16BE(g*4+2); }
  else { adv=hmtx.readUInt16BE((nHM-1)*4); lsb=hmtx.readInt16BE(nHM*4 + (g-nHM)*2); }
  newHmtx.writeUInt16BE(adv,g*4); newHmtx.writeInt16BE(lsb,g*4+2);
}
hhea.writeUInt16BE(numGlyphs, 34);
const newMaxp=Buffer.from(maxp);
// head: indexToLocFormat=1 (long) and checksumAdjustment zero
const newHead=Buffer.from(head); newHead.writeUInt16BE(1,50); newHead.writeUInt32BE(0,8);
// keep original cmap, OS/2, name, post (orig), cvt, fpgm, prep, gasp
const outTables={ cmap: Buffer.from(cmap), glyf: newGlyf, head: newHead, hhea: hhea, hmtx: newHmtx, loca: newLoca, maxp: newMaxp };
for(const k of ['OS/2','name','post','cvt ','fpgm','prep','gasp']) if(t[k]) outTables[k]=Buffer.from(src.slice(t[k].off,t[k].off+t[k].len));
// assemble
const tags=Object.keys(outTables).sort();
const nT=tags.length; let size=12+nT*16; for(const tag of tags) size += (outTables[tag].length+3)&~3;
const out=Buffer.alloc(size);
out.writeUInt32BE(0x00010000,0); out.writeUInt16BE(nT,4);
const p2=Math.floor(Math.log2(nT)); out.writeUInt16BE(16*(1<<p2),6); out.writeUInt16BE(p2,8); out.writeUInt16BE(nT*16-16*(1<<p2),10);
let o=12, dataOff=12+nT*16; const dir=[];
function csum(buf){ let s=0; for(let i=0;i<buf.length;i+=4){ const v=((buf[i]<<24)|((buf[i+1]||0)<<16)|((buf[i+2]||0)<<8)|(buf[i+3]||0))>>>0; s=(s+v)>>>0; } return s; }
for(const tag of tags){ const data=outTables[tag]; const al=(data.length+3)&~3; const w=Buffer.alloc(al); data.copy(w);
  out.write(tag,o,4,'ascii'); out.writeUInt32BE(csum(w),o+4); out.writeUInt32BE(dataOff,o+8); out.writeUInt32BE(data.length,o+12);
  w.copy(out,dataOff); dir.push([tag,dataOff,data.length]); o+=16; dataOff+=al; }
const headRec=dir.find(d=>d[0]==='head');
const sumAll=csum(out); out.writeUInt32BE((0xB1B0AFBA-sumAll)>>>0, headRec[1]+8);
fs.writeFileSync(outPath,out);
console.log('wrote',outPath,out.length);
