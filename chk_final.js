const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// final check: what's left in English, top-level UI-region labels
let i=0x6d0000,out=[];
while(i<0x740000){ let st=i; while(i<0x740000&&b[i]!==0)i++; const l=i-st;
 if(l>=4&&l<50){ const s=b.toString('latin1',st,i); if(/^[A-Z][A-Za-z0-9 &\-/().,:;'%#*+!?<>\[\]]+$/.test(s)&&/[A-Za-z]{3,}/.test(s)) out.push(s); }
 i++; }
console.log('remaining UI-region ASCII labels:',out.length);
console.log(out.slice(0,40).join(' | '));
