const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const fixes={
 467:'USD 热重载：/RootNode/meshes 下未知 prim 名：',
 468:'USD 热重载：/RootNode/Looks 下未知 prim 名：',
 469:'USD 热重载：/RootNode/lights 下未知 prim 名：',
 472:'USD 模组工作线程失败；保留当前场景：',
 482:'计算向量的长度（模长）。\n\n用公式 sqrt(x² + y² + z² + ...) 计算欧几里得长度。',
};
const entries=Object.entries(fixes).map(([i,zh])=>[arr[+i][1], zh]);
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',Object.keys(fixes)[i]); }
