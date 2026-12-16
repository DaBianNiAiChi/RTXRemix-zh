const fs=require('fs');
const buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe42.bak');
const t={
'Hide UI':'隐藏',
'Show Nsight HUD':'显示Nsight HUD',
'Scene Z-Up':'Z轴向上',
'Allow Cubemaps':'允许立方体',
'CameraInfos':'相机信息',
'Portal0':'门0',
'Portal1':'门1',
'Set in %s':'设于%s',
};
for(const [en,zh] of Object.entries(t)){
  const nb=Buffer.from(en,'utf8'), zb=Buffer.from(zh,'utf8');
  let i=0, n=0;
  while(true){ const k=buf.indexOf(nb,i); if(k<0)break; i=k+1;
    if(k>0&&buf[k-1]!==0) continue;
    if(k+nb.length>=buf.length||buf[k+nb.length]!==0) continue;
    let e=k+nb.length, j=e+1; while(j<buf.length&&buf[j]===0&&j-k<300)j++;
    if(zb.length+1<=j-k){ zb.copy(buf,k); buf.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); n++; }
    else { console.log('too long',en,'need',zb.length+1,'avail',j-k); }
  }
  console.log(en,'->',n);
}
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe43.bak', buf);
