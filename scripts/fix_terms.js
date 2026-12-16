const fs=require('fs');
const b=fs.readFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.base4.bak');
// Fix terms:
// 1. "光追重构" -> "光线重建" (at 0x731010, avail 32)
let k=b.indexOf(Buffer.from('光追重构','utf8'));
console.log('光追重构 at 0x'+k.toString(16));
let nb=Buffer.from('光线重建','utf8');
nb.copy(b,k); b.fill(0,k+nb.length,k+12+20);
// 2. "DLSS RR预设" -> "DLSS 光线重建预设" (avail 16; len 13 -> 18? too long) → use "DLSS 光重建预设" (14?) 
// Let's compute: "DLSS 光线重建预设" = 4+1+3*4=17 bytes+1=18 > 16 avail. Use "DLSS 光线重建" (4+1+12=17) too. 
// Alternative: "DLSS 光线重建预设"-> maybe just "DLSS 光重建预设" 4+1+12+? = 4+1+3+12=? 光重建=3 chars=9 -> "DLSS 光重建预设"=4+1+9+6=20. hmm
// maybe drop space: "DLSS光线重建预设" = 4+12+6=22. too.
// Let's check available=16 exactly: "DLSS RR预设" is 13 bytes+null=14. avail 16. So we can use up to 15 bytes.
// "DLSS光重建" = 4+9=13。 "DLSS光重建预设" = 4+9+6=19 too.
// "重建预设" can be "DLSS重建预设" = 4+6+6=16? 4+12? Wait 重建=2 chars=6 bytes, 预设=2 chars=6 -> 4+6+6=16 > 15.
// "DLSS重建预" =15? better pick something neat: "DLSS 光线重建"=17 too.
// Let's not force; keep "DLSS RR预设" but user wants RR → 光线重建. Hmm.
// Maybe change to "DLSS 光重建" (4+1+9=14) — acceptable? "DLSS 光重建预设" no.
// Let's just use "DLSS 光重建" (14) for the preset label? preset means 预设. Could do "DLSS 重建预设"=4+1+12=17.
// Actually let's check available space exactly to make sure 16 bytes includes null: avail = next non-zero distance. If avail=16 then max string content is 15 bytes + null.
// "DLSS 重建预设" = 'DLSS '+ 重建预设 = 5 + 12 = 17 > 15.
// "重建预设" alone without DLSS = 12+1=13 fits but loses DLSS prefix.
// Alternative: "DLSS_RR预设"? no.
// Decide: keep "DLSS RR预设" for preset names (RR is recognized), and change label "Ray Reconstruction" to "光线重建" (done), plus tooltip mentions. 
const rr=Buffer.from('DLSS RR预设','utf8');
console.log('keep DLSS RR? slot', rr.length);
// 3. Also change "DLSS SR预设" -> keep "DLSS SR预设"? SR = Super Resolution = 超分辨率. User said DLSS RR must be 光线重建...
// We'll update the label "Ray Reconstruction"→"光线重建" and in tooltips use 光线重建.
fs.writeFileSync('C:/Users/DaBianNiAiChi/Desktop/ghidra-rtxremix/d3d9.base5.bak', b);
console.log('wrote base5');
