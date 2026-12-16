const fs=require('fs');
let b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
if(nsec===10){ b.writeUInt16LE(9, pe+6); }
// verify last section is the duplicate (index 9) -> its header starts at secTab+9*40; zero it out (optional)
// set SizeOfImage back to 0x12808000 + ...; recompute: last real section is sec8 with va 0x126f1000 vs 0x116d30 -> end 0x12808030 -> SOI = 0x12809000
console.log('old SOI 0x'+b.readUInt32LE(opt+56).toString(16));
b.writeUInt32LE(0x12809000, opt+56);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.fix1.bak', b);
console.log('fixed sections now', b.readUInt16LE(pe+6), 'SOI 0x'+b.readUInt32LE(opt+56).toString(16));
