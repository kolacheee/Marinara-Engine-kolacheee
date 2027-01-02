// @ts-nocheck
// What an attack or an ability looks like: which move the fighter makes and which effect goes with it. Read from its
// name (the bestiary's own abilities, the rules' spells, or whatever a Game Master called it), its element and how far
// off the target stands.
import { elementOf } from './effects.js';

/** One line: what it is called, the moves for a person (in order of liking), for a creature, and the effect.
 *  Effects: strike (a blow), fly (something thrown or shot: `what`), breath, nova (all round), blast (over there), zap,
 *  web, drain, bless, mark, shout, quake, summon, step (gone and back), self. */
const TABLE = [
  // what beasts do
  [/swarm bite|swarms?\b|gnaw/i, ['flurry', 'jab'], ['maul', 'snap'], 'strike'],
  [/engulf|envelop|smother|swallow|devour/i, ['touch'], ['engulf', 'bite'], 'strike'],
  [/venom fang|\bbite\b|fang|jaws|beak|\bgnash|peck/i, ['jab'], ['bite'], 'strike', { teeth: 1 }],
  [/pounce|leap|charge(?! up)|dive|swoop|ram\b|rush/i, ['smash', 'thrust', 'kick'], ['pounce', 'gore'], 'strike', { leap: 1 }],
  [/gore|\bhorns?\b|tusk|antler|butt\b|headbutt/i, ['thrust'], ['gore', 'bite'], 'strike'],
  [/tail|sweep|whip|lash/i, ['sweep', 'spin'], ['tailsweep', 'claw'], 'strike', { wide: 1 }],
  [/trample|stomp|slam|stagger|smash|crush|pummel|bash|hoof|hooves/i, ['smash', 'bonk', 'punch'], ['slam'], 'strike', { heavy: 1 }],
  [/maul|rend|multiattack|frenzy|savage/i, ['flurry', 'sweep', 'spin', 'bonk', 'punch'], ['maul', 'claw'], 'strike', { claws: 1 }],
  [/claw|talon|rake|scratch|pincer/i, ['slash', 'punch'], ['claw'], 'strike', { claws: 1 }],
  [/constrict|squeeze|grapple|tentacle|strangle|root snare|entangle|snare/i, ['touch', 'point'], ['constrict', 'maul'], 'bind'],
  [/\bwebs?\b|\bnet\b|glue|silk/i, ['throw'], ['web', 'spit'], 'web'],
  [/breath(?!e)|exhale|flamethrower|\bspew|cone of/i, ['bolt'], ['breath', 'spit'], 'breath'],
  [/\bstings?\b|stinger|barbed tail|tail spike/i, ['jab'], ['sting', 'bite'], 'strike'],
  [/spit|acid spit|venom spray|quill|spine/i, ['throw'], ['spit'], 'fly', { what: 'spit', el: 'acid' }],
  [/spore|stench|miasma|\bcloud\b|\bgas\b/i, ['nova'], ['shake', 'roar'], 'nova', { el: 'poison' }],
  [/wail|shriek|scream|howl|\broar|bellow|frightful|dissonant|thunderwave|swordsong/i, ['shout'], ['roar', 'howl'], 'shout'],
  [/gaze|glare|stare|petrify|evil eye/i, ['point'], ['roar', 'cast'], 'gaze'],
  [/buffet|wing attack|gust|cyclone|whirlwind|tornado|edge wind/i, ['bolt'], ['buffet', 'cast'], 'fly', { what: 'orb', el: 'wind' }],
  [/split|divide|spawn/i, ['nova'], ['split', 'shake'], 'summon'],
  [/burrow|tunnel|\bdig\b/i, ['touch'], ['dig'], 'quake'],
  // helping
  [/\bsongs?\b|ballad|hymn|refrain|anthem|lullab|serenade|dirge|elegy|\baria\b|chorus|melody|crescendo|encore|minuet|paean|bardic|countercharm|\btunes?\b/i, ['rally', 'bless'], ['howl', 'cast'], 'bless', { el: 'radiant', music: 1 }],
  [/shield ally|protect|ward|sanctuary|barrier|bulwark|shield of|mage armor/i, ['bless', 'guard'], ['roar'], 'bless', { el: 'radiant' }],
  [/war cry|rally|inspir|command|battle cry|fair wind|haste|bless|encourag/i, ['rally', 'bless'], ['howl', 'roar'], 'bless', { el: 'radiant', shout: 1 }],
  [/regenerat|self-repair|mend|heal|cure|restor|first aid|bandage|lay on hands|second wind|potion|salve|treat/i, ['mend', 'bless'], ['cast'], 'bless', { el: 'heal' }],
  [/harden|brace|stoneskin|\bparry|\bdodge|defen[ds]|guard/i, ['guard'], ['block'], 'self', { el: 'force' }],
  [/run hot|rage|overclock|berserk|fury|focus|\bpower up/i, ['shout'], ['roar'], 'self', { el: 'fire' }],
  // harm from afar
  [/hurl boulder|boulder|throw rock|rock throw|catapult/i, ['hurl'], ['slam'], 'fly', { what: 'boulder', el: 'earth' }],
  [/grenade|bomb|dynamite|molotov|explosive/i, ['throw'], ['spit'], 'lob', { el: 'fire' }],
  [/taser|shock prod|stun baton/i, ['thrust', 'jab'], ['bite'], 'strike', { el: 'lightning' }],
  [/suppressing|burst|full auto|barrage|volley|strafe/i, ['burst', 'loose', 'shoot'], ['spit'], 'fly', { shots: 5 }],
  [/lock on|snipe|aimed|deadeye|headshot/i, ['shoot', 'fire', 'loose'], ['spit'], 'fly', { slow: 1 }],
  [/arrow|\bbow\b|bolt gun|crossbow|sling|javelin|dart|throwing|thrown|knife throw/i, ['loose', 'shoot', 'throw'], ['spit'], 'fly', { what: 'arrow' }],
  [/shot\b|shoot|gun|rifle|pistol|revolver|blaster|laser|railgun/i, ['shoot', 'fire'], ['spit'], 'fly', { what: 'bullet' }],
  // magic
  [/fireball|meteor|explosion|flame strike|ice storm|eruption|storm of|blade storm|thorn storm|shatter/i, ['nova'], ['roar', 'cast'], 'blast'],
  [/quake|earthquake|tremor|erupt/i, ['nova'], ['slam'], 'quake', { el: 'earth' }],
  [/tidal|torrent|undertow|\bwave\b/i, ['nova'], ['cast'], 'nova', { el: 'water' }],
  [/spirit guardians|nova|burning hands|word of|holy word|turn undead/i, ['nova'], ['cast'], 'nova'],
  [/life sap|drain|vampir|siphon|leech|chill touch|life steal/i, ['touch', 'bolt'], ['bite', 'cast'], 'drain', { el: 'necrotic' }],
  [/lightning|chain light|\bspark\b|\bzap\b|electro/i, ['bolt'], ['cast', 'spit'], 'zap', { el: 'lightning' }],
  [/doom|hex|curse|bane|mark target|hunter's mark|bewitch|charm|confus|sleep|hold person|slow\b|fear|dread|weaken|blind/i, ['point', 'bolt'], ['cast', 'roar'], 'mark', { el: 'psychic' }],
  [/smite|divine|guiding|sacred flame|moonbeam|pillar/i, ['chop', 'smash', 'stab', 'bolt'], ['cast'], 'pillar', { el: 'radiant' }],
  [/magic missile|missile/i, ['bolt'], ['cast'], 'fly', { what: 'missile', el: 'force', shots: 3 }],
  [/beam|ray\b|eldritch|disintegrat/i, ['bolt'], ['breath', 'cast'], 'zap', { beam: 1 }],
  [/teleport|misty step|blink|vanish|dimension/i, ['point'], ['shake'], 'step', { el: 'force' }],
  [/summon|conjure|call |animate|raise dead/i, ['nova', 'bless'], ['howl', 'cast'], 'summon'],
  [/shrapnel|bramble|clod|ember|rime|bolt\b|\borb\b/i, ['bolt'], ['cast', 'spit'], 'fly', { what: 'orb' }],
  // how blades and blows are named
  [/flurry|combo|double|twin|dual|rapid|barrage of/i, ['flurry', 'spin', 'sweep', 'bonk', 'jab'], ['maul'], 'strike'],
  [/thrust|pierc|stab|lunge|impale|skewer/i, ['thrust', 'stab', 'jab'], ['bite'], 'strike'],
  [/cleave|whirl|spin|arc\b|reap/i, ['whirl', 'sweep', 'spin', 'kick'], ['tailsweep', 'claw'], 'strike', { wide: 1 }],
  [/sunder|power|heavy|mighty|great|hammer|overhead|chop|execut/i, ['smash', 'chop', 'spin', 'bonk', 'uppercut'], ['slam', 'maul'], 'strike', { heavy: 1 }],
  [/kick/i, ['kick'], ['claw'], 'strike'],
  [/rising|upward|launch|uppercut/i, ['rising', 'uppercut'], ['claw'], 'strike'],
  [/punch|fist|unarmed/i, ['punch'], ['claw'], 'strike'],
  [/trick|sand|throw/i, ['throw'], ['spit'], 'fly', { what: 'knife' }],
];
const RANGED = { bow: ['loose', 'arrow'], gun: ['shoot', 'bullet'], aim: ['fire', 'bullet'] };
/** the moves that need a certain grip; everything else anybody can do */
const FITS = Object.fromEntries(Object.entries({ slash: 'one dual', chop: 'one dual', thrust: 'one dual', rising: 'one dual', whirl: 'one dual', flurry: 'dual one fist none', sweep: 'great', smash: 'great fist none', spin: 'spear staff', stab: 'spear staff', bonk: 'staff gun aim one book cast' }).map(([move, held]) => [move, held.split(' ')]));
export const suits = (move, held) => !FITS[move] || FITS[move].includes(held);
const DEFAULT = { none: 'punch', fist: 'punch', carry: 'punch', one: 'slash', dual: 'flurry', great: 'sweep', spear: 'stab', staff: 'bonk', gun: 'bonk', aim: 'bonk', bow: 'kick', cast: 'bolt', book: 'bolt' };
/** the attacks a creature makes when nobody says which (its kind, see creatures.js), nearest first */
export const HABITS = { wolf: ['bite', 'bite', 'pounce'], bear: ['claw', 'maul', 'bite'], boar: ['gore', 'bite'], rat: ['bite', 'snap'], dragon: ['bite', 'claw', 'tailsweep'], spider: ['bite', 'claw'], snake: ['bite'], slime: ['slam', 'bite'], eagle: ['claw', 'bite'] };
const likes = (moves, kinds) => { for (const k of kinds.split(' ')) HABITS[k] = moves; };
likes(['claw', 'bite', 'pounce', 'maul'], 'cat lion tiger panther leopard sabertooth guardlion sphinx griffon hippogriff manticore chimera'); likes(['bite', 'pounce', 'snap'], 'fox ninetails weasel badger hare squirrel'); likes(['slam', 'bite', 'gore'], 'horse nightmare pegasus camel hippo'); likes(['gore', 'gore', 'slam'], 'unicorn deer elk goat ram bull gorgon rhino triceratops elephant mammoth'); likes(['claw', 'maul', 'bite'], 'owlbear ape bulette'); likes(['bite', 'tailsweep'], 'croc lizard basilisk tortoise rex behir drake'); likes(['bite', 'claw', 'tailsweep', 'slam'], 'tarrasque hydra'); likes(['bite', 'pounce'], 'frog larva shark hammerhead whale fish seahorse plesiosaur aboleth bat darkmantle');
likes(['bite', 'bite', 'claw'], 'owl crane goose axebeak cockatrice hornbird raven phoenix wyvern'); likes(['claw', 'bite'], 'crab scorpion xorn ankheg crawler remorhaz'); likes(['bite', 'pounce'], 'wasp lancer moth tick beetle roach rust'); likes(['slam', 'bite'], 'octopus otyugh roper tentacle mouther bush tree vine mushroom bloom leech flamebody spirit mote ghost cloak blade idol dummy cube bot bats bugs wasps fishes ravens bots shards rats spiders snakes beetles'); likes(['slam', 'claw', 'maul'], 'golem claygolem irongolem scraphulk firehulk icehulk woodhulk toadfiend dogfiend boarfiend'); likes(['slam', 'bite'], 'bonehorse'); likes(['claw', 'sting', 'bite'], 'scorpion'); likes(['sting', 'bite'], 'wasp'); likes(['bite', 'sting', 'claw'], 'manticore'); likes(['bite', 'tailsweep', 'claw'], 'wyvern'); HABITS.mimic = ['bite', 'pounce'];
/** what shoots or throws light instead of coming close: [move, effect, more] */
const FIRES = { turret: ['spit', 'fly', { what: 'bullet', shots: 3 }], drone: ['spit', 'fly', { what: 'bullet', shots: 2 }], bot: ['spit', 'zap', { el: 'lightning' }], lattice: ['cast', 'zap', { el: 'lightning' }], wisp: ['cast', 'zap', { el: 'lightning' }], eyeball: ['cast', 'zap', { beam: 1, el: 'radiant' }], crystal: ['cast', 'zap', { beam: 1 }], mask: ['cast', 'pillar', { el: 'radiant' }] };

/** b: { name, element, far (squares between them), good (it helps), self, spell }, who: { beast, held, has(move), kind, n (how many attacks it made) }
 *  → { move, fx, el, ...more } */
export function lookOf(b, who) {
  const name = b.name ?? '', el = elementOf(b.element, name) ?? who.el ?? null, row = name ? TABLE.find(([re]) => re.test(name)) : null, far = (b.far ?? 1) > 1.7, can = (list) => list?.find((m) => who.has(m));
  if (row) { const [, person, beast, fx, more = {}] = row; let move = can(who.beast ? beast : person) ?? (who.beast ? undefined : DEFAULT[who.held]), how = { ...more, el: el ?? more.el ?? null, fx };
    if (!who.beast && RANGED[who.held] && fx === 'fly' && !['orb', 'boulder', 'missile'].includes(more.what)) { const [m, what] = RANGED[who.held]; if (move !== 'burst' && move !== 'throw') move = m; how.what = move === 'throw' ? more.what : what; }
    if (!who.beast && who.held === 'staff') move = { bolt: 'staffbolt', nova: 'staffnova' }[move] ?? move;
    if (fx === 'strike' && far && !more.leap) { how = { ...how, fx: 'fly', what: how.el && how.el !== 'physical' ? 'orb' : RANGED[who.held]?.[1] ?? 'knife' }; if (!who.beast) move = how.el && how.el !== 'physical' ? (who.held === 'staff' ? 'staffbolt' : 'bolt') : RANGED[who.held]?.[0] ?? 'throw'; else move = can(['spit', 'cast']) ?? move; }
    if (b.good && !['bless', 'self'].includes(fx)) how.fx = b.self ? 'self' : 'bless'; return { move: move ?? can(who.beast ? ['bite'] : ['punch']), ...how }; }
  if (b.good) return { move: can(who.beast ? ['howl', 'roar'] : ['bless']), fx: b.self ? 'self' : 'bless', el: el ?? 'heal' };
  if (b.status) return { move: can(who.beast ? ['cast', 'roar'] : [who.held === 'staff' ? 'staffbolt' : 'point']), fx: 'mark', el: el ?? 'psychic' };
  // a named skill or spell nobody here knows: its element says the rest
  if ((name && b.spell) || (el && el !== 'physical' && name)) return { move: can(who.beast ? [far ? 'spit' : 'cast', 'cast'] : [who.held === 'staff' ? 'staffbolt' : 'bolt']), fx: el === 'lightning' ? 'zap' : 'fly', what: 'orb', el: el ?? 'force' };
  // a plain attack: with what they hold
  if (who.beast && FIRES[who.kind]) { const [move, fx, more] = FIRES[who.kind]; return { move: can([move, 'spit', 'cast', 'bite']), fx, ...more, el: elementOf(b.element, name) ?? more.el ?? el }; }
  if (who.beast) { const list = HABITS[who.kind] ?? ['bite']; return far ? { move: can(['spit', 'pounce', 'bite']), fx: who.has('spit') && who.kind !== 'eagle' && who.kind !== 'wolf' ? 'fly' : 'strike', leap: 1, what: 'spit', el } : { move: can([list[who.n % list.length], ...list]), fx: 'strike', el, claws: 1 }; }
  if (RANGED[who.held] && (far || who.held !== 'bow')) return { move: RANGED[who.held][0], fx: 'fly', what: RANGED[who.held][1], el };
  if (far) return who.held === 'staff' || who.held === 'book' || who.held === 'cast' ? { move: who.held === 'staff' ? 'staffbolt' : 'bolt', fx: 'fly', what: 'orb', el: el ?? 'force' } : who.held === 'spear' ? { move: 'throw', fx: 'fly', what: 'arrow', el } : { move: 'throw', fx: 'fly', what: 'knife', el };
  const L = who.attacks ?? []; return { move: can([L[who.n % (L.length || 1)], DEFAULT[who.held], 'punch']), fx: 'strike', el };
}

const HOLDING = [['stunned', /stun|paraly|daze|unconscious|petrif|shock|stagger|sleep|incapac/i], ['afraid', /fear|fright|afraid|terror|panic/i], ['held', /restrain|grappl|web|bound|root|snare|entangl|slow|held/i], ['sick', /poison|sick|nause|venom|wither|blight|disease|exhaust/i]];
/** how somebody with these conditions stands, or null */
export const bearing = (names) => { for (const [move, re] of HOLDING) if (names.some((n) => re.test(n))) return move; return null; };
const MARKS = [[/poison|venom|toxic/i, 'bubble', '#90c050'], [/burn|fire/i, 'flame', '#ff8a30'], [/bleed|wound/i, 'drop', '#b02030'], [/doom|death|curse|hex|bane|wither/i, 'skull', '#b890e0'], [/stun|daze|confus/i, 'spark', '#ffe060'], [/sleep|charm|bewitch|song/i, 'note', '#f0a0e0'], [/fear|fright/i, 'skull', '#c0a0e0'], [/slow|web|restrain|grappl/i, 'web', '#f0f0ea'], [/freez|chill|frost/i, 'shard', '#a0e0ff'], [/regen|bless|heal|shield|haste|inspir|guard|defen/i, 'plus', '#90f0a8']];
/** the little marks that rise when a condition takes hold */
export const markOf = (name) => { const m = MARKS.find(([re]) => re.test(name)); return m ? [m[1], m[2]] : ['spark', '#d0c0ff']; };
