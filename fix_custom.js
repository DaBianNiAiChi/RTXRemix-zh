const fs=require('fs');
let b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.fix4.bak');
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
const imageBase=0x180000000n;
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16), hdr:o}); }
const zh=secs.find(s=>s.name==='.zhfont'), text=secs[0];
const fileToVA=(fo)=>{ for(const s of secs){ if(fo>=s.raw&&fo<s.raw+s.rs) return imageBase+BigInt(s.va+(fo-s.raw)); } return null; };
// append 自定义 at end of zhfont
let appendFile=zh.raw+zh.vs; if(appendFile%16) appendFile=Math.ceil(appendFile/16)*16;
const zhStr=Buffer.from('自定义','utf8');
zhStr.copy(b,appendFile); b[appendFile+zhStr.length]=0;
const newOff=appendFile;
const newVA=imageBase+BigInt(zh.va+(newOff-zh.raw));
appendFile=Math.ceil((newOff+zhStr.length+1)/16)*16;
// old string: 定制 at 0x730cc8 -> VA
const oldOff=0x730cc8; const oldVA=fileToVA(oldOff);
let lea=0;
for(let p=text.raw;p<text.raw+text.rs-7;p++){ if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); const tgt=siteVA+7n+BigInt(b.readInt32LE(p+3)); if(tgt===oldVA){ b.writeInt32LE(Number(newVA-(siteVA+7n)),p+3); lea++; } } }
let ptr=0; const pat=Buffer.alloc(8); pat.writeBigUInt64LE(oldVA); let j=0;
while(true){ const kk=b.indexOf(pat,j); if(kk<0)break; j=kk+1; const np=Buffer.alloc(8); np.writeBigUInt64LE(newVA); np.copy(b,kk); ptr++; }
console.log('lea',lea,'ptr',ptr);
// update VS/RS/SOI
const newVS=appendFile-zh.raw; b.writeUInt32LE(newVS, zh.hdr+8); const nrs=Math.ceil(newVS/0x200)*0x200; if(nrs>zh.rs) b.writeUInt32LE(nrs, zh.hdr+16);
const needSOI=Math.ceil((zh.va+newVS)/0x1000)*0x1000; const curSOI=b.readUInt32LE(opt+56); if(needSOI>curSOI) b.writeUInt32LE(needSOI,opt+56);
console.log('newVS 0x'+newVS.toString(16),'SOI 0x'+b.readUInt32LE(opt+56).toString(16));
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.fix5.bak', b);
