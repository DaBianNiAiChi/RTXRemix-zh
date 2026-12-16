const fs=require('fs');
const buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.safe43.bak');
function set(en, zh){
  const nb=Buffer.from(en,'utf8'), zb=Buffer.from(zh,'utf8');
  let i=0,n=0;
  while(true){ const k=buf.indexOf(nb,i); if(k<0)break; i=k+1;
    if(k>0&&buf[k-1]!==0) continue;
    if(k+nb.length>=buf.length||buf[k+nb.length]!==0) continue;
    let e=k+nb.length, j=e+1; while(j<buf.length&&buf[j]===0&&j-k<300)j++;
    if(zb.length+1<=j-k){ zb.copy(buf,k); buf.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); n++; }
  }
  console.log(JSON.stringify(en),'->',JSON.stringify(zh),n,'len',zb.length,'avail',(function(){const k=buf.indexOf(nb); if(k<0)return -1; let e=k+nb.length,j=e+1; while(j<buf.length&&buf[j]===0&&j-k<300)j++; return j-k;})());
}
set('CameraInfos','相机信息');
