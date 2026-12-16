const fs=require('fs');
let b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
function set(en,zh){ const nb=Buffer.from(en,'utf8'), zb=Buffer.from(zh,'utf8'); let n=0,i=0;
  while(true){ const k=b.indexOf(nb,i); if(k<0)break; i=k+1; if(!(k===0||b[k-1]===0)||b[k+nb.length]!==0) continue;
    let e=k+nb.length, j=e+1; while(j<b.length&&b[j]===0&&j-k<200)j++;
    if(zb.length+1<=j-k){ zb.copy(b,k); b.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); n++; } }
  console.log(en,'->',zh,n); }
set('UserSetting','用户设置');   // 12+1=13 > 12 -> 失败, 改用短
set('UserSetting','用户');
// also 'NoSave' and 'NoReset' flag names
set('NoSave','不保存');
set('NoReset','不重置');
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.reloc2.bak', b);
