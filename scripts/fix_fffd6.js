const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
// find the full string (starts at some offset): find previous NUL before 0x12509623
let k=0x12509623; let st=k; while(st>0&&b[st-1]!==0)st--; let e=k; while(e<b.length&&b[e]!==0)e++;
const orig=b.toString('utf8',st,e);
console.log('full:',JSON.stringify(orig));
// fix double 混 -> replace '混混合' with '混合' means delete a 混 (3 bytes). Rebuild entire string at same start + zero tail
const fixed=orig.replace('混混合','混合');
const zb=Buffer.from(fixed,'utf8');
console.log('fixed bytes',zb.length,'avail',e-st);
if(zb.length<=e-st){ zb.copy(b,st); b.fill(0,st+zb.length,e); console.log('fixed'); }
fs.writeFileSync(f,b);
