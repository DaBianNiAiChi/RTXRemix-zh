const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// check the relocated Custom (at ~0x192807c40) exists
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
let zh=null; for(let i=0;i<nsec;i++){const o=secTab+i*40; if(b.toString('ascii',o,o+8).replace(/\0/g,'')==='.zhfont') zh={va:b.readUInt32LE(o+12),vs:b.readUInt32LE(o+8),raw:b.readUInt32LE(o+20)}; }
console.log('zhfont raw 0x'+zh.raw.toString(16),'vs 0x'+zh.vs.toString(16));
const raw=zh.raw+zh.vs-32;
console.log(JSON.stringify(b.toString('utf8',raw,raw+32)));
