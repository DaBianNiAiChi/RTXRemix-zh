const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
// 325 duplicate: ' Minimum driver version required: ' (with leading space)
// We can just replace the substring inside the longer string: ' Minimum driver version required: ' -> ' 最低所需驱动版本：'? no we must keep leading space? It's part of format
let k=b.indexOf(Buffer.from(' Minimum driver version required: ','latin1'));
console.log('325dup at',k>=0?'0x'+k.toString(16):'nf');
if(k>=0){ const zh=Buffer.from(' 最低所需驱动版本：','utf8'); // keep leading space
  // find avail: count from k to nul
  let e=k; while(b[e]!==0)e++;
  console.log('avail',e-k,'need',zh.length+1);
  if(zh.length+1<=e-k){ zh.copy(b,k); b.fill(0,k+zh.length,e); }
}
// 482: exact text with ²
const k2=b.indexOf(Buffer.from('Calculates the length (magnitude) of a vector.','latin1'));
console.log('482 at',k2>=0?'0x'+k2.toString(16):'nf');
if(k2>=0){ let e2=k2; while(b[e2]!==0)e2++;
  const en=b.toString('utf8',k2,e2);
  console.log('482 en:',JSON.stringify(en));
  const zh='计算向量的长度（模长）。\n\n用公式 sqrt(x² + y² + z² + ...) 计算欧几里得长度。';
  const zb=Buffer.from(zh,'utf8');
  console.log('avail',e2-k2,'need',zb.length+1);
  if(zb.length+1<=e2-k2){ zb.copy(b,k2); b.fill(0,k2+zb.length,e2); console.log('482 written'); }
}
fs.writeFileSync(f,b);
