const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const arr=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/desc_remaining.json','utf8'));
const entries=[
 ['Minimum driver version required: ', '最低所需驱动版本：'],
 ['Calculates the length (magnitude) of a vector.\n\nComputes the Euclidean length of the vector using the formula: sqrt(xÂ² + yÂ² + zÂ² + ...).', '计算向量的长度（模长）。\n\n用公式 sqrt(x² + y² + z² + ...) 计算欧几里得长度。'],
];
const r=applySafe(buf, entries);
console.log(r);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
// count remaining again
let rem=0, idx=[]; for(let i=0;i<arr.length;i++) if(buf.includes(Buffer.from(arr[i][1],'latin1'))){rem++; idx.push(i);}
console.log('remaining:',rem, idx.join(','));
