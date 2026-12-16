const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.base3.bak');
// 1. "，渲染分辨率：" at 0x124cfa78 -> "；渲染分辨率："  (same byte length: ，=3 bytes, ；=3 bytes)
let off=0x124cfa78;
const cur=b.toString('utf8',off,off+30);
console.log('at 0x124cfa78:', JSON.stringify(cur));
// "，渲染分辨率：" = 3+3*4=15 bytes + null. Replace first char.
const newS='；渲染分辨率：';
const nb=Buffer.from(newS,'utf8');
nb.copy(b,off);
b.fill(0, off+nb.length, off+Math.max(nb.length+1, 30));
// 2. 定制: at 0x730cc8 "定 制"
off=0x730cc8;
console.log('0x730cc8:', JSON.stringify(b.toString('utf8',off,off+12)));
const dz=Buffer.from('定制','utf8');
dz.copy(b,off); b.fill(0, off+dz.length, off+dz.length+5);
// 3. Full Resolution → 原生分辨率: find '全分辨率' occurrence(s)
const s=b.toString('utf8');
let idx=0, cnt=0;
while(true){const k=s.indexOf('全分辨率',idx); if(k<0)break; idx=k+1; cnt++; console.log('全分辨率 at char idx',k, '0x'+k.toString(16)); }
// safer: operate via latin1 byte offsets using Buffer.indexOf(Buffer.from('全分辨率'))
