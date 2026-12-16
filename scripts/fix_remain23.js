const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const fixes={
 15:'未检测到窗口过程，为以下对象启动桥接消息通道：',
 212:'解析虚拟键十六进制代码失败：',
 325:'最低所需驱动版本：',
 452:'无法移除空 GraphInstance',
 453:'NVAPI 未确认集成 GPU',
 454:'检测到 RTX Spark，默认图形设置设为中',
 455:'检测到非 NVIDIA 架构，默认图形设置设为低',
 456:'DXVK：正在创建新状态缓存文件',
 457:'DXVK：未找到状态缓存文件',
 458:'DXVK：读取状态缓存头失败',
 459:'DXVK：状态缓存条目大小已改变',
 460:'DXVK：不支持状态缓存版本',
 461:'DXVK：正在更新状态缓存版本到 v',
 462:'打开目录监视失败：',
 463:'创建监视事件失败：',
 464:'即使已达到 numFramesToAccumulate 帧数，仍启用连续累积。\n帧间累积权重保持不变。',
 472:'USD 模组工作线程失败；保留当前场景：',
 482:'计算向量的长度（模长）。\n\n用公式 sqrt(x² + y² + z² + ...) 计算欧几里得长度。',
 552:'已从此路径加载 NGXCore (%ls)',
 555:'应用日志钩子已成功初始化',
 556:'写入图标时创建文件失败',
 557:'分配位图数据缓冲失败',
 558:'按请求生成图标文件失败',
};
const entries=Object.entries(fixes).map(([i,zh])=>[arr[+i][1], zh]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',Object.keys(fixes)[i]); }
