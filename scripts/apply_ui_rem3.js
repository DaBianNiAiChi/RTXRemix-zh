const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['Found config file: ','已找到配置文件:'],['Serializing config file: ','序列化配置文件:'],
 ["DxsoCompiler: 'Else' without 'If' found","Dxso: 'Else'无'If'"],
 ['Found base game mod path: ','找到游戏模组路径:'],
 ['DxvkContext: setPushConstantBank: invalid bank index','DxvkContext: invalid bank index'],
 ['CS syncs:','CS 同步:'],['DLFG backbuffer','DLFG 后备缓冲'],['DLFG runtime preset: recreating FG for ','DLFG 重建帧生成: '],
 ['Blit presentImage','Blit presentImage'],['RTX: Use rtxdi ','RTX: 使用RTXDI '],['RTX: Use dlss ','RTX: 使用DLSS '],['RTX: Use nis ','RTX: 使用NIS '],
 ['Camera cut detected on frame ','摄像机切换检测于帧 '],['Unhandled image layout ','未处理图像布局 '],
 ['Wrap Positions Into Scene Bounds (never recenter)','位置环绕场景边界(不重居中)'],['Welcome to RTX Remix. Use ','欢迎使用RTX Remix。'],
 ['Scene captured!','场景已捕获!'],['Save unsaved changes to %s.','保存未保存更改到 %s。'],
 ['The value to round up.','取整(向上)值'],['True if A > B, false otherwise','A>B为真,否则假'],['True if A < B, false otherwise','A<B为真,否则假'],
 ['ReadBoneTransform: Bone index ','ReadBoneTransform: 骨骼索引 '],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
