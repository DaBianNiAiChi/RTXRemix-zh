const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// verify all 559 remain 0
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
let rem=0; for(const [o,s] of arr) if(b.includes(Buffer.from(s,'latin1'))) rem++;
console.log('desc_remaining still english:',rem);
// U+FFFD check
const efbfbd=Buffer.from([0xEF,0xBF,0xBD]); let i=0,c=0; while(true){ const k=b.indexOf(efbfbd,i); if(k<0)break; i=k+1; c++; }
console.log('FFFD count:',c);
// PE check
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
console.log('nsec',nsec,'SOI 0x'+b.readUInt32LE(opt+56).toString(16),'file 0x'+b.length.toString(16));
