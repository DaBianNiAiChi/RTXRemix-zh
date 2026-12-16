const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// The jmp sites point to rva 0x12807b50..0x12807c10 -- these are in old spot (before font growth). That means the jmp sites in .text were NOT updated by the font swap.
// The shellcodes moved by +delta=57452 = 0xE06C? Let's compute 57452=0xE06C. 0x12807b50+0xE06C=0x12815bbc. yes! shellcodes moved.
// So the .text jmp (e9) targets to shellcodes also need +delta! I forgot to adjust the 5 jmp entries.
const delta=57452;
for(const off of [0x1B135F,0x1B139B,0x1B13D0,0x1B1428,0x1B1464]){
  const siteRva=off+0xc00;
  const oldTgt=siteRva+5+b.readInt32LE(off+1);
  const newTgt=oldTgt+delta;
  const disp=newTgt-(siteRva+5);
  b.writeInt32LE(disp, off+1);
  console.log('fix jmp at 0x'+off.toString(16),'old 0x'+oldTgt.toString(16),'new 0x'+newTgt.toString(16));
}
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', b);
console.log('saved');
