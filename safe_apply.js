const fs=require('fs');
// SAFE apply: only replace full null-terminated strings.
function applySafe(b, entries){
  let ok=0, bad=0, notfound=0;
  for(const [en,zh] of entries){
    const nb=Buffer.from(en,'utf8'); const zb=Buffer.from(zh,'utf8');
    let i=0, found=0;
    while(true){
      const k=b.indexOf(nb,i); if(k<0) break; i=k+1;
      // must be preceded by NUL (or file start) and followed by NUL -> full string
      if(k>0 && b[k-1]!==0) continue;
      if(k+nb.length>=b.length) continue;
      if(b[k+nb.length]!==0) continue;
      found++;
      // determine available: bytes from k up to next non-zero after the terminator
      let e=k+nb.length; let j=e+1; while(j<b.length&&b[j]===0&&j-k<900)j++;
      const avail=j-k;
      if(zb.length+1<=avail){
        zb.copy(b,k); b.fill(0,k+zb.length,Math.max(e+1,k+zb.length+1)); ok++;
      } else bad++;
    }
    if(found===0) notfound++;
  }
  return {ok,bad,notfound};
}
module.exports={applySafe};
