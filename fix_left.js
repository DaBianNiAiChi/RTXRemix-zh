const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe41.bak');
const t={
'Hide UI':'隐藏界面',
'Show Nsight HUD':'显示Nsight HUD',
'Scene Z-Up':'场景Z轴向上',
'Allow Cubemaps':'允许立方体贴图',
'ViewModel':'视图模型',
'Portal0':'传送门0',
'Portal1':'传送门1',
'RenderToTexture':'渲染到纹理',
'CameraInfos':'摄像机信息',
'inactive':'未激活',
'removed (negative opinion)':'已移除(负面)',
'added (positive opinion)':'已添加(正面)',
'already removed':'已移除',
'already added':'已添加',
'gui theme':'界面主题',
'Set in %s':'设置于 %s',
'Camera':'摄像机',
};
const buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe41.bak');
for(const [en,zh] of Object.entries(t)){
  const nb=Buffer.from(en,'utf8'), zb=Buffer.from(zh,'utf8');
  let i=0, n=0;
  while(true){ const k=buf.indexOf(nb,i); if(k<0)break; i=k+1;
    if(k>0&&buf[k-1]!==0) continue;
    if(k+nb.length>=buf.length||buf[k+nb.length]!==0) continue;
    let e=k+nb.length, j=e+1; while(j<buf.length&&buf[j]===0&&j-k<300)j++;
    if(zb.length+1<=j-k){ zb.copy(buf,k); buf.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); n++; }
  }
  console.log(en,'->',n);
}
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe42.bak', buf);
