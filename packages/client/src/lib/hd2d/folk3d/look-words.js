// @ts-nocheck
// A drawn person in the story's words: who they look like (woman, old man, child), their hair, and what they wear in
// what colour. The story gets this when the party walks up to somebody in town, so the Game Master describes the
// figure on screen, not a stranger it made up (owner's question 2027-01-01: a black-haired figure told as blonde).
import { TAILOR } from './folk.js';
const { SLOT } = TAILOR;

const hsl = (hex) => { const n = parseInt(String(hex).replace('#', ''), 16); if (!Number.isFinite(n)) return null; const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return { h: 0, s: 0, l }; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; return { h, s, l }; };

/** A cloth colour in one plain word or two. */
export function colourWord(hex) { const c = hsl(hex); if (!c) return null; const { h, s, l } = c;
  if (l < .13) return 'black'; if (l > .86 && s < .35) return 'white'; if (s < .12) return l < .35 ? 'charcoal' : l < .7 ? 'grey' : 'pale grey';
  if (h < 14 || h >= 340) return l < .32 ? 'dark red' : l > .7 ? 'pink' : 'red';
  if (h < 45) return l < .38 ? 'brown' : s < .45 && l > .55 ? 'beige' : l > .62 ? 'peach' : s < .5 ? 'tan' : 'orange';
  if (h < 65) return s < .4 ? (l < .45 ? 'olive' : 'cream') : l < .4 ? 'ochre' : 'yellow';
  if (h < 160) return l < .3 ? 'dark green' : s < .3 ? 'sage green' : 'green';
  if (h < 195) return 'teal';
  if (h < 255) return l < .3 ? 'navy' : l > .68 ? 'light blue' : 'blue';
  if (h < 300) return l > .65 ? 'lilac' : 'purple';
  return l > .62 ? 'pink' : 'plum'; }

/** Hair in the words people use for it. */
export function hairWord(hex) { const c = hsl(hex); if (!c) return null; const { h, s, l } = c;
  if (l < .17) return 'black'; if (s < .14) return l > .75 ? 'white' : 'grey';
  if (l > .55 && h >= 30 && h < 60) return 'blonde'; if (l > .7) return h < 30 ? 'strawberry blonde' : 'blonde';
  if ((h < 22 || h > 340) && s > .45) return l < .35 ? 'auburn' : 'red';
  if (h > 180 && h < 330) return h < 260 ? 'blue' : 'purple';
  if (h > 80 && h < 180) return 'green';
  return l < .28 ? 'dark brown' : l < .45 ? 'brown' : 'light brown'; }

// the garments whose names are not the words a reader knows
const GARMENT = { kosode: 'kimono', kimono: 'kimono', haori: 'haori jacket', kamishimo: 'stiff-shouldered kamishimo', yoroi: 'lacquered armour', uchikake: 'long over-robe', monkrobe: "monk's robe",
  jeogori: 'jeogori jacket', durumagi: 'long durumagi coat', dallyeong: "official's round-collared robe", cheollik: "soldier's cheollik coat", dangui: "court lady's dangui jacket",
  guanfu: "official's robe", jinzhuang: 'fitted fighting jacket', beizi: 'long open beizi robe', hanfu: 'robe', ruqun: 'jacket and skirt', techjacket: 'tech jacket', openjacket: 'open jacket', openflight: 'flight jacket', puffervest: 'puffer vest',
  barechest: 'nothing above the waist', shortjacket: 'short jacket', mail: 'mail armour', cuirass: 'breastplate', gown: 'gown', shawl: 'shawl' };
const BOTTOM = { chima: 'long skirt', hakama: 'hakama trousers', baji: 'baggy trousers', robeskirt: null, qun: 'long skirt', kimono: null, loose: 'loose trousers', boots: null };
const HATS = { gat: 'black horsehair gat hat', jingasa: 'flat lacquered hat', kabuto: 'horned helmet', samo: "official's winged cap", wushamao: "official's winged cap", jeonrip: 'feathered soldier\'s hat', douli: 'conical straw hat', straw: 'straw hat', eboshi: 'tall black cap', kettle: 'iron helmet' };
const word = (name) => name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();

/** "an old woman with grey hair, in a blue kimono and a straw hat", or null when nothing can be said. */
export function lookWords(p) { if (!p || !Array.isArray(p.parts)) return null; const col = p.col || [];
  const part = (k) => p.parts.find((x) => x.startsWith(k + ':'))?.slice(k.length + 1).split('~')[0];
  const who = p.kid ? (p.fem ? 'a girl' : 'a boy') : p.old ? (p.fem ? 'an older woman' : 'an older man') : p.fem ? 'a woman' : 'a man';
  const hair = part('hair'), hat = part('hat'), top = part('top'), bottom = part('bottom');
  const hw = hair === 'shaven' || hair === 'none' || hair === 'bald' ? 'a shaven head' : hair ? `${hairWord(col[SLOT.hair]) ?? 'dark'} hair` : null;
  const tw = top ? (GARMENT[top] ?? word(top)) : null, tc = colourWord(col[SLOT.top]);
  const bw = bottom && !(bottom in BOTTOM && BOTTOM[bottom] === null) ? (BOTTOM[bottom] ?? word(bottom)) : null, bc = colourWord(col[SLOT.bottom]);
  const wear = [tw && (tw.startsWith('nothing') ? tw : `${tc ? tc + ' ' : ''}${tw}`), bw && bw !== tw && `${bc && bc !== tc ? bc + ' ' : ''}${bw}`, hat && (HATS[hat] ?? word(hat))].filter(Boolean);
  const an = (s) => (s.startsWith('nothing') || /s$/.test(s) && !/dress$/.test(s) ? s : (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s);
  return [who, hw && `with ${hw}`, wear.length && `in ${wear.map(an).join(', ').replace(/, ([^,]*)$/, ' and $1')}`].filter(Boolean).join(' ').replace(/ in /, ', in '); }
