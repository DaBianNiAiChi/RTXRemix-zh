const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
const off=0x70c710; let e=off; while(b[e]!==0)e++;
const en=b.toString('utf8',off,e);
console.log('len',e-off,'avail?');
let j=e+1; while(j<b.length&&b[j]===0&&j-off<600)j++;
console.log('avail',j-off);
const zh='间接反弹的最大次数，路径允许完成的最大反弹数。必须小于 16。\n数值越高，因信号偏差越小而获得更好的间接光照质量；数值越低，性能越好。\n但不建议使用非常高的值：虽然无偏渲染理论上可能需要长路径，实际上更高反弹的贡献收益递减。';
const zb=Buffer.from(zh,'utf8');
console.log('need',zb.length+1);
if(zb.length+1<=j-off){ zb.copy(b,off); b.fill(0,off+zb.length,j); fs.writeFileSync(f,b); console.log('written'); }
