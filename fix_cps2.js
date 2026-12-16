const fs=require('fs');
const dir='C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/';
// The previous codepoints were built by scanning utf8 strings with regex; that was right.
// Now rebuild codepoints by scanning proper C strings but ONLY add chars from strings that look like real Chinese sentences.
const dll=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const cps=new Set();
let i=0; let nstr=0;
while(i<dll.length){ let st=i; while(i<dll.length&&dll[i]!==0)i++; const l=i-st;
  if(l>=1&&l<4000){
    // must be valid utf8 and all printable (ascii or CJK/punct); avoid binary garbage
    const bytes=dll.slice(st,i);
    // validate utf8 strictly
    let s; try{ s=new TextDecoder('utf-8',{fatal:true}).decode(bytes); }catch(e){ i++; continue; }
    if(!/^[\x20-\x7e\u00a0\u2000-\u206f\u3000-\u303f\u4e00-\u9fff\uff00-\uffef\n\r\t]+$/.test(s)){ continue; }
    if(!/[\u4e00-\u9fff]/.test(s)) continue;
    nstr++;
    for(const ch of s){ const cp=ch.codePointAt(0); if(cp>0x7e) cps.add(cp); }
  }
  i++;
}
console.log('chinese strings',nstr,'cps',cps.size);
let prev=JSON.parse(fs.readFileSync(dir+'codepoints.json','utf8'));
console.log('prev count',prev.length);
fs.writeFileSync(dir+'codepoints.json', JSON.stringify([...cps].sort((a,b)=>a-b)));
