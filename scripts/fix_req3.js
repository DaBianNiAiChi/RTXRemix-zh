const fs=require('fs');
let b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.base3.bak');
// 1) ，渲染分辨率： → ；渲染分辨率：
let off=0x124cfa78;
let nb=Buffer.from('；渲染分辨率：','utf8');
nb.copy(b,off); b.fill(0, off+nb.length, off+30);
// 2) 定 制 → 定制
off=0x730cc8;
nb=Buffer.from('定制','utf8');
nb.copy(b,off); b.fill(0, off+nb.length, off+8);
// 3) 全分辨率 → 原生分辨率  (at 0x72fc18, avail? check)
const full=Buffer.from('全分辨率','utf8'); let k=b.indexOf(full);
console.log('full at 0x'+k.toString(16));
// check available bytes after 全分辨率+null
let e=k+full.length; let i=e+1; while(i<b.length&&b[i]===0&&i-k<60)i++;
console.log('avail', i-k);
const nat=Buffer.from('原生分辨率','utf8');
console.log('native len', nat.length);
if(nat.length+1 <= i-k){ nat.copy(b,k); b.fill(0,k+nat.length,i); console.log('replaced with 原生分辨率'); }
else { console.log('too long for slot, available',i-k,'need',nat.length+1); }
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.base4.bak', b);
console.log('wrote base4');
