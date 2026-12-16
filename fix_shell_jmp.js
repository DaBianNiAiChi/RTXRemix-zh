const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// after the font shift, the shellcode's jmp back e9 disp became wrong (it now points 0x1bffdb instead of 0x1b1f6f)
// because the shellcode's internal lea/jmp are rip-relative — they were computed for old positions.
// When we moved shellcode by delta, both the instruction and its target code in .text unchanged, so lea rip to .text (e.g. lea rax [rip-13] for rsp etc) will be off by delta? Wait lea rax [rip-13] is to a data within shellcode (mov [rsp+28],rax).
// Any rip-relative ref from shellcode to .text must be re-adjusted by -delta (since shell moved but .text didn't).
// Specifically: lea rax (0x48 8D 05 cc ff ff ff) is local (target within shellcode) fine relative.
// jmp back e9 disp: target in .text didn't move; shell moved +delta -> need disp -= delta.
// Let's fix the 5 jmp-backs: recompute target from old disp then set new disp = old target - (new_after_e9_rva)
for(const rva of [0x12815bbc,0x12815bec,0x12815c1c,0x12815c4c,0x12815c7c]){
  const fo=0x126b3600+(rva-0x126f1000);
  const shell=b.slice(fo,fo+64);
  let idx=-1; for(let i=0;i<shell.length-5;i++){ if(shell[i]===0xe8&&shell[i+5]===0xe9){ idx=i; break; } }
  if(idx<0){ console.log('no jmp back found at 0x'+rva.toString(16)); continue; }
  const e9fo=fo+idx+5; const olddisp=b.readInt32LE(e9fo+1);
  const oldtgt=rva+idx+5+5+olddisp; // e9 at rva+idx+5, next = +5
  console.log('rva 0x'+rva.toString(16),'jmpback currently to 0x'+oldtgt.toString(16));
  // Correct target: original return address for this shell = match by order: sites order 0x1b1f6f,0x1b1fab,0x1b1fe0,0x1b2038,0x1b2074
}
