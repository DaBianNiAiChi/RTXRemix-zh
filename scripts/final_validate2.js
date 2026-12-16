const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// validate everything
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16)}); }
const zh=secs[8], text=secs[0], imageBase=0x180000000n;
console.log('nsec',nsec,'secEnd 0x'+(secTab+nsec*40).toString(16),'SOH 0x'+b.readUInt32LE(opt+60).toString(16),'SOI 0x'+b.readUInt32LE(opt+56).toString(16),'file 0x'+b.length.toString(16));
console.log('zh vs 0x'+zh.vs.toString(16),'rs 0x'+zh.rs.toString(16),'raw+rs 0x'+(zh.raw+zh.rs).toString(16));
let n=0,bad=0;
for(let p=text.raw;p<text.raw+text.rs-7;p++){ if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); const tgtVA=siteVA+7n+BigInt(b.readInt32LE(p+3)); const rva=Number(tgtVA-imageBase); if(rva>=zh.va&&rva<zh.va+zh.vs){ n++; const fo=zh.raw+(rva-zh.va); if(b[fo]<0x20||b[fo]===0xff) bad++; } } }
console.log('leas into zh:',n,'bad',bad);
const ttf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/zh_subset2.ttf');
console.log('font embedded==ttf', Buffer.compare(b.slice(zh.raw,zh.raw+ttf.length), ttf)===0);
const cps=new Set(JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/codepoints.json','utf8')));
let miss=new Set(); let i=0;
while(i<b.length){ let st=i; while(i<b.length&&b[i]!==0)i++; const l=i-st;
  if(l>=3&&l<4000){ const s=b.toString('utf8',st,i); if(/^[\x20-\x7e\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+$/.test(s)){ for(const ch of s){ const cp=ch.codePointAt(0); if(cp>0x7e&&!cps.has(cp)) miss.add(ch); } } } i++; }
console.log('missing glyphs:',miss.size, [...miss].join(''));
// unexpected FFFD
const efbfbd=Buffer.from([0xEF,0xBF,0xBD]); let c=0; i=0; while(true){ const k=b.indexOf(efbfbd,i); if(k<0)break; i=k+1; c++; }
console.log('FFFD count:',c);
