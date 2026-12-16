const fs=require('fs');
const f='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
const b=fs.readFileSync(f);
const targets=[0x1b1f6f,0x1b1fab,0x1b1fe0,0x1b2038,0x1b2074];
const rvas=[0x12815bbc,0x12815bec,0x12815c1c,0x12815c4c,0x12815c7c];
for(let k=0;k<5;k++){
  const rva=rvas[k];
  const fo=0x126b3600+(rva-0x126f1000);
  const shell=b.slice(fo,fo+64);
  let idx=-1; for(let i=0;i<shell.length-5;i++){ if(shell[i]===0xe8&&shell[i+5]===0xe9){ idx=i; break; } }
  const e9fo=fo+idx+5;
  const nextRva=rva+idx+10;
  const newdisp=targets[k]-nextRva;
  b.writeInt32LE(newdisp, e9fo+1);
  console.log('fixed jmp back at rva 0x'+rva.toString(16),'-> 0x'+targets[k].toString(16));
}
fs.writeFileSync(f,b);
