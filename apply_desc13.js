const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
// 293 fix + 316-339
const zh=[
"从磁盘重载 rtx.conf 和 user.conf，\n丢弃两层中所有未保存更改。",
"检测到 RADV 驱动，默认光追模式设为 Trace Ray（间接积分）和 Ray Query（G-Buffer、直接积分）",
"检测到 AMD 驱动，默认光追模式设为 Trace Ray（间接积分）和 Ray Query（G-Buffer、直接积分）",
"检测到非 NVIDIA 架构，默认光追模式设为 Ray Query",
"时间线信号量创建失败：",
"二进制信号量创建失败：",
"圆柱形公告板（固定向上轴）",
"水平面（面向上轴）",
"错误：必须调用 NGFX_SetLibraryLoadFn 指定加载库的函数。\n       若使用不需要安全加载，可用 NGFX_LoadLib_NoVerification。\n       详见 Nsight Graphics SDK 用户指南。\n",
"DXVK：设备不支持模板导出，跳过模板解析",
"最低所需驱动版本：",
"创建 DLSS 功能失败：",
"查询最佳设置失败：",
"创建 DLSS-RR 功能失败：",
"创建 DLFG 功能失败：",
"创建 DLSS-NR 功能失败：",
"查询 DLSS-NR 显存分配失败：",
"尝试预热着色器 (name=",
"检测到次优替换纹理：",
"忽略不支持的格式的替换纹理 [",
"将查询结果加入输出缓冲",
"用查询结果覆盖输出缓冲",
"显示训练反弹次数的热力图。\n角落和平滑表面应看到更多反弹。\n训练路径中顶点数对应的颜色：\n          1：暗红           ( 0.5, 0,   0   )\n          2：亮红           ( 1,   0,   0   )\n          3：暗黄           ( 0.5, 0.5, 0   )\n          4：绿             ( 0,   1,   0   )\n          5：暗青           ( 0,   0.5, 0.5 )\n          6：蓝             ( 0,   0,   1   )\n          7：奇怪色 (?)     ( 0.5, 0.5, 1   )\n未命中或 > 8：白             ( 1,   1,   1   )",
"同 TrainingBounceHeatMap，但随时间平滑，\n给出更像累积得到的结果。",
"同 PrimaryVertexTrainingRadiance，但随时间平滑，\n给出更像累积得到的结果。",
];
const entries=[[arr[293][1], zh[0]]];
for(let i=1;i<zh.length;i++) entries.push([arr[316+i-1][1], zh[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL', i===0?293:316+i-1); }
