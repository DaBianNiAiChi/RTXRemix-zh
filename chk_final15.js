const fs=require('fs');
const d=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
for(const t of ['POM 迭代次数','路径追踪间接','叠加不透明度','显示首个命中表面','颜色编码像素半径','NRC 更新：是否无偏','SHARC 查询的辐射度']){
  console.log(t, d.includes(Buffer.from(t,'utf8')));
}
// remaining english in screenshots? check ones like 'Capture Scene' etc
for(const t of ['Capture Scene','Capture Assets Only','Show Cached Image','Enable Debug View','Display Type','Sampler Type','Position','Yaw','Pitch','Speed']){
  const k=d.indexOf(Buffer.from(t,'latin1')); console.log('EN?',t,k>=0?'@0x'+k.toString(16):'no');
}
