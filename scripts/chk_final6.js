const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16)}); }
const text=secs[0], zh=secs[secs.length-1];
const imageBase=0x180000000n;
const zhVA=imageBase+BigInt(zh.va);
// count lea targets into zhfont
let n=0; for(let p=text.raw;p<text.raw+text.rs-7;p++){ if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); const tgt=siteVA+7n+BigInt(b.readInt32LE(p+3)); if(tgt>=zhVA&&tgt<zhVA+BigInt(zh.vs)) n++; } }
console.log('lea into zhfont:',n);
// check the 3 Custom sites now point where
for(const p of [0x9e3a4,0xaa65d,0xaa89d]){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); const tgt=siteVA+7n+BigInt(b.readInt32LE(p+3)); const off=Number(tgt-imageBase); let s='?'; for(const x of secs) if(off>=x.va&&off<x.va+x.vs) s=x.name+'@'+(off-x.va).toString(16); console.log('site 0x'+p.toString(16),'->',s); }
