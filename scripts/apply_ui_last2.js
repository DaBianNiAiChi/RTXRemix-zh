const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['CS syncs:','CS 同步：'],
 ['DLFG backbuffer','DLFG 后备缓冲'],
 ['DLFG real frame blit','DLFG 真实帧复制'],
 ['Blitter presentImage','Blit presentImage'],
 ['Blit to Game','复制到游戏'],
 ['Initializing capture...','初始化捕获中...'],
 ['Scene captured!','场景已捕获!'],
 ['No unsaved changes in ','无未保存更改：'],
 ['Bouncy, playful motion.','活泼弹跳运动。'],
 ['Angle to Mesh','到网格角度'],
 ['First boolean input.','布尔输入1'],
 ['Second boolean input.','布尔输入2'],
 ['Bad optional access','无效 optional'],
 ['Unhandled texture op!','未处理纹理操作!'],
 ['Parsed config file.','已解析配置。'],
 ['GPU crash (no Aftermath dump)','GPU 崩溃(无 Aftermath 转储)'],
 ['GetFrontBufferData blit src','GetFrontBufferData 源'],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
for(const [en] of entries){ if(buf.includes(Buffer.from(en,'latin1'))) console.log('still',en.slice(0,30)); }
