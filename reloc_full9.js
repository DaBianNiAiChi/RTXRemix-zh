const fs=require('fs');
const file='C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll';
let b=fs.readFileSync(file);
const pe=b.readUInt32LE(0x3C), nsec=b.readUInt16LE(pe+6), opt=pe+24, secTab=opt+b.readUInt16LE(pe+20);
const imageBase=0x180000000n;
let secs=[]; for(let i=0;i<nsec;i++){ const o=secTab+i*40; secs.push({name:b.toString('ascii',o,o+8).replace(/\0/g,''), va:b.readUInt32LE(o+12), vs:b.readUInt32LE(o+8), raw:b.readUInt32LE(o+20), rs:b.readUInt32LE(o+16), hdr:o}); }
const zh=secs.find(s=>s.name==='.zhfont'); const text=secs.find(s=>s.name==='.text');
const fileToVA=(fo)=>{ for(const s of secs){ if(fo>=s.raw&&fo<s.raw+s.rs) return imageBase+BigInt(s.va+(fo-s.raw)); } return null; };
const fixes=[
 [0x732648,'隐藏','隐藏界面'],
 [0x732af0,'相机','摄像机信息'],
 [0x732848,'门0','传送门 0'],
 [0x732850,'门1','传送门 1'],
 [0x734020,'Z轴向上','场景 Z 轴向上'],
 [0x734118,'允许立方体','允许立方体贴图'],
 [0x734f90,'设于%s','设置于 %s'],
 [0x7304e8,'天空自检','天空自动检测'],
 [0x732a98,'显示NG HUD','显示 Nsight HUD'],
];
let ap=zh.raw+zh.vs; if(ap%16) ap=Math.ceil(ap/16)*16;
for(const [off,en,zhS] of fixes){
  const nb=Buffer.from(en,'utf8'); const zb=Buffer.from(zhS,'utf8');
  const oldVA=fileToVA(off);
  if(b.toString('utf8',off,off+nb.length)!==en) console.log('MISMATCH at 0x'+off.toString(16), JSON.stringify(b.toString('utf8',off,off+40)));
  zb.copy(b,ap); b[ap+zb.length]=0;
  const newVA=imageBase+BigInt(zh.va+(ap-zh.raw));
  ap=Math.ceil((ap+zb.length+1)/16)*16;
  let lea=0,ptr=0;
  for(let p=text.raw;p<text.raw+text.rs-7;p++){ if((b[p]===0x48||b[p]===0x4C)&&b[p+1]===0x8D&&(b[p+2]&0xC7)===0x05){ const siteVA=imageBase+BigInt(text.va+(p-text.raw)); if(siteVA+7n+BigInt(b.readInt32LE(p+3))===oldVA){ b.writeInt32LE(Number(newVA-(siteVA+7n)),p+3); lea++; } } }
  const pat=Buffer.alloc(8); pat.writeBigUInt64LE(oldVA); let j=0;
  while(true){ const kk=b.indexOf(pat,j); if(kk<0)break; j=kk+1; const np=Buffer.alloc(8); np.writeBigUInt64LE(newVA); np.copy(b,kk); ptr++; }
  console.log(en,'->',zhS,'lea',lea,'ptr',ptr);
}
const newVS=Math.ceil((ap-zh.raw)/16)*16; b.writeUInt32LE(newVS, zh.hdr+8);
console.log('newVS 0x'+newVS.toString(16));
fs.writeFileSync(file,b);
