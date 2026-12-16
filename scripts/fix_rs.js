const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
const o=secTab+8*40;
b.writeUInt32LE(0x116e00, o+16);      // RS restored to cover full raw extent
// verify raw+rs <= file length
console.log('raw+rs 0x'+(b.readUInt32LE(o+20)+b.readUInt32LE(o+16)).toString(16), 'file 0x'+b.length.toString(16));
fs.writeFileSync(f,b);
