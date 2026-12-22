// @ts-nocheck
// The stock party of every setting outside the fantasy one: four people each, put together from the wardrobe.
import { Solo, TAILOR } from './folk.js';
import { dress } from './wardrobe.js';

const { SLOT } = TAILOR, BASE = { skin: '#efc39c', hair: '#3c2a24', tip: '#6a4a3a', top: '#5a5a62', trim: '#e0d8c8', bottom: '#40404a', shoe: '#33303a', accent: '#c05a40', linen: '#ece6da', leather: '#4a3a32', wood: '#8a6440', metal: '#c0c6ce' };
/** face: which face (odd ones are softer), wide and tall: their build, still: how they stand */
const one = (face, wide, tall, still, wear, col, more = {}) => { const c = []; for (const [k, v] of Object.entries({ ...BASE, ...col })) c[SLOT[k]] = v; return { parts: ['head', ...dress(wear).parts], col: c, face, wide, tall, headK: 1, kid: false, skirted: false, carry: false, still, ...more }; };
const held = { carry: true };

/** folder in party-sprites -> the four, in the same order as its sheets: fighter, scholar, scout, healer */
export const PARTIES = {
  cyberpunk: [
    one(1, .96, .98, 'still0', { hair: 'undercut', top: 'techjacket', bottom: 'tights', extra: ['neonblade'] }, { skin: '#f6d3b4', hair: '#d8508a', tip: '#ffa8d0', top: '#30344a', trim: '#262a38', accent: '#42e8c8', bottom: '#2c2e3e', shoe: '#2a2c36', leather: '#23252e', metal: '#b4bcc8' }),
    one(4, .98, 1.03, 'still1', { hair: 'mohawk', hat: 'visor', top: 'longcoat', bottom: 'cargo' }, { skin: '#e3b08a', hair: '#2f9c94', tip: '#80f0e0', top: '#46346c', trim: '#2c2840', accent: '#f050a8', bottom: '#2c2c3a', linen: '#24242e', shoe: '#26262e', leather: '#24252e' }),
    one(2, 1.12, 1.06, 'still3', { hair: 'fade', beard: 'coilbeard', top: 'meshvest', bottom: 'cargo', extra: ['wrench', 'backpack'] }, { skin: '#91664c', hair: '#2c2630', tip: '#4a4150', top: '#d8d8de', trim: '#40445a', accent: '#f0a83c', bottom: '#3a4050', linen: '#3a3c48', shoe: '#b8802c', leather: '#34363e' }),
    one(3, .93, .96, 'still2', { hair: 'asym', top: 'cropjacket', bottom: 'techskirt', extra: ['medkit'] }, { skin: '#d39a70', hair: '#6a4ac0', tip: '#b498f4', top: '#e2e4ec', trim: '#3a3c50', accent: '#58e88c', bottom: '#33384e', linen: '#3a3f56', shoe: '#2a2c38', leather: '#2e3038' }),
  ],
  modern_day: [
    one(0, 1.0, 1.03, 'still0', { hair: 'sidepart', top: 'blazer', bottom: 'slacks', extra: ['briefcase'] }, { hair: '#3a2820', tip: '#66483a', top: '#4e4640', bottom: '#4a423c', linen: '#f0ece2', shoe: '#33281f', leather: '#6a442c', metal: '#d8b860' }),
    one(5, .97, 1.0, 'still2', { hair: 'afro', top: 'hoodie', bottom: 'jeans', extra: ['headphones', 'backpack'] }, { skin: '#6f4e3e', hair: '#2a2228', tip: '#4c4048', top: '#c0503e', trim: '#e8dcc4', bottom: '#40557c', accent: '#d8b050', shoe: '#ece8e0', leather: '#3a3438', metal: '#50525a' }),
    one(8, 1.12, 1.05, 'still3', { hair: 'crop', hat: 'beanie', beard: 'full', top: 'puffer', bottom: 'chinos', extra: ['backpack'] }, { skin: '#e3b08a', hair: '#7e4e2e', tip: '#b88050', top: '#3c6a50', trim: '#2c4438', bottom: '#6a5844', accent: '#2f6e58', shoe: '#5c4030', leather: '#4a3a30' }),
    one(7, .95, .98, 'still0', { hair: 'messybun', top: 'bomber', bottom: 'slacks', extra: ['hivis', 'medkit'] }, { skin: '#f6d3b4', hair: '#b07a40', tip: '#e8bc78', top: '#34466c', trim: '#26324e', bottom: '#2e3a58', accent: '#c8d838', metal: '#e4e8ec', shoe: '#2a2a30', linen: '#f0ece6' }),
  ],
  post_apocalyptic: [
    one(0, 1.02, 1.04, 'still1', { hair: 'crop', hat: 'fedora', beard: 'goatee', top: 'patchcoat', bottom: 'ripped', extra: ['bandana', 'holster'] }, { skin: '#d39a70', hair: '#4a3024', tip: '#7a5238', top: '#7c5e44', trim: '#6a4c34', bottom: '#4a4c56', accent: '#3f7c86', linen: '#d0c4a8', leather: '#4c382c', shoe: '#4a362a', metal: '#8c9098' }),
    one(3, .96, 1.0, 'still0', { hair: 'boxbraids', hat: 'gogglesup', top: 'ragvest', bottom: 'wrapped', extra: ['bandana', 'wrench'] }, { skin: '#6f4e3e', hair: '#2a2228', tip: '#4c4048', top: '#7c5240', trim: '#a88a5c', bottom: '#a04c34', accent: '#3f98a0', linen: '#c8b898', leather: '#5c4232', shoe: '#5c4636', metal: '#a4a098' }),
    one(22, 1.0, .99, 'stillG', { hair: 'waves', beard: 'full', top: 'poncho', bottom: 'ripped', extra: ['staff'] }, { skin: '#e3b08a', hair: '#cfcac2', tip: '#f4f0e8', top: '#a08c64', trim: '#5c6a5a', bottom: '#6e5a3c', accent: '#4e8678', linen: '#cdc2aa', wood: '#7a5438', shoe: '#5a4030' }, held),
    one(1, .94, .97, 'still2', { hair: 'ringlets', top: 'layered', bottom: 'ragskirt', extra: ['scarf', 'medkit'] }, { skin: '#f6d3b4', hair: '#a5522c', tip: '#e09858', top: '#7e8a88', trim: '#c8b088', bottom: '#5a6a70', accent: '#5a8a62', linen: '#e0d6bc', leather: '#5c4030', shoe: '#503a2c' }),
  ],
  space_opera: [
    one(7, .97, 1.0, 'still1', { hair: 'pony', top: 'jumpsuit', bottom: 'suitlegs', extra: ['holster'] }, { skin: '#efc39c', hair: '#5a3a28', tip: '#8e6242', top: '#c8602c', trim: '#ece8e2', accent: '#50b8f0', leather: '#363a44', shoe: '#363a44', metal: '#aeb6c2' }),
    one(2, 1.12, 1.05, 'still0', { hair: 'fade', hat: 'headset', beard: 'coilbeard', top: 'fieldvest', bottom: 'spacepants', extra: ['wrench'] }, { skin: '#6f4e3e', hair: '#2a2228', tip: '#4c4048', top: '#46689a', trim: '#e0b050', bottom: '#40557c', accent: '#f0cc58', linen: '#e8e8ea', leather: '#3e424e', shoe: '#3e424e' }),
    one(4, 1.04, 1.05, 'still0', { hair: 'buzz', hat: 'marinehelm', top: 'marine', bottom: 'armorlegs' }, { linen: '#e2e5ea', leather: '#3a3e4a', trim: '#3a2a20', accent: '#f08038', top: '#e2e5ea', shoe: '#e2e5ea' }),
    one(5, .94, .98, 'still2', { hair: 'bob', top: 'uniform', bottom: 'spacepants', extra: ['medkit'] }, { skin: '#f6d3b4', hair: '#26222c', tip: '#4a4556', top: '#34465e', trim: '#dfe4ea', bottom: '#2f7a78', accent: '#40b890', linen: '#f0f2f4', leather: '#2e323c', shoe: '#2a2c34', metal: '#e0b850' }),
  ],
  the_1920s: [
    one(0, 1.0, 1.04, 'still0', { hair: 'crop', hat: 'fedora', top: 'trench', bottom: 'oxfords' }, { hair: '#4a3024', tip: '#7a5238', top: '#a08a60', trim: '#7a6444', bottom: '#4a3c34', linen: '#f0e8d8', leather: '#4a3428', shoe: '#33261f', accent: '#8a3a34', metal: '#d0a850' }),
    one(5, .94, .98, 'still2', { hair: 'marcel', hat: 'cloche', top: 'furcoat', bottom: 'pencil', extra: ['tome'] }, { skin: '#f6d3b4', hair: '#26222c', tip: '#4a4556', top: '#2f6478', trim: '#d8cfc0', bottom: '#2a4c60', accent: '#3c8296', linen: '#f0ece4', leather: '#4a3830', shoe: '#33282a', metal: '#d8b860' }),
    one(8, 1.1, 1.03, 'still1', { hair: 'crop', hat: 'flatcap', beard: 'full', top: 'waistcoat', bottom: 'oxfords' }, { skin: '#e3b08a', hair: '#a86c38', tip: '#dca468', top: '#7a5c40', trim: '#5e6e42', bottom: '#4e6644', accent: '#c89438', linen: '#f0e8d8', leather: '#4a3428', shoe: '#33261f', metal: '#d8b050' }),
    one(21, .97, 1.0, 'still0', { hair: 'curls', top: 'threepiece', bottom: 'oxfords', extra: ['glasses', 'briefcase'] }, { skin: '#f6d3b4', hair: '#cfcac2', tip: '#f4f0e8', top: '#44424c', trim: '#8a3a40', bottom: '#3e3c46', accent: '#a83c3c', linen: '#f4efe4', leather: '#6a4028', shoe: '#2a2428', metal: '#d8b050' }),
  ],
  wuxia_xianxia: [
    one(0, .98, 1.03, 'still0', { hair: 'wuxialong', top: 'hanfu', bottom: 'robeskirt', extra: ['jian'] }, { hair: '#241f28', tip: '#443a4a', top: '#e6e2da', trim: '#34568a', bottom: '#dcd8d0', accent: '#4a78b0', linen: '#f4f0e8', leather: '#2e3444', metal: '#d8b050', shoe: '#33303a' }, { skirted: true }),
    one(22, .96, 1.0, 'still2', { hair: 'topknot', hat: 'guan', beard: 'long', top: 'hanfu', bottom: 'robeskirt', extra: ['tome'] }, { hair: '#d8d4ce', tip: '#f6f2ea', top: '#4e7c6c', trim: '#dcd2b8', bottom: '#44685c', accent: '#8a5a86', linen: '#f0e8d8', metal: '#d8b050', shoe: '#e4dccc' }, { skirted: true }),
    one(4, 1.08, 1.0, 'stillG', { hair: 'crop', hat: 'douli', top: 'shortjacket', bottom: 'loose', extra: ['staff'] }, { skin: '#d39a70', hair: '#241f28', tip: '#443a4a', top: '#8a5638', trim: '#e8dcc0', bottom: '#4a3a34', accent: '#a83c30', linen: '#ece0c8', wood: '#d0a850', leather: '#5a3e2e', metal: '#8a6440', shoe: '#33282a' }, held),
    one(5, .93, .97, 'still2', { hair: 'coiled', top: 'ruqun', bottom: 'qun', extra: ['gauze'] }, { skin: '#f6d3b4', hair: '#241f28', tip: '#443a4a', top: '#4e8a5c', trim: '#d05038', bottom: '#78ac80', accent: '#c84a38', linen: '#f2ece0', metal: '#d8b050', shoe: '#e4dccc' }, { skirted: true }),
  ],
};
export const partyFigure = (folder, i, q) => new Solo(PARTIES[folder][i], { q });
