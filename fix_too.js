const fs=require('fs');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.zhall.bak');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/all_eng.json','utf8'));
const fix={
 10:'每秒最大微三角形数[百万/秒]。',
 19:'DxsoGetDefaultOpcodeLength：未知操作码，无默认长度。',
 24:'RTX Remix - 驱动兼容性错误！',
 96:'时间线信号量等待失败！',
 124:'互操作客户端信号量等待超时！',
 133:'场景枢轴：(%.3f, %.3f, %.3f)',
 177:'从磁盘重载，丢弃未保存更改。',
 229:'AngleToMesh：BlasEntry为空。',
 426:'检查失败：!file_.is_valid()',
};
for(const [k,z] of Object.entries(fix)){
  const [off,len,en]=arr[+k];
  const zb=Buffer.from(z,'utf8'); let e=off+len, j=e+1; while(j<buf.length&&buf[j]===0&&j-off<800)j++;
  const avail=j-off;
  console.log(k,'need',zb.length+1,'avail',avail, zb.length+1<=avail?'OK':'TOO LONG');
  if(zb.length+1<=avail){ zb.copy(buf,off); buf.fill(0,off+zb.length,Math.max(e+1,off+zb.length+1)); }
}
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.zhall.bak', buf);
console.log('done');
