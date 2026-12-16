const fs=require('fs');
const p='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(p);
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
const imageBase=0x180000000n;
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), o, va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16)}); }
const zh=secs.find(s=>s.name==='.zhfont'), text=secs[0];
const fileToVA=(fo)=>{ for(const s of secs){ if(fo>=s.raw&&fo<s.raw+s.rs) return imageBase+BigInt(s.va+(fo-s.raw)); } return null; };
let ap=zh.raw+zh.vs; if(ap%16) ap=Math.ceil(ap/16)*16;
const en='Post FX', zhS='后处理';
const k=b.indexOf(Buffer.from(en,'latin1')); const oldVA=fileToVA(k);
const zb=Buffer.from(zhS,'utf8'); zb.copy(b,ap); b[ap+zb.length]=0;
const newVA=imageBase+BigInt(zh.va+(ap-zh.raw));
ap=Math.ceil((ap+zb.length+1)/16)*16;
let lea=0,ptr=0;
for(let p2=text.raw;p2<text.raw+text.rs-7;p2++){ if((b[p2]===0x48||b[p2]===0x4C)&&b[p2+1]===0x8D&&(b[p2+2]&0xC7)===0x05){ const siteVA=imageBase+BigInt(text.va+(p2-text.raw)); if(siteVA+7n+BigInt(b.readInt32LE(p2+3))===oldVA){ b.writeInt32LE(Number(newVA-(siteVA+7n)),p2+3); lea++; } } }
const pat=Buffer.alloc(8); pat.writeBigUInt64LE(oldVA); let j=0; while(true){ const kk=b.indexOf(pat,j); if(kk<0)break; j=kk+1; const np=Buffer.alloc(8); np.writeBigUInt64LE(newVA); np.copy(b,kk); ptr++; }
console.log('Post FX lea',lea,'ptr',ptr,'oldVA 0x'+oldVA.toString(16),'newVA 0x'+newVA.toString(16));
const newVS=Math.ceil((ap-zh.raw)/16)*16; b.writeUInt32LE(newVS, zh.o+8);
const needRS=Math.ceil(newVS/0x200)*0x200; if(needRS>zh.rs) b.writeUInt32LE(needRS, zh.o+16);
const needSOI=Math.ceil((zh.va+newVS)/0x1000)*0x1000; if(needSOI>b.readUInt32LE(opt+56)) b.writeUInt32LE(needSOI,opt+56);
if(zh.raw+needRS>b.length) b=Buffer.concat([b,Buffer.alloc(zh.raw+needRS-b.length)]);
fs.writeFileSync(p,b);
console.log('newVS 0x'+newVS.toString(16),'SOI 0x'+b.readUInt32LE(opt+56).toString(16),'len 0x'+b.length.toString(16));
