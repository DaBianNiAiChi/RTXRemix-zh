const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const z4=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_z4.json','utf8'));
const z5=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_z5.json','utf8'));
// z4 started at index 120 with 12 entries -> covers 120..131. z5 starts at 132 with 28 entries -> covers 132..159.
const entries1=[]; for(let i=0;i<z4.length;i++) entries1.push([arr[120+i][1], z4[i]]);
const entries2=[]; for(let i=0;i<z5.length;i++) entries2.push([arr[132+i][1], z5[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
let r=applySafe(buf, entries1); console.log('z4 ok',r.ok,'bad',r.bad);
r=applySafe(buf, entries2); console.log('z5 ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
// check which still English
for(let i=0;i<entries1.length;i++){ if(buf.includes(Buffer.from(entries1[i][0],'latin1'))) console.log('z4 FAIL',120+i); }
for(let i=0;i<entries2.length;i++){ if(buf.includes(Buffer.from(entries2[i][0],'latin1'))) console.log('z5 FAIL',132+i); }
