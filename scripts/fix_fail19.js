const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const fixes={
 508:'法线边缘停止松弛', 509:'粗糙度边缘停止松弛',
 537:'double 转 uint64 失败，返回 0',
 538:'无法获取 %s 模块文件名',
 547:'尝试注册表键 %ls (%ls)',
 550:'QAI 路径无效目录：%ls',
 552:'已从此路径加载 NGXCore (%ls)',
};
const entries=Object.entries(fixes).map(([i,zh])=>[arr[+i][1], zh]);
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
