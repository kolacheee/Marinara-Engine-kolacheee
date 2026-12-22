// palettes of the game itself for a contact sheet: node pal.mjs <set> <looks.json> <out.json>
import fs from 'fs'; const f='/home/user/ow/src/packages/client/src/lib/hd2d/people.js'; let s=fs.readFileSync(f,'utf8'); s=s.slice(s.indexOf('// ---------- colours'),s.indexOf('// ---------- the drawings'))+s.slice(s.indexOf('const rngOf'),s.indexOf('/** Which looks a town'));
s=s.replace(/export /g,'').replace(/^import.*$/gm,''); const m=new Function(s+';return {dress,rngOf}')(); const [,,set,lk,out]=process.argv; const L=JSON.parse(fs.readFileSync(lk)); const o={};
L.forEach((l,i)=>{ const l2={...l,old:['fc','fh'].includes(l.face)}; o[l.id]=[1,2].map(k=>Array.from(m.dress(l2,set,m.rngOf(i*77+k*991+3)))); }); fs.writeFileSync(out,JSON.stringify(o));
