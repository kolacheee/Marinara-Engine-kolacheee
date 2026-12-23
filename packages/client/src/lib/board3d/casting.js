// @ts-nocheck
// Who stands on the 3D board: which 3D body a fighter of the bestiary, of a party or of a setting gets.
import { Solo, TAILOR } from '../hd2d/folk3d/folk.js';
import { creature, CREATURES } from '../hd2d/folk3d/creatures.js';
import { foe, FOES } from '../hd2d/folk3d/foes.js';
import { makeKin, PEOPLES } from '../hd2d/folk3d/peoples.js';
import { standIn } from '../hd2d/folk3d/stand-in.js';

/** A creature of the bestiary -> its body. `kind:people` dresses one of the foes (foes.js) as one of the peoples
 *  (peoples.js); `=body` is a creature (creatures.js). After it: slot=colour, tall=, wide=. */
const CAST = {};
const cast = (text) => { for (const line of text.trim().split('\n')) { const [ids, body, ...more] = line.trim().split(/\s+/), col = {}, opt = {}; for (const m of more) { const [k, v] = m.split('='); if (/^#/.test(v)) col[k] = v; else opt[k] = /^[\d.]+$/.test(v) ? +v : v; } const [kind, race] = body.replace('=', '').split(':'); for (const id of ids.split(',')) CAST[id] = { beast: body[0] === '=', kind, race, col, ...opt }; } };
// people as they are
cast(`
acolyte acolyte
archmage mage top=#4a2f6e
assassin,shadow-of-the-pass assassin
bandit,poacher,footpad,highwayman bandit
bandit-captain banditcaptain
berserker berserker
commoner commoner
cult-fanatic,rot-preacher,choir-hierarch cultfanatic
cultist,cult-initiate,hooded-acolyte,coven-initiate cultist
druid,hedgewarden druid
gladiator gladiator
guard,town-watch,gate-captain guard
knight,barrow-kings-champion knight
mage,tower-magister,hedge-mage mage
storm-adept mage glow=#ffe070 top=#38405c
noble noble
priest,camp-healer,mercy-abbess,war-priest priest
scout,crows-eye-archer,longbowman,hunter-initiate scout
spy,pickpocket spy
thug,bruiser,moonsick-woodsman thug
tribal-warrior tribalwarrior
veteran,shieldsworn,red-debt-mercenary,hired-blade,oathbroken-squire veteran
warband-chief,field-marshal-of-the-march knight
banner-bearer,war-drummer bannerman
crossbow-bandit crossbowbandit
wandering-swordsman,dojo-rival swordmaster
talisman-adept,herbalist-disciple,outer-disciple swordmaster
enforcer,made-man enforcer
beat-cop,dry-agent beatcop
gunsel,stick-up-man,bagman gunman
drum-gun-man gangster
mob-lieutenant mobboss
back-alley-doc,tip-off-kid,brawler hood
corp-security,tower-guard-captain corpsec
riot-trooper riotcop
gang-shooter,security-guard robber
optic-wired-gunner,rooftop-ghost gunner
script-kid,wire-burner,daemon-weaver netblade
patrol-trooper,line-marine,blaster-trooper,rail-gunner,ghost-sniper trooper
bulwark-sergeant heavytrooper
hold-guard pirate
scavenger,roadknife raider
junk-shooter,spark-tinker scrapgunner
first-aider punk
`);
// other peoples
cast(`
azer soldier:dwarf skin=#c8582c hair=#ff9a30 metal=#a86a3a
bugbear thug:orc skin=#a87a48 fur=#6a4a30 tall=1.18 wide=1.3
centaur scout:centaur
drow assassin:elf skin=#4c4662 hair=#e8e4f0
duergar soldier:dwarf skin=#8a8890 hair=#d8d4d4
deep-gnome-svirfneblin scout:gnome skin=#84807e
dryad druid:dryad
goblin bandit:goblin
hobgoblin soldier:orc skin=#b0583c metal=#5a5660
orc berserker:orc
half-red-dragon-veteran veteran:dragonborn skin=#a83c30
kobold bandit:kobold
lizardfolk tribalwarrior:lizardfolk
gnoll tribalwarrior:beastfolk fur=#a08458
sahuagin tribalwarrior:sharkfolk skin=#4c7a68
merfolk tribalwarrior:merfolk
satyr scout:satyr
sprite scout:fairy tall=.72
minotaur,ridge-hulk berserker:minotaur
ogre,hill-lout thug:giantkin skin=#b89868 wide=1.35
hill-giant,boulder-thrower thug:giantkin skin=#c09a74 wide=1.4
stone-giant,mountain-yaksha berserker:giantkin skin=#9a9aa0 hair=#5a5a60
frost-giant berserker:giantkin skin=#9ab8d8 hair=#e8f0f8 metal=#8aa0b8
fire-giant knight:giantkin skin=#4a3a3c hair=#ff7a28 metal=#4c4448 accent=#a83420
cloud-giant noble:giantkin skin=#b8c8dc hair=#f0f0f4
storm-giant knight:giantkin skin=#7a8ab0 hair=#e8ecf4 metal=#b8a060
troll thug:troll
oni executioner:oni
deva,planetar,solar knight:celestial metal=#d8c078
erinyes knight:demon metal=#7a3434
barbed-devil,horned-devil,pit-fiend,brimstone-fiend,bargain-fiend berserker:demon
succubusincubus noble:demon
vampire,count-of-the-long-night noble:vampire
vampire-spawn,blood-courtier spy:vampire
pale-thrall commoner:vampire
zombie,hearthless-sire commoner:undead
ghoul,ghast,ditch-ghoul,crypt-gorger waster:undead
wight veteran:revenant
lich cultfanatic:revenant glow=#70f0c0
skeleton,barrow-bones soldier:revenant skin=#e8e0cc
grave-legionary,grave-sentinel,ossuary-knight veteran:revenant skin=#e8e0cc
mummy-lord,mummy acolyte:undead skin=#c8b890
werewolf,full-moon-brute berserker:wolfkin
wererat bandit:mousefolk
weretiger berserker:catfolk skin=#d88a3c
wereboar,werebear berserker:beastfolk
harpy scout:birdfolk
salamander tribalwarrior:naga skin=#c84c24
yuan-ti spy:naga
medusa priest:naga
guardian-naga,spirit-naga priest:naga
service-frame corpsec:robot
war-frame heavytrooper:robot
flesh-golem thug:mutant wide=1.4
animated-armor,runeforged-colossus,bronze-warder veteran:construct
doppelganger spy:grey
night-hag,green-hag,sea-hag cultist:fae skin=#7c9a68
rakshasa noble:catfolk
grimlock waster:mutant
`);
// beasts with a body of their own so far
cast(`
wolf,pack-sire-of-the-long-night =wolf
dire-wolf =wolf skin=#5c5860 fur=#3e3c46
winter-wolf =wolf skin=#dce6ee fur=#b8c8d8 inner=#ffffff
worg =wolf skin=#5e4a3e fur=#3c302c
hell-hound,scorchfang =wolf skin=#4a2a28 fur=#e8602a inner=#8a3a28
death-dog,mastiff,jackal,ditch-cur,moor-hound,leashless-hunter,moonsick-stray =wolf skin=#8a6a48 fur=#5e4632
ashmane-hound,ashback =wolf skin=#7c7876 fur=#b8b0aa
hyena,giant-hyena =wolf skin=#a88c5c fur=#5c4630
blink-dog =wolf skin=#c89a58 fur=#e0c080
black-bear =bear skin=#3a3238 fur=#2c262c inner=#8a6a50
brown-bear,barrow-bear,cragback,stonepelt-elder =bear
polar-bear =bear skin=#e8e6e0 fur=#d0d0d0 inner=#fff8ec
owlbear =bear skin=#8a6c4c fur=#6a4e38
boar,thornhide-boar,ironbristle,bristleback,oldtusk-the-unfelled =boar
giant-boar =boar skin=#5a4238 fur=#2c2226
scrap-boar =boar skin=#7c6a5c fur=#8a4a2c
rat,giant-rat,giant-rat-diseased,burrow-rat,tunnel-gnawer,ossuary-gnawer =rat
spider,giant-spider,giant-wolf-spider =spider
phase-spider =spider skin=#5c6a98 accent=#a8d8ff glow=#80e0ff
poisonous-snake,giant-poisonous-snake,fen-adder =snake
constrictor-snake,giant-constrictor-snake,mire-python,old-coil-of-the-marsh =snake skin=#7a6440 inner=#d8c090
eagle,giant-eagle,blood-hawk,hawk,crag-kite,red-kite,stormwing,thundercrest =eagle
vulture,giant-vulture,ash-vulture =eagle skin=#4a4044 fur=#362e34 inner=#d88a80
raven =eagle skin=#2c2a36 fur=#22202c inner=#3c3a48 horn=#4a4650
roc =eagle skin=#a07848 fur=#7a5230
green-slime,mire-gel =slime
bile-gel,ochre-jelly =slime skin=#d0b040 inner=#f0e090 dark=#5a4418
quicksilver-gel,quicksilver-bead,quicksilver-pool,quicksilver-puddle,gray-ooze =slime skin=#9aa4b0 inner=#e0e8f0 dark=#3a4250
gilt-gloop,crown-gold-ooze,gilded-ooze =slime skin=#e0b040 inner=#fff0a8 dark=#6a4a18
quickglass-gel,gelatinous-cube =slime skin=#90d8e0 inner=#d8fbff dark=#2a5a68
black-pudding,nanite-sludge =slime skin=#3a3444 inner=#6a5c80 dark=#100c18
hatchling-drake,crag-drake,sky-tyrant-drake =dragon skin=#8a7050 fur=#c8a870
crater-wyrm,flood-jiao =dragon skin=#4a7a8a fur=#8ad0c8
`);
for (const [c, col] of Object.entries({ red: {}, black: { skin: '#3a3842', fur: '#6a5c78', inner: '#8a8494' }, blue: { skin: '#3a5a9c', fur: '#80a8e0', inner: '#d8d0b0' }, green: { skin: '#3e7a48', fur: '#8ab84c', inner: '#d8dc9c' }, white: { skin: '#dfe6ec', fur: '#a8c4d8', inner: '#ffffff' }, brass: { skin: '#b08a40', fur: '#d8a850', inner: '#f0dca0' }, bronze: { skin: '#8a5e30', fur: '#4c8a70', inner: '#e0b878' }, copper: { skin: '#b0603a', fur: '#5aa088', inner: '#e8b088' }, gold: { skin: '#d8a838', fur: '#f0d070', inner: '#fff0b8' }, silver: { skin: '#a8b2c0', fur: '#d8e0ea', inner: '#f0f4f8' } }))
  for (const id of [`${c}-dragon-wyrmling`, `young-${c}-dragon`, `adult-${c}-dragon`, `ancient-${c}-dragon`]) CAST[id] = { beast: true, kind: 'dragon', col };

/** The people of each setting, by what they are called; the first is anybody. */
const FOLK = {
  high_fantasy: [['bandit', /./], ['banditcaptain', /captain|chief|leader|boss/i], ['knight', /knight|paladin|champion/i], ['guard', /guard|watch|sentry|sentinel|warden/i], ['soldier', /soldier|warrior|fighter|sellsword|mercenar|swordsman|duel/i], ['scout', /archer|scout|hunter|ranger|bow/i], ['mage', /mage|wizard|sorcer|witch|warlock/i], ['priest', /priest|cleric|healer|monk/i], ['cultist', /cult|acolyte|zealot/i], ['assassin', /assassin|rogue|cutthroat|thief|ninja|killer/i], ['berserker', /berserk|barbarian|raider|marauder/i], ['thug', /thug|brute|bruiser|ruffian|goon/i], ['executioner', /execution|jailer|headsman/i], ['noble', /noble|lord|lady|duke|baron|prince/i], ['commoner', /farmer|commoner|villager|peasant|merchant/i]],
  the_1920s: [['hood', /./], ['gangster', /gangster|tommy|drum|soldier|heavy|lieutenant/i], ['gunman', /gunman|gunsel|shooter|hitman|detective|agent|killer|stick/i], ['mobboss', /boss|don\b|captain|kingpin|chief|ringleader/i], ['beatcop', /cop|police|officer|guard|warden|deputy|sheriff/i]],
  modern_day: [['punk', /./], ['robber', /robber|thief|burglar|crook|dealer/i], ['enforcer', /enforcer|bodyguard|agent|boss|hitman|suit/i], ['riotcop', /riot|police|cop|officer|guard|swat/i], ['gunner', /gun|soldier|mercenar|shooter|sniper|militia/i]],
  cyberpunk: [['ganger', /./], ['netblade', /ninja|blade|netrunner|hacker|assassin|samurai|runner/i], ['corpsec', /corp|security|guard|soldier|officer|agent|trooper/i], ['chromebrute', /brute|heavy|enforcer|boss|chrome|borg/i]],
  space_opera: [['pirate', /./], ['trooper', /trooper|soldier|marine|guard|security|officer|patrol/i], ['heavytrooper', /heavy|sergeant|captain|commander|elite/i], ['voidblade', /blade|assassin|cult|monk|knight|duel|acolyte/i]],
  post_apocalyptic: [['raider', /./], ['scrapgunner', /gun|shooter|sniper|rifle/i], ['waster', /cannibal|scav|wast|mutant|ghoul|cult/i], ['warlord', /warlord|boss|chief|leader|captain/i]],
  wuxia_xianxia: [['brigand', /./], ['blackninja', /ninja|assassin|shadow|killer|spy/i], ['imperial', /guard|soldier|imperial|officer|captain|constable/i], ['swordmaster', /master|sword|disciple|adept|elder|duel/i]],
};
const dice = (s) => { let x = (Math.abs(s) * 48271 + 11) % 2147483647 || 7; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 99991; return h; };

/** What a fighter is drawn as. who: { png (a party member's sheet), creature (bestiary id), name, kit, id }. Null when
 *  there is no 3D body for it yet, and its picture stays. */
export function rolesFor(who) {
  if (who.png) return /party-sprites\/(\w+)\/([0-3])\.png$/.test(who.png) ? { party: who.png } : null;
  const seed = 1 + (hash(who.id ?? who.name) % 900), kit = FOLK[who.kit] ? who.kit : 'high_fantasy';
  if (who.creature && !/^foe-/.test(who.creature)) { const c = CAST[who.creature]; return c ? { ...c, seed, size: who.size } : null; }
  if (!who.creature) return null;
  const said = FOLK[kit].slice(1).find(([, re]) => re.test(who.name ?? '')); if (said) return { kind: said[0], seed, col: {} };
  return { kind: FOLK[kit][seed % 3 ? 0 : seed % FOLK[kit].length][0], seed, col: {} };
}
/** The figure itself: { root, update(dt, speed), mover, who, dispose, beast } */
export function bodyOf(role, q) {
  if (role.party) { const I = standIn(role.party); return I && I.figure; }
  if (role.beast) return CREATURES[role.kind] ? new Solo(creature(role.kind, role.seed, role.col), { q }) : null;
  if (!FOES[role.kind]) return null; let p = foe(role.kind, role.seed);
  if (role.race && PEOPLES[role.race]) p = makeKin(p, role.race, dice(role.seed * 7 + 3), p);
  const { SLOT } = TAILOR; for (const k in role.col) if (SLOT[k] !== undefined) p.col[SLOT[k]] = role.col[k]; if (role.tall) p.tall = (p.tall ?? 1) * role.tall; if (role.wide) p.wide = role.wide; return new Solo(p, { q });
}
export const knownBodies = () => Object.keys(CAST);
