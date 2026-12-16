const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
// fix \n[标志： (11 bytes) -> 9-byte \n[标志: (same length as original)
const k=0x124e2b88;
const nz=Buffer.from('\n[标志:','utf8'); // 0a 5b e6 a0 87 e5 bf 97 3a = 9
console.log('new len',nz.length);
nz.copy(b,k); b.fill(0,k+nz.length,k+11);
fs.writeFileSync(f,b);
console.log(JSON.stringify(b.toString('utf8',0x124e2b70,0x124e2ba0)));
