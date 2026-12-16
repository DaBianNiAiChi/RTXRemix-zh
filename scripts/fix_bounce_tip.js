const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
const off=0x70c710; const en=b.toString('utf8',off,0x70c8a3);
const zh='间接反弹的最大次数，路径允许完成的最大反弹数。必须小于 16。\n数值越高，因信号偏差越小而获得更好的间接光照质量；数值越低，性能越好。\n但不建议使用非常高的值：虽然无偏渲染理论上可能需要长路径，实际上更高反弹的贡献收益递减。';
const zb=Buffer.from(zh,'utf8');
let j=off+en.length+1; while(j<b.length&&b[j]===0&&j-off<500)j++;
console.log('avail',j-off,'need',zb.length+1);
if(zb.length+1<=j-off){ zb.copy(b,off); b.fill(0,off+zb.length,j); }
else { console.log('TOO LONG need',zb.length+1,'avail',j-off); }
// Also 'A layer config group' style? Check for remaining english strings in tooltip area (need translate)
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll',b);
