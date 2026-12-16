const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/fix_shot.bak');
// second batch: strings from screenshots still in English
const entries=[
 ['Froxel Radiance Cache','Froxel 辐射缓存'],
 ['Froxel Grid Resolution Scale','Froxel 网格分辨率缩放'],
 ['Froxel Depth Slices','Froxel 深度切片'],
 ['Max Accumulation Frames','最大累积帧数'],
 ['Froxel Depth Slice Distribution Exponent','Froxel 深度切片分布指数'],
 ['Froxel Max Distance','Froxel 最大距离'],
 ['Froxel Firefly Filtering Luminance Threshold','Froxel 萤火虫过滤亮度阈值'],
 ['Per-Portal Volumes','按传送门体积'],
 ['Enable Reference Mode','启用参考模式'],
 ['Restir Grid Downsample Factor','Restir 网格降采样系数'],
 ['Restir Froxel Depth Slices','Restir Froxel 深度切片'],
 ['Restir Guard Band Scale Factor','Restir 保护带缩放系数'],
 ['Initial RIS Sample Count','初始 RIS 采样数'],
 ['Enable Initial Visibility','启用初始可见性'],
 ['Enable Visibility Reuse','启用可见性复用'],
 ['Enable Temporal Resampling','启用时间重采样'],
 ['Temporal Resampling Max Sample Count','时间重采样最大采样数'],
 ['Enable Spatial Resampling','启用空间重采样'],
 ['Apply','应用'],
 ['Save','保存'],
 ['Discard Changes','放弃更改'],
 ['Delete All','全部删除'],
 ['Remove Dupes','移除重复'],
 ['Toggle cursor','切换光标'],
 ['Toggle game input','切换游戏输入'],
 ['Only unsaved Remix Config changes will be exported','仅导出未保存的 Remix 配置更改'],
 ['Remix配置 (rtx.conf):','Remix 配置 (rtx.conf)：'],
 ['用户设置 (user.conf):','用户设置 (user.conf)：'],
 ['创建逻辑 .conf 文件：','创建逻辑 .conf 文件：'],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad,'nf',r.notFound);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/fix_shot.bak', buf);
