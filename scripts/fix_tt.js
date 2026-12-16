const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe40.bak');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
const buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe40.bak');
const t={
'Values by layer:\n':'各层取值：\n',
'Default Values':'默认值',
'    Flags: ':'    标志：',
'\n[Flags: ':'\n[标志：',
};
// Apply directly with buffer-based safe replacement (handles special chars)
let b2=buf;
for(const [en,zh] of Object.entries(t)){
  const nb=Buffer.from(en,'utf8'), zb=Buffer.from(zh,'utf8');
  let i=0, n=0;
  while(true){ const k=b2.indexOf(nb,i); if(k<0)break; i=k+1;
    if(k>0&&b2[k-1]!==0) continue;
    if(k+nb.length>=b2.length||b2[k+nb.length]!==0) continue;
    let e=k+nb.length, j=e+1; while(j<b2.length&&b2[j]===0&&j-k<300)j++;
    if(zb.length+1<=j-k){ zb.copy(b2,k); b2.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); n++; }
  }
  console.log(JSON.stringify(en),'->',n);
}
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe41.bak', b2);
console.log('wrote safe41');
