const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// We relocated Custom's value text (0x730cc8) to newVA via 3 lea sites. But custom@730cc8 NOT changed. That's fine (unreferenced now).
// Check whether the old 0x730cc8 string is referenced by any other mechanism: absolute pointer maybe
const oldVA=0x180731cc8n; const pat=Buffer.alloc(8); pat.writeBigUInt64LE(oldVA);
let i=0,n=0; while(true){ const k=b.indexOf(pat,i); if(k<0)break; i=k+1; n++; console.log('abs ptr at 0x'+k.toString(16)); }
console.log('abs ptr count',n);
// verify new 自定义 at new location: search for it near zhfont
const k=b.indexOf(Buffer.from('自定义','utf8'));
console.log('自定义 first at 0x'+k.toString(16));
