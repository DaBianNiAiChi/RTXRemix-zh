const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, [["Invalid value (NaN) detected on USD attribute 'colorTemperature' on '", "USD 属性 colorTemperature 上检测到无效值(NaN):"]]);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
// check what remains
for(const t of ["NVIDIA architecture detected, setting default raytrace modes","Invalid value (NaN) detected on USD attribute 'colorTemperature'"]){ const k=buf.indexOf(Buffer.from(t,'ascii')); console.log(t.slice(0,30), k>=0?'still@'+k.toString(16):'gone'); }
