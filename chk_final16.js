const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const cps=new Set(JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/codepoints.json','utf8')));
let miss=new Set(); let i=0;
while(i<b.length){ let st=i; while(i<b.length&&b[i]!==0)i++; const l=i-st;
  if(l>=3&&l<4000){ const s=b.toString('utf8',st,i); if(/^[\x20-\x7e\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+$/.test(s)){ for(const ch of s){ const cp=ch.codePointAt(0); if(cp>0x7e&&!cps.has(cp)) miss.add(ch); } } } i++; }
console.log('missing glyphs:',miss.size, [...miss].join(''));
const ttf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/zh_subset2.ttf');
console.log('font size',ttf.length,'embedded?',Buffer.compare(b.slice(0x126b3600,0x126b3600+ttf.length),ttf)===0);
const efbfbd=Buffer.from([0xEF,0xBF,0xBD]); let c=0; i=0; while(true){ const k=b.indexOf(efbfbd,i); if(k<0)break; i=k+1; c++; }
console.log('FFFD:',c);
console.log('dll len',b.length);
