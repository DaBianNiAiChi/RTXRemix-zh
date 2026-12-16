const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const z3=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_z3.json','utf8'));
const entries=arr.slice(75,75+z3.length).map(([o,s],i)=>[s,z3[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
// which failed
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAILED idx',75+i,entries[i][0].slice(0,50)); }
