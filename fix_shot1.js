const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['Insane','疯狂'],
 ['Quality Level Preset','画质等级预设'],
 ['Show Advanced Options','显示高级选项'],
 ['RayQuery (CS)','RayQuery (CS)'],
 ['RayQuery (RGS)','RayQuery (RGS)'],
 ['TraceRay (RGS)','TraceRay (RGS)'],
];
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/fix_shot.bak', buf);
