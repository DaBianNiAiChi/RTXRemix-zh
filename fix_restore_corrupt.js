const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// Wait: 0x70f03d was 隐藏界面 in string '...有助于隐藏界面' — this string is '...有助于隐藏界面' = 原本翻译是 "隐藏重复。"
// My trySet(0x70f03d,'隐藏','隐藏界面') wrote at 0x70f03d which is inside the longer translated sentence
// So 0x70f03d is not the start of the "Hide UI" string! This means 隐藏 UI string is elsewhere.
// Let me find where 0x70f03d maps: the original 隐藏 at 0x70f03d was found by indexOf, but it was part of a longer string.
// Actually 隐藏界面 replacement at 0x70f03d corrupted "…隐藏重复。"->"…隐藏界面" ! Restore needed.
// Revert: at 0x70f03d it now says 隐藏界面 but should be 隐藏重复。
// And 0x6e6e9f: work4 had "级联图烘焙相机默认高度[米]..." but now "级联图烘焙摄像机信息" -> corrupted!
// We lost part of the string. Need restore from work4 for these ranges.
console.log('restoring from work4...');
const w=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.work4.bak');
const fs2=require('fs');
let out=fs2.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// find the full string boundaries for both corrupted strings in work4 and restore them entirely
function bounds(x,off){ let s=off; while(s>0&&x[s-1]!==0)s--; let e=off; while(x[e]!==0)e++; return [s,e]; }
for(const off of [0x70f03d,0x6e6e9f]){
  let [s,e]=bounds(w,off); let [s2,e2]=bounds(out,off);
  console.log('range work4',s.toString(16),e.toString(16),'cur',s2.toString(16),e2.toString(16));
  // copy from work4 with proper end, then zero the rest
  const src=w.slice(s,e+1); src.copy(out,s); out.fill(0,s+src.length,Math.max(e2+1,s+src.length));
}
fs2.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', out);
console.log('restored');
