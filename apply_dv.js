const fs=require('fs');
const {applySafe}=require('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/safe_apply.js');
const out=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/dvlist.json','utf8'));
const d=JSON.parse(fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/dv_zh.json','utf8'));
const entries=[];
// indices 0..77 map to zh[0..77], index 80 -> zh[78]
for(let i=0;i<78;i++) entries.push([out[i], d.zh[i]]);
entries.push([out[80], d.zh[78]]);
for(const k of Object.keys(d.extra)) entries.push([k, d.extra[k]]);
let buf=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll');
const r=applySafe(buf, entries);
console.log('ok',r.ok,'bad',r.bad);
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/PCL/.minecraft/versions/1.21.1-Fabric 0.20.1/remix-sdk/d3d9.dll', buf);
// report fails
for(const [en] of entries){ const k=buf.indexOf(Buffer.from(en,'latin1')); if(k>=0){ let ok=(k===0||buf[k-1]===0)&&buf[k+en.length]===0; if(ok) console.log('FAIL standalone',JSON.stringify(en).slice(0,40)); } }
