const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['Derived Settings','派生设置'],['User Settings','用户设置'],['Quality Presets','画质预设'],
 ['RayQuery (CS)','RayQuery（CS）'],['RayQuery (RGS)','RayQuery（RGS）'],['TraceRay (RGS)','TraceRay（RGS）'],
 ['ReSTIR GI','ReSTIR GI'],['Post FX','后处理'],['Raymarched POM','光追步进POM'],
 ['Enable ReSTIR_GI','启用 ReSTIR_GI'],['Max Anisotropy Samples','最大各向异性采样数'],['ImGUI Render','ImGUI 渲染'],
 ['Is GPU?','是 GPU 吗？'],['Post FX','后处理'],['Enabled Layer Names:','启用的层名称：'],
 ['Driver: ','驱动：'],['Raytracing Mode: ','光追模式：'],['DXVK_Remix: ','DXVK_Remix：'],
 ['HUD Vertex Buffer','HUD 顶点缓冲'],['HUD Font Buffer','HUD 字体缓冲'],
 ['Initializing RtxOptions...','正在初始化 RtxOptions...'],
 ['MessageID = 0x335edc9a','消息ID = 0x335edc9a'],['MessageID = 0x8cb637c2','消息ID = 0x8cb637c2'],['MessageID = 0x50685725','消息ID = 0x50685725'],['MessageID = 0x4b9d1597','消息ID = 0x4b9d1597'],['MessageID = 0x534c50ad','消息ID = 0x534c50ad'],
 ['GPU crash (no Aftermath dump)','GPU 崩溃（无 Aftermath 转储）'],
 ['Heap ','堆 '],['Update Dimension Height Active (Max): %u (%u)','更新维度高度活动(最大): %u (%u)'],
 ['Hash: ','哈希：'],
 ['Error during formatting!','格式化时出错！'],
 ['Invalid Opcode (','无效操作码 ('],['Property Flags = ','属性标志 = '],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
