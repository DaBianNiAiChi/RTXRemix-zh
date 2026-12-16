const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
// replace bytes EF BF BD EF BF BD (结��) with 果: the text should be 结果混合
const pat=Buffer.from([0xE7,0xBB,0x93,0xEF,0xBF,0xBD,0xEF,0xBF,0xBD,0xE6,0xB7,0xB7]); // 结??混合
const rep=Buffer.from([0xE7,0xBB,0x93,0xE6,0x9E,0x9C,0xE6,0xB7,0xB7]); // 结果混合
const k=b.indexOf(pat); console.log('found at 0x'+(k>=0?k.toString(16):'nf'));
if(k>=0){ rep.copy(b,k); }
// also the '若多个组件' following? find corruption
const s=b.toString('utf8');
const i2=s.indexOf('结',k);
console.log(JSON.stringify(s.slice(k-20,k+40)));
fs.writeFileSync(f,b);
