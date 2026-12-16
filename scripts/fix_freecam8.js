const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
let zh="自由摄像机中向上移动。\n覆盖示例：'rtx.rtx.freeCam.keyMoveUp = P'";
// trim: 自由摄像机中上移。\n覆盖示例：'rtx.rtx.freeCam.keyMoveUp = P' -> count bytes
const z2="自由摄像机中上移。\n覆盖示例：'rtx.rtx.freeCam.keyMoveUp = P'";
console.log('bytes', Buffer.byteLength(z2,'utf8')+1);
const r=applySafe(buf, [[arr[101][1], z2]]);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
