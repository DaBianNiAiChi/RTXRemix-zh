const fs=require('fs');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.reloc3.bak');
function set(en,zh){
  const nb=Buffer.from(en,'utf8'), zb=Buffer.from(zh,'utf8');
  let i=0,n=0;
  while(true){ const k=buf.indexOf(nb,i); if(k<0)break; i=k+1;
    if(k>0&&buf[k-1]!==0) continue; if(k+nb.length>=buf.length||buf[k+nb.length]!==0) continue;
    let e=k+nb.length,j=e+1; while(j<buf.length&&buf[j]===0&&j-k<200)j++;
    if(zb.length+1<=j-k){ zb.copy(buf,k); buf.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); n++; }
    else console.log('too long',en,'need',zb.length+1,'avail',j-k);
  }
  console.log(en,'->',zh,n);
}
set('Disabled','禁用');
set('Default','默认');
set('Camera','摄像机');
set('Preset','预设');
set('Mode','模式');
set('Shader','着色器');
set('Particle','粒子');
set('Material','材质');
set('Color','颜色');
set('Exposure','曝光');
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.reloc4.bak', buf);
