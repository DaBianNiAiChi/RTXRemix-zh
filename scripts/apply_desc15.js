const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const zh=[
"编码的先前世界位置与 TBN 纹理",
"叠加在渲染输出之上",
"XeSS：系统不支持 XeSS - 激活失败",
"XeSS：获取 XeSS 版本失败：",
"XeSS：上下文创建测试失败：",
"XeSS：无法创建上下文 - 无可用设备",
"XeSS：创建上下文失败：",
"XeSS：管线预构建失败，将在初始化时编译：",
"XeSS：使用较旧驱动 - 建议更新以获得最佳性能和画质",
"XeSS：驱动验证返回：",
"XeSS：选择 KPSS 网络模型失败：",
"XeSS：设置响应像素遮罩钳制值失败：",
"XeSS：初始化上下文失败：",
"XeSS：上下文销毁时警告：",
"警告：更改灯光转换值可能导致崩溃。\n手动输入值比拖动更安全。",
"忽略重复材质注册 (handle=",
"忽略重复网格注册 (handle=",
"覆盖现有纹理注册",
"所有列宽自适应###SizeAll",
"所有列恢复默认###SizeAll",
];
const entries=[]; for(let i=0;i<zh.length;i++) entries.push([arr[359+i][1], zh[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',359+i); }
