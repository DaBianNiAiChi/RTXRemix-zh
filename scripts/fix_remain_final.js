const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const fixes={
 15:'未检测到窗口过程，启动桥接消息通道：',
 212:'解析虚拟键十六进制代码失败:',
 456:'DXVK：正在创建新状态缓存',
 457:'DXVK：未找到状态缓存',
 459:'DXVK：状态缓存条目大小已变',
 461:'DXVK：更新状态缓存版本到 v',
 472:'USD 模组线程失败；保留当前场景：',
 552:'已从此路径加载 NGXCore',
};
const entries=Object.entries(fixes).map(([i,zh])=>[arr[+i][1], zh]);
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',Object.keys(fixes)[i]); }
