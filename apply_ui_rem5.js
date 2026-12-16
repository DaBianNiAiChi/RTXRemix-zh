const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['Number of Frames To Accumulate','累积帧数'],['Reset on Camera Transform Change','摄像机变换改变时重置'],
 ['Unavailable resource type','不可用的资源类型'],
 ['SDK was not yet initialized.','SDK 尚未初始化。'],['Memory allocation failed.','内存分配失败。'],['GPU Device is not supported.','不支持此 GPU 设备。'],
 ['Dereferenced an invalid %s','解引用了无效的 %s'],['No prim at <%s>','<%s> 处无 prim'],
 ['Prototypes Rel on prim: ','prim 上的原型关系：'],['Prototype prim at : ','原型 prim 于：'],
 ['USD mod file failed parsing: ','USD 模组文件解析失败：'],
 ['Mesh index buffer staging','网格索引缓冲暂存'],
 ['Accessing expired list editor','访问过期的列表编辑器'],
 ['Component Schema Write: Successfully wrote OGN schema to ','组件 Schema 写入：成功写入 OGN schema 到 '],
 ['No description available','无可用描述'],
 ['The first value to be added.','要相加的第一个值。'],['The second value to be added.','要相加的第二个值。'],
 ['Component spec at index ','索引处的组件规范 '],
 ['RTX Spark with ','RTX Spark 搭配 '],
 ['Initial ReadDirectoryChangesW failed (','初始 ReadDirectoryChangesW 失败 ('],['GetOverlappedResult failed (','GetOverlappedResult 失败 ('],['ReadDirectoryChangesW failed (','ReadDirectoryChangesW 失败 ('],
 ['Arts and Crafts','Arts and Crafts'],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
