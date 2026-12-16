const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const z6=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_z6.json','utf8'));
const entries=[]; for(let i=0;i<z6.length;i++) entries.push([arr[160+i][1], z6[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',160+i); }
// count remaining
let rem=0; for(const [o,s] of arr) if(buf.includes(Buffer.from(s,'latin1'))) rem++;
console.log('remaining english:',rem);
