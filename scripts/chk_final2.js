const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// The remaining UI-region labels are mostly D3D9/DXVK debug/log strings. Let's check where these strings live (which section/region).
// Specifically list remaining ASCII labels above 0x740000 that might be UI.
let i=0x124c0000,out=[];
while(i<b.length&&i<0x12600000){ let st=i; while(i<b.length&&b[i]!==0)i++; const l=i-st;
 if(l>=3&&l<80){ const s=b.toString('latin1',st,i); if(/^[A-Z][A-Za-z0-9 &\-/().,:;'%#*+!?<>\[\]]+$/.test(s)&&/[A-Za-z]{3,}/.test(s)) out.push(s); }
 i++; }
console.log('remaining in 0x124c0000+ region:',out.length);
console.log(out.slice(0,40).join(' | '));
