const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
console.log('nsec',nsec,'secEnd 0x'+(secTab+nsec*40).toString(16),'SOH 0x'+b.readUInt32LE(opt+60).toString(16),'SOI 0x'+b.readUInt32LE(opt+56).toString(16));
const f=require('crypto').createHash('sha256').update(b).digest('hex');
console.log('sha',f);
