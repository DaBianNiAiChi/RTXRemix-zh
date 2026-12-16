const fs=require('fs');
const file='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(file);
// Fix in-place without moving lea: check available space for each short string and expand if it fits incl nul
function trySet(off, en, zh){ const nb=Buffer.from(zh,'utf8'); let e=off; while(b[e]!==0)e++; let j=e+1; while(j<b.length&&b[j]===0&&j-off<80)j++;
  console.log(JSON.stringify(en),'->',JSON.stringify(zh),'avail',j-off,'need',nb.length+1);
  if(nb.length+1<=j-off){ nb.copy(b,off); b.fill(0,off+nb.length,j); return true; } return false; }
trySet(0x70f03d,'隐藏','隐藏界面');
trySet(0x6e6e9f,'相机','摄像机信息');
trySet(0x732848,'门0','传送门 0');
trySet(0x732850,'门1','传送门 1');
trySet(0x734020,'Z轴向上','场景 Z 轴向上');
trySet(0x734118,'允许立方体','允许立方体贴图');
trySet(0x734f90,'设于%s','设置于 %s');
trySet(0x7304e8,'天空自检','天空自动检测');
trySet(0x732a98,'显示NG HUD','显示 Nsight HUD');
fs.writeFileSync(file,b);
console.log('saved');
