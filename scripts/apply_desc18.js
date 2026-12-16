const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const zh=[
"用 fp16 精度累积。默认 fp32。\n渲染器很多部分受限于 fp16 格式，一方面 fp16 更好地模拟渲染器的格式。\n另一方面，渲染器也在许多地方钳制和过滤信号，因此更不容易\n出现极高值导致精度问题、阻止极低值产生任何影响。\n因此为最小化精度问题，默认累积模式设为 fp32。",
"资产替换未能找到源 prim：",
"USD 热重载：/RootNode/meshes 下无法识别的 prim 名称：",
"USD 热重载：/RootNode/Looks 下无法识别的 prim 名称：",
"USD 热重载：/RootNode/lights 下无法识别的 prim 名称：",
"无法解析完整路径：",
"检测到远距灯光位于 ",
"USD 模组工作线程失败；保留当前场景：",
"组件 Schema 写入：成功写入 Python 存根到 ",
"组件 Markdown 写入：成功写入组件文档到 ",
"此文档提供所有可用组件的详细信息 ",
"Markdown 索引写入：成功写入索引到 ",
"将两个数或向量相加。\n\n向量 + 数 会把数加到向量的所有分量。向量 + 向量 会逐项相加，得到 (a.x + b.x, a.y + b.y, ...)。向量大小不同时向量 + 向量 会报错。",
"用一个数或向量除以另一个。\n\n向量 / 数 会用数除向量的所有分量。向量 / 向量 会逐项相除，得到 (a.x / b.x, a.y / b.y, ...)。向量大小不同时向量 / 向量 会报错。\n\n注意：除以零会产生无穷大或 NaN。",
"A 等于 B 时返回真，否则返回假。\n\n对浮点值执行精确相等比较。向量 == 向量 比较所有分量。",
"将两个值相乘。\n\n向量 * 数 会用数乘向量的所有分量。向量 * 向量 会逐项相乘，得到 (a.x * b.x, a.y * b.y, ...)。向量大小不同时向量 * 向量 会报错。",
"用一个数或向量减去另一个。\n\n向量 - 数 会从向量的所有分量减去数。向量大小不同时向量 - 向量 会报错。",
"计算向量的长度（模长）。\n\n用公式 sqrt(x² + y² + z² + ...) 计算向量的欧几里得长度。",
"将向量归一化为长度 1。\n\n用向量除以其长度，得到同方向的单位向量（长度 1）。若输入向量长度为零，返回默认向量以避免除以零。",
"检测逐帧值的变化率。\n\n计算当前值与上一帧值的差。输出每帧变化量（velocity = (current - previous) / deltaTime）。",
"平滑系数（0-1000）。0 表示输出永不变化。值越大变化越快。\n\n不同系数下输出进入输入 1% 范围内所需时间：\n- 1：6.6 秒\n- 10：0.66 秒\n- 100：0.066 秒\n- 1000：0.0066 秒\n\n公式：output = lerp(input, previousOutput, exp2(-smoothingFactor*deltaTime))",
"对值随时间应用指数平滑。\n\n用移动平均滤波器平滑输入值的快速变化。平滑系数控制平滑量：0 表示输出永不变化。值越大变化越快。\n\n",
"用可自定义的缓动曲线把值从一个范围平滑映射到另一个范围。\n\n把值从输入范围重映射到输出范围，可选缓动。值会先归一化（从输入范围映射到 0-1），缓动（从线性变为某曲线），然后映射（0-1 值映射到输出范围）。\n\n注意：输入范围外的值有效，且即使输入在输入范围内缓动也可能导致输出值在输出范围外。\n\n支持逆范围（max < min）。",
"返回两个值中较小者。\n\n输出 A 与 B 的最小值。",
"返回两个值中较大者。\n\n输出 A 与 B 的最大值。",
"当数超出边界时将其环绕回范围。\n\n对值应用循环行为。值在范围内时不变。\n若 Min Range == Max Range 且循环类型不是 None，组件输出 Min Range。\n支持逆范围（max < min），但结果未定义且可能随时改变。",
"输出 1 减输入值。\n\n计算 1 - input。用于反转归一化值（如把 0.2 变成 0.8）。",
"将值约束到指定范围。\n\n若值小于 Min Value 返回 Min Value。若大于 Max Value 返回 Max Value。否则原样返回。对向量的每个分量单独应用。",
"基于布尔条件在两个值间选择。\n\n条件为真时输出 Input A。条件为假时输出 Input B。作用类似三元运算符或 if-else 语句。",
"输出上一帧的值。\n\n存储输入值并在下一帧输出。用于检测帧间变化或实现延迟效果。",
"条件为真时存储值，否则保留之前的值。\n\n若 store 输入为真，捕获输入值并存储。若 store 输入为假，继续输出先前存储的值。用于采样保持行为。",
];
const entries=[]; for(let i=0;i<zh.length;i++) entries.push([arr[465+i][1], zh[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',465+i); }
