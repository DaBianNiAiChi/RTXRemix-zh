const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// use shorter wording that still fits (drop "模式下" -> "中")
const fixes={
 81:"自由摄像机中更快移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveForward = RSHIFT'",
 87:"自由摄像机中向左移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveLeft = P'",
 91:"自由摄像机中向后移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveBack = P'",
 97:"自由摄像机中向右移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveRight = P'",
 101:"自由摄像机中向上移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveUp = P'",
 104:"自由摄像机中向下移动。\n覆盖示例：'rtx.rtx.freeCam.keyDown = P'",
 116:"自由摄像机中偏航向右。\n覆盖示例：'rtx.rtx.freeCam.keyYawRight = P'",
};
const entries=Object.entries(fixes).map(([i,zh])=>[arr[+i][1], zh]);
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
