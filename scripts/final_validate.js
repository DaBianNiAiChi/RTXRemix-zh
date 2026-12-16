const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16)}); }
const zh=secs[8], text=secs[0], imageBase=0x180000000n;
// verify leas point to valid
let n=0,bad=0;
for(let p=text.raw;p<text.raw+text.rs-7;p++){
  if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){
    const siteVA=imageBase+BigInt(text.va+(p-text.raw)); const tgtVA=siteVA+7n+BigInt(b.readInt32LE(p+3)); const rva=Number(tgtVA-imageBase);
    if(rva>=zh.va&&rva<zh.va+zh.vs){ n++; const fo=zh.raw+(rva-zh.va); if(b[fo]<0x20||b[fo]===0xff)bad++; }
  }
}
console.log('leas into zhfont:',n,'bad',bad);
// verify 5 jmps + shells
for(const off of [0x1B135F,0x1B139B,0x1B13D0,0x1B1428,0x1B1464]){ const siteRva=off+0xc00; const tgt=siteRva+5+b.readInt32LE(off+1); const fo=zh.raw+(tgt-zh.va); console.log('jmp 0x'+off.toString(16)+'->0x'+tgt.toString(16),'ok',b[fo]===0x48&&b[fo+1]===0x8D&&b[fo+2]===0x15); }
console.log('SOI 0x'+b.readUInt32LE(opt+56).toString(16),'zh vs 0x'+zh.vs.toString(16),'rs 0x'+zh.rs.toString(16),'raw+rs 0x'+(zh.raw+zh.rs).toString(16),'file 0x'+b.length.toString(16));
console.log('nsec',nsec,'secTabEnd 0x'+(secTab+nsec*40).toString(16),'SOH 0x'+b.readUInt32LE(opt+60).toString(16));
// font embedded?
const ttf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/zh_subset2.ttf');
console.log('font embedded==ttf', Buffer.compare(b.slice(zh.raw,zh.raw+ttf.length), ttf)===0, 'size', ttf.length);
