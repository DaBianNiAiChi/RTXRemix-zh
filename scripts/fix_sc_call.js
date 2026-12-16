const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(f);
const fo=(r)=>0x126b3600+(r-0x126f1000);
const rvas=[0x12815bbc,0x12815bec,0x12815c1c,0x12815c4c,0x12815c7c];
const callTarget=0x3a4230;
for(const rva of rvas){
  const p=fo(rva);
  // call at offset 29 (e8)
  if(b[p+29]!==0xe8) { console.log('no e8 at', rva.toString(16)); continue; }
  const nextRva=rva+34;
  const newRel=callTarget-nextRva;
  b.writeInt32LE(newRel, p+30);
  console.log('fixed call at rva 0x'+rva.toString(16)+' new rel 0x'+newRel.toString(16)+' -> target 0x'+(nextRva+newRel).toString(16));
}
fs.writeFileSync(f,b);
