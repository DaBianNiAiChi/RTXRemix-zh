const fs=require('fs');
let b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
// 定制 is chosen value text at 0x730cc8 (Custom). Need 自定义 (9 bytes). No space: original 6 bytes + nul = 7, available 8? Let's check.
const off=0x730cc8;
let e=off; while(b[e]!==0)e++;
let j=e+1; while(j<b.length&&b[j]===0&&j-off<60)j++;
console.log('cur len',e-off,'avail',j-off, 'text',JSON.stringify(b.toString('utf8',off,e)));
// 自定义 is 9 bytes +1 nul=10 > 8. Must relocate.
// Find refs (lea) to this address
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16), hdr:o}); }
const imageBase=0x180000000n;
const oldVA=fileToVA(off);
function fileToVA(fo){ for(const s of secs){ if(fo>=s.raw&&fo<s.raw+s.rs) return imageBase+BigInt(s.va+(fo-s.raw)); } return null; }
console.log('oldVA 0x'+oldVA.toString(16));
// count lea refs in text
const text=secs.find(s=>s.name==='.text');
let sites=[];
for(let p=text.raw;p<text.raw+text.rs-7;p++){ if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); if(siteVA+7n+BigInt(b.readInt32LE(p+3))===oldVA) sites.push(p); } }
console.log('lea sites',sites.length, sites.map(p=>'0x'+p.toString(16)).join(','));
// append 自定义 to zhfont tail
const zh=secs.find(s=>s.name==='.zhfont');
let ap=zh.raw+zh.vs; if(ap%16)ap=Math.ceil(ap/16)*16;
const zb=Buffer.from('自定义','utf8'); zb.copy(b,ap); b[ap+zb.length]=0;
const newVA=imageBase+BigInt(zh.va+(ap-zh.raw));
console.log('newVA 0x'+newVA.toString(16));
for(const p of sites){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); b.writeInt32LE(Number(newVA-(siteVA+7n)),p+3); }
const newVS=Math.ceil((ap+zb.length+1-zh.raw)/16)*16;
b.writeUInt32LE(newVS, zh.hdr+8);
const needSOI=Math.ceil((zh.va+newVS)/0x1000)*0x1000; const curSOI=b.readUInt32LE(opt+56);
if(needSOI>curSOI) b.writeUInt32LE(needSOI,opt+56);
console.log('newVS 0x'+newVS.toString(16),'SOI 0x'+b.readUInt32LE(opt+56).toString(16));
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll',b);
