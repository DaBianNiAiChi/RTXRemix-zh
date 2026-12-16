const fs=require('fs');
const dir='C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/';
const dll=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
let cps=new Set(JSON.parse(fs.readFileSync(dir+'codepoints.json','utf8')));
let add=new Set();
let i=0;
while(i<dll.length){ let st=i; while(i<dll.length&&dll[i]!==0)i++; const l=i-st;
  if(l>=1&&l<4000){ const s=dll.toString('utf8',st,i);
    if(/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/.test(s)){
      for(const ch of s){ const cp=ch.codePointAt(0); if(cp>0x7e&&!cps.has(cp)){ cps.add(cp); add.add(cp); } }
    }
  }
  i++;
}
console.log('added',add.size, [...add].map(c=>String.fromCodePoint(c)).join(''));
fs.writeFileSync(dir+'codepoints.json', JSON.stringify([...cps].sort((a,b)=>a-b)));
console.log('total', cps.size);
