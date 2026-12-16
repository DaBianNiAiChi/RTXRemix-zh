const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.base3.bak');
const needle=Buffer.from('全分辨率','utf8');
let i=0;
while(true){const k=b.indexOf(needle,i); if(k<0)break; console.log('byte off 0x'+k.toString(16)); i=k+1;}
// check around that offset hexdump for context and padding
const k=b.indexOf(needle);
console.log('ctx', JSON.stringify(b.slice(k-20,k+40).toString('utf8')));
// count total
