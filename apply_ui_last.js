const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const entries=[
 ['Bad optional access','错误的 optional 访问'],['Unhandled texture op!','未处理的纹理操作！'],
 ['Draw calls:','绘制调用：'],['Dispatch calls:','分发调用：'],['TraceRays calls:','追踪光线调用：'],
 ['Render passes:','渲染通道：'],['Graphics pipelines:','图形管线：'],['Compute pipelines:','计算管线：'],
 ['CS chunks:','CS 块：'],['CS syncs:','CS 同步：'],['Compiling shaders...','编译着色器...'],
 ['Remix API memory texture','Remix API 内存纹理'],['Remix API mesh buffer','Remix API 网格缓冲'],
 ['DLFG pacer CPU semaphore','DLFG 节拍器 CPU 信号量'],['DLFG backbuffer','DLFG 后台缓冲'],
 ['DLFG pre-eval barriers','DLFG 评估前屏障'],['DLFG fallback copy','DLFG 回退复制'],['DLFG post-eval barriers','DLFG 评估后屏障'],
 ['DLFG real frame blit','DLFG 真实帧位块传输'],['DLFG frame end','DLFG 帧结束'],['DLFG evaluate','DLFG 评估'],
 ['Generic error.','一般错误。'],['No Vulkan support.','不支持 Vulkan。'],['Unknown error.','未知错误。'],
 ['Blitter presentImage','位块传输器 presentImage'],['GBuffer PSR Data 1 dense','G-Buffer PSR 数据 1 稠密'],['GBuffer PSR Data 2 dense','G-Buffer PSR 数据 2 稠密'],
 ['Fail to schedule the chore!','调度任务失败！'],['Blit to Game','位块传输到游戏'],['GPU print value [','GPU 打印值 ['],
 ["CPU doesn't support SIMD",'CPU 不支持 SIMD'],['Geometry generation','几何体生成'],['Geometry asset','几何体资产'],
 ['Initializing capture...','正在初始化捕获...'],['Scene captured!','场景已捕获！'],['No unsaved changes in ','没有未保存的更改：'],
 ['Malformed asset package ','格式错误的资产包 '],['Asset package ','资产包 '],
 ['API sky composite transforms','API 天空合成变换'],
 ['The value will be unchanged.','该值将保持不变。'],['Dramatic acceleration effect.','剧烈的加速效果。'],
 ['Bouncy, playful motion.','弹跳活泼的运动。'],['Spring-like motion.','弹簧般的运动。'],
 ['Direction to Centroid','指向质心的方向'],['Angle to Mesh','到网格的角度'],['The value to test.','要测试的值。'],
 ['First boolean input.','第一个布尔输入。'],['Second boolean input.','第二个布尔输入。'],
 ['Curve control point 0.','曲线控制点 0。'],['Curve control point 1.','曲线控制点 1。'],['Curve control point 2.','曲线控制点 2。'],
 ['Curve control point 3.','曲线控制点 3。'],['Curve control point 4.','曲线控制点 4。'],
 ['Parsed config file.','已解析配置文件。'],['Exception on CS thread!','CS 线程异常！'],
 ['GPU crash (no Aftermath dump)','GPU 崩溃(无 Aftermath 转储)'],['GetFrontBufferData blit src','GetFrontBufferData 位块传输源'],
];
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
