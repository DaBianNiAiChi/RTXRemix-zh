const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['Found config file: ','已找到配置文件：'],['Serializing config file: ','正在序列化配置文件：'],
 ["DxsoCompiler: 'Else' without 'If' found","DxsoCompiler：发现'Else'但没有'If'"],
 ['Found base game mod path: ','找到基础游戏模组路径：'],
 ['DxvkContext: setPushConstantBank: invalid bank index','DxvkContext: setPushConstantBank：无效的 bank 索引'],
 ['Queue submissions: ','队列提交：'],['CS syncs:','CS 同步：'],['DLFG backbuffer','DLFG 后备缓冲'],
 ['DLFG runtime preset: recreating FG for ','DLFG 运行时预设：正在重建帧生成 '],
 ['Blit presentImage','Blit presentImage'],['DxvkSwapchainBlitter gamma texture','DxvkSwapchainBlitter gamma 纹理'],
 ['RTXDI reservoir buffer','RTXDI 储层缓冲'],['RTX: Use separate denoiser ','RTX：使用单独降噪器 '],
 ['RTX: Use rtxdi ','RTX：使用 RTXDI '],['RTX: Use dlss ','RTX：使用 DLSS '],
 ['RTX: Use ray reconstruction ','RTX：使用光线重建 '],['RTX: Use nis ','RTX：使用 NIS '],
 ['RTX: Terminating application','RTX：正在终止应用'],
 ['CPU supports SIMD: AVX512','CPU 支持 SIMD：AVX512'],['CPU supports SIMD: AVX2','CPU 支持 SIMD：AVX2'],
 ['CPU supports SIMD: SSE 4.1','CPU 支持 SIMD：SSE 4.1'],['CPU supports SIMD: SSE 3','CPU 支持 SIMD：SSE 3'],['CPU supports SIMD: SSE 2','CPU 支持 SIMD：SSE 2'],
 ['Camera cut detected on frame ','在第 帧检测到摄像机切换 '],
 ['RtxFence: vkCreateFence failed','RtxFence：vkCreateFence 失败'],
 ['Unhandled image layout ','未处理的图像布局 '],
 ['DxvkSubmissionQueue: Command submission failed: ','DxvkSubmissionQueue：命令提交失败：'],
 ['DxvkSubmissionQueue: Exiting after GPU device loss','DxvkSubmissionQueue：GPU 设备丢失后退出'],
 ['Wrap Positions Into Scene Bounds (never recenter)','将位置环绕到场景边界内（从不重新居中）'],
 ['Welcome to RTX Remix. Use ','欢迎使用 RTX Remix。使用 '],
 ['Scene captured!','场景已捕获！'],['Save unsaved changes to %s.','将未保存的更改保存到 %s。'],
 ['Corrupted DDS file discovered: ','发现损坏的 DDS 文件：'],['Adding asset search path: ','添加资产搜索路径：'],
 ['Mounted a package at: ','已挂载包于：'],['Removing asset search path: ','移除资产搜索路径：'],
 ['DxvkRaytrace: instance count (','DxvkRaytrace：实例数 ('],['DxvkRaytrace: total primitive count (','DxvkRaytrace：总图元数 ('],['DxvkRaytrace: PointInstancer needs ','DxvkRaytrace：PointInstancer 需要 '],
 ['RTX: Waiting for ','RTX：等待 '],['Conflicting component spec: ','冲突的组件规范：'],
 ['Boolean input value.','布尔输入值。'],['The value to round up.','要向上取整的值。'],['The composed vector.','合成的向量。'],
 ['The constant decimal number.','常量十进制数。'],['The constant hash value.','常量哈希值。'],['The constant prim reference.','常量 prim 引用。'],
 ['The constant text string.','常量文本字符串。'],['The current count value.','当前计数值。'],['The current counter value.','当前计数器值。'],
 ['The vector to decompose.','要分解的向量。'],['The value to round down.','要向下取整的值。'],['The first value to compare.','要比较的第一个值。'],
 ['The second value to compare.','要比较的第二个值。'],['True if A > B, false otherwise','若 A > B 则为真，否则为假'],['True if A < B, false otherwise','若 A < B 则为真，否则为假'],
 ['ReadBoneTransform: Bone index ','ReadBoneTransform：骨骼索引 '],['The value to round.','要取整的值。'],['The sphere light to override.','要覆盖的球灯。'],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
