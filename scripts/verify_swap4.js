const fs=require('fs');
const dir='C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/';
const b=fs.readFileSync(dir+'font_swap4_stage2.bin');
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16)}); }
const zh=secs[8], text=secs[0], imageBase=0x180000000n;
const scs=[]; for(let p=zh.raw; p<zh.raw+zh.vs-48; p++){ if(b[p]===0x48&&b[p+1]===0x8D&&b[p+2]===0x15&&b[p+7]===0x41&&b[p+8]===0xB8&&b.readUInt32LE(p+9)===1215480) scs.push(p); }
console.log('shells',scs.length);
for(const p of scs){ const siteRva=zh.va+(p-zh.raw);
  console.log('rva 0x'+siteRva.toString(16),'leaRdx 0x'+(siteRva+7+b.readInt32LE(p+3)).toString(16),'imm',b.readUInt32LE(p+9),'leaRax 0x'+(siteRva+20+b.readInt32LE(p+16)).toString(16),'call 0x'+(siteRva+34+b.readInt32LE(p+30)).toString(16),'jmp 0x'+(siteRva+39+b.readInt32LE(p+35)).toString(16));
}
let n=0,bad=0;
for(let p=text.raw;p<text.raw+text.rs-7;p++){
  if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){
    const siteVA=imageBase+BigInt(text.va+(p-text.raw)); const tgtVA=siteVA+7n+BigInt(b.readInt32LE(p+3)); const rva=Number(tgtVA-imageBase);
    if(rva>=zh.va&&rva<zh.va+zh.vs){ n++; const fo=zh.raw+(rva-zh.va); if(b[fo]<0x20)bad++; else { if(n<30) console.log('lea 0x'+p.toString(16),'->',JSON.stringify(b.toString('utf8',fo,fo+14))); } }
  }
}
console.log('leas into zh:',n,'bad',bad);
console.log('nsec',nsec,'SOI 0x'+b.readUInt32LE(opt+56).toString(16),'zh vs 0x'+zh.vs.toString(16),'rs 0x'+zh.rs.toString(16),'file 0x'+b.length.toString(16));
// validate 10 debug strings exist
for(const t of ['POM 迭代次数','路径追踪间接（原始）：带噪颜色','叠加不透明度','显示首个命中表面','颜色编码像素半径']){ console.log(t, b.includes(Buffer.from(t,'utf8'))); }
