const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
// 104 used wrong key name; restore the real keyMoveDown (fix so string stays truthful)
const e1=[arr[101][1], "自由摄像机中向上移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveUp = P'"];
const r=applySafe(buf, [e1]);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
