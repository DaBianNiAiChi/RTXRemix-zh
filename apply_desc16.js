const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const zh=[
"由图形预设控制。\n也在更强层中设置：\n  ",
"由图形预设控制。\n\n",
"勾选启用选项。\n取消勾选禁用并重置为默认值。",
"计算当前场景的最低安全置换系数。模组创作者应在整个游戏的场景中运行，\n使用返回的最高值。详见置换系数的工具提示。",
"所有为 #ct-lss-classic-rtx 做贡献的人",
"允许 NVIDIA 收集诊断数据以帮助改进 RTX Remix：",
"基本会话与系统信息",
"包括游戏名、Remix 版本、GPU 型号和驱动、OS 版本、\nRAM 以及会话配置标志。不含用户文件、游戏内容\n或广泛的系统状态。NVIDIA 将用这些数据来优先安排开发工作。",
"包括上述基本系统信息以及崩溃类型、错误严重性\n和崩溃时的 GPU 诊断状态，不含身份信息。NVIDIA 将用这些数据\n来优先安排、调查和修复问题。",
"禁用应用启动时显示如何使用 Remix 的启动画面消息的标志。\n为 true 时隐藏此消息，否则每次启动都显示。",
"校正烘焙的世界变换",
"移除无效条目。若此层的值与低层已解析到的值匹配，则移除。",
"灯光标识空间耗尽",
"Remix API AS 暂存缓冲超过 32 MiB (",
"尝试转换无效灯光类型的固定功能灯光：",
"无法识别灯光类型：'",
"检测到旧版灯光属性：",
"发现损坏的包：",
"无法枚举以下路径的包：",
"不支持的图像文件格式，请用 RTX-Remix 工具包导入以下资产：",
"使用 GLI 库加载了图像文件 '",
"RTX：等待所有资产导出完成超时",
"RTX：写入纹理失败 \"",
"BindlessTable：创建描述符集布局失败",
"BindlessTable：为下项分配描述符集失败 ",
"GPU 崩溃状态记录器打开失败：",
"GPU 崩溃状态记录器打开二进制载荷失败：",
"GPU 设备丢失状态写入到：",
"无法注册无效的组件规范：",
"类型对应的组件规范变体 ",
"旧类型名对应的组件规范变体 ",
"无法获取无效组件类型的组件规范",
"测量光线与网格中心点之间的角度。可用于确定摄像机是否正看向网格。\n\n计算光线（位置+方向）与指向网格变换后质心的方向之间的角度。",
"测试值是否在范围内（含边界）。\n\n值 >= 最小值 且 <= 最大值 时返回真。把大于等于、小于等于和布尔 AND 合并到单个组件。",
"提供摄像机位置、方向和视野角的信息。\n\n输出当前摄像机属性，包括位置、方向向量和投影参数。\n\n当 'rtx.camera.useFreeCameraForComponents' 和自由摄像机都启用时使用自由摄像机。",
"将值向上取整到下一个整数。\n\n返回大于等于输入的最小整数。例如：1.1 变 2.0，1.9 变 2.0，-1.1 变 -1.0。",
"提供一个可设置的常量文件或资产路径。\n\n用于为纹理、模型、配置文件或其他资产提供固定路径。",
"提供一个可设置的常量 true 或 false 值。\n\n用于向其他组件提供固定的开/关、是/否或启用/禁用值。",
"提供一个可设置的常量 RGB 颜色（红、绿、蓝）。\n\n用于为材质、灯光或其他组件提供固定颜色。每个通道范围 0.0 到 1.0。",
"提供一个可设置的常量 RGBA 颜色（红、绿、蓝、Alpha）。\n\n用于带透明度的固定颜色。每个通道范围 0.0 到 1.0。",
"提供一个可设置的常量十进制数。\n\n用于向其他组件提供 0.5、3.14 或 100.0 等固定值。",
];
const entries=[]; for(let i=0;i<zh.length;i++) entries.push([arr[379+i][1], zh[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',379+i); }
