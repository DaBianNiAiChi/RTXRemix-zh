const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const zh=[
"提供一个可设置的常量 2D 向量（两个数：X 和 Y）。\n\n用于固定 2D 坐标、纹理坐标或任意一对值。",
"提供一个可设置的常量 3D 向量（三个数：X、Y、Z）。\n\n用于固定 3D 位置、RGB 颜色、方向或任意三个值。",
"提供一个可设置的常量哈希值。\n\n用于为网格、纹理或其他资源提供固定哈希标识符。哈希值通常以十六进制显示（如 0x1A2B3C4D）。",
"提供一个可设置的场景对象（prim）常量引用。\n\n用于为网格、灯光、摄像机或其他场景元素提供固定引用。",
"提供一个可设置的常量文本字符串。\n\n用于向其他组件提供固定文本值、标签或标识符。",
"统计输入从关变为开的次数。\n\n追踪布尔输入从 false 到 true 的转换次数，适用于统计按钮按下或状态变化。",
"条件为真时每帧按值递增计数。\n\n输入布尔为 true 的每一帧按指定值递增计数器。用 `Starting Value` 设置初始计数值。适用于追踪条件已激活的帧数。",
"将值向下取整到前一个整数。\n\n返回小于等于输入的最大整数。例如：1.1 变 1.0，1.9 变 1.0，-1.1 变 -2.0。",
"检测场景中当前是否激活特定雾状态。\n\n检查给定雾哈希是否与当前帧的雾哈希匹配。",
"要检测的按键组合字符串。\n示例：'A'、'CTRL, A'、'SHIFT, SPACE'。\n可用键名完整列表见 `src/util/util_keybind.h`。",
"检测键盘按键被按下、按住或释放。\n\n使用与 RTX 选项相同的格式检查键盘按键或按键组合的状态。",
"检测场景中当前是否激活特定灯光。\n\n检查特定灯光哈希是否存在于当前帧的灯光表中。",
"检测当前是否正在绘制特定网格。\n\n检查本帧游戏发送给 Remix 的所有网格，可能包括在镜头外或被遮挡的网格。",
"测量点到网格包围盒的距离。可用于确定摄像机是否靠近网格，或在房间内。\n\n计算世界位置到网格包围盒的有符号距离。正值表示点在包围盒外，负值表示在内。\n\n注意输出在对象空间中，因此若网格被缩放，距离可能不对应世界单位。",
"测试光线是否与网格相交。\n\n执行光线-网格相交测试。目前支持包围盒相交测试。光线与网格包围盒相交时返回真。",
"从蒙皮网格读取骨骼的变换（位置、旋转、缩放）。\n\n从蒙皮网格 prim 提取特定骨骼的变换信息。输出世界空间的位置、旋转（四元数）和缩放。目标不是蒙皮网格或骨骼索引无效时返回单位变换。",
"读取世界空间中网格或灯光的变换（位置、旋转、缩放）。\n\n从给定网格或灯光 prim 提取变换信息。输出世界空间的位置、旋转（四元数）和缩放。",
"将值四舍五入到最近整数。\n\n四舍五入到最近的整数。例如：1.4 变 1.0，1.5 变 2.0，1.6 变 2.0。",
"选项层的混合强度（0.0 = 无效果，1.0 = 完全生效）。\n\n最低优先级层用 LERP 与默认值混合，然后每个更高优先级层用 LERP 与前一层的结��混合。\n\n若多个组件控制同一层，使用 MAX 混合强度。",
"根据游戏条件在运行时激活并控制配置层。\n\n按名称控制 RtxOptionLayer，允许动态启用/禁用、强度调整和阈值控制。可用于根据游戏状态或其他条件在运行时激活配置层。\n\n层不存在时创建，并用引用计数管理。\n若两个组件指定相同的优先级和配置路径，它们将控制同一层（对启用的组件，使用混合强度的 MAX 和混合阈值的 MIN）。\n若两个组件指定相同优先级但配置路径不同，层将按字母顺序排优先级（a.conf",
"RtxOptionLayerAction：获取层失败，键：'",
"读取配置层的状态。\n\n输出给定 RtxOptionLayer 是否启用及其混合强度和阈值。可用于创建响应配置层状态的逻辑。",
"读取布尔 RTX 选项的当前值。\n\n输出给定 RTX 选项 bool 的当前值。选项名应为包含类别的完整名（如 'rtx.enableRaytracing'）。",
"读取 Color3（RGB）RTX 选项的当前值。\n\n输出给定 RTX 选项的当前值作为 Color3。内部 Color3 存储为 Vector3。选项名应为包含类别的完整名（如 'rtx.fallbackLightRadiance'）。",
"读取 Color4（RGBA）RTX 选项的当前值。\n\n输出给定 RTX 选项的当前值作为 Color4。内部 Color4 存储为 Vector4。选项名应为包含类别的完整名。",
"读取数值 RTX 选项的当前值。\n\n输出给定 RTX 选项的当前值。支持 float 和 int 类型。选项名应为包含类别的完整名（如 'rtx.pathTracing.enableReSTIRGI'）。",
"读取 Vector2 RTX 选项的当前值。\n\n输出给定 RTX 选项 Vector2 的当前值。选项名应为包含类别的完整名（如 'rtx.someVector2Option'）。",
"读取 Vector3 RTX 选项的当前值。\n\n输出给定 RTX 选项 Vector3 的当前值。选项名应为包含类别的完整名（如 'rtx.fallbackLightRadiance'）。",
"修改球形灯的属性，如半径。\n\n注意：此组件目前不可用，不应使用。",
"检测当前帧是否使用特定纹理。\n\n检查当前帧材质替换是否使用了特定纹理哈希。包括所有类别的纹理，含被忽略的纹理。",
"提供持续增长的时间值，用于创建动画和时间效果。\n\n输出组件创建以来的时间（秒）。可暂停和调整速度。",
"在开（true）和关（false）状态间切换的开关。\n\n",
];
const entries=[]; for(let i=0;i<zh.length;i++) entries.push([arr[420+i][1], zh[i]]);
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(let i=0;i<entries.length;i++){ if(buf.includes(Buffer.from(entries[i][0],'latin1'))) console.log('FAIL',420+i); }
