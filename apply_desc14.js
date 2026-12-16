const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const zh=[
"最低所需驱动版本：",
"同 SecondaryVertexTrainingRadiance，但随时间平滑。\n",
"同 QueryIndex，但用于训练过程的自训练记录。\n正常时这应看起来像彩色噪声。",
"缓存的直接可视化（等价于在顶点零查询）。\n评估积分正确性的推荐工具，此调试视图应\n捕获阴影和视角相关镜面高光等特征并显示\n在低细节、过度平滑的输出中。",
"为 NRC 使用自定义配置 \"CustomNetworkConfig.json\"。\n文件需存在于应用的工作目录。",
"在摄像机切换时重置场景边界",
"SHaRC 更新共享辐射度 RG",
"SHaRC 更新共享辐射度 B",
"相对于纹理坐标边界可视化 UV。\n红色是局部 U，绿色是局部 V。缺失或禁用的边界回退到全纹理 UV。",
"着色眼睛着色区分的区域，混合在漫反射反照率之上：\n红：虹膜 (rtx.eye.irisRadius) - 反照率/虹膜纹理混合区\n蓝：角膜 (rtx.eye.irisRadius + 0.04) - eyeCalcNormalFrame 的法线凹凸区\n绿：眼白 - 上述两区之外\n白点：计算的眼光心（投影 UV 正好为 0.5, 0.5）\n未混合的漫反射反照率：未归类为眼睛\n参数化：\nDebug Knob [0]：区域颜色叠加不透明度，0-1 [默认：0.5]",
"参数化：\nDebug Knob [0]：每棋盘格纹素数 [默认：64]\nDebug Knob [1]：棋盘格叠加强度 [默认：0.5]",
"参数化：\nDebug Knob [0]：（向下取整）显示哪种纹理类型：\n0：AlbedoOpacity，1：Normal，2：Tangent，3：Height，\n4：Roughness，5：Metallic，6：Emissive",
"图例：黑 - 内部，红|绿|蓝组合 - 外部 x|y|z 轴\n包围盒以摄像机为中心。\n参数化：\n\tDebug Knob [0].xyz：包围盒的 {宽, 深, 高}",
"参数化：\nDebug Knob [0]：值选择模式：1) 平均辐照度，2) 亮度 DC 分量，3) 亮度线性系数，4) 色度值",
"有效值应为灰度。\n彩色像素表示在过程间传递 POM 状态时出错。",
"通过 ROUND(Debug Knob [0]) 参数化：\n  -2：Max：取反弹处看到的最大入射辐射度\n  -1：Sum：汇总所有反弹看到的入射辐射度\n  [0, N)：Bounce：显示给定反弹处的入射辐射度",
"通过 ROUND(Debug Knob [0]) 参数化：\n  -2：Max：取反弹处看到的最大入射吞吐量\n  -1：Sum：汇总所有反弹看到的入射吞吐量\n  [0, N)：Bounce：显示给定反弹处的入射吞吐量",
"通过 ROUND(Debug Knob [0]) 参数化：\n  -2：Max：取反弹处看到的最大入射辐射度 * 吞吐量\n  -1：Sum：汇总所有反弹的入射辐射度 * 吞吐量\n  [0, N)：Bounce：显示给定反弹处的入射辐射度 * 吞吐量",
"主命中的解析 FP16 样本数范围占用。\n黑：无条目，绿：< 12.5%，黄：< 50%，红：>= 50%。",
"主命中的最大解析 FP16 辐射度分量占用。\n黑：无条目，绿：< 12.5%，黄：< 50%，红：>= 50%。",
];
const entries=[[arr[325][1], zh[0]]];
for(let i=1;i<zh.length;i++) entries.push([arr[340+i-1][1], zh[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL', i===0?325:340+i-1); }
