// @ts-nocheck
// Who stands on the 3D board: which 3D body a fighter of the bestiary, of a party or of a setting gets.
import { assetModel, assetNamed } from "../asset-packs.js";
import { ModelBody } from "./model-body.js";
import { Solo, TAILOR } from "../hd2d/folk3d/folk.js";
import { creature, CREATURES } from "../hd2d/folk3d/creatures.js";
import "../hd2d/folk3d/oddities.js";
import "../hd2d/folk3d/legends.js";
import { foe, FOES } from "../hd2d/folk3d/foes.js";
import { makeKin, PEOPLES } from "../hd2d/folk3d/peoples.js";
import { readRecipe } from "../hd2d/folk3d/recipe.js";
import { dressed } from "../hd2d/folk3d/companion.js";
import { isStock, standIn } from "../hd2d/folk3d/stand-in.js";
import { PLAIN_BEASTS, plainBeastOf } from "../plain-beasts";
import { NAMED } from "./named.js";

/** A creature of the bestiary -> its body. `kind:people` dresses one of the foes (foes.js) as one of the peoples
 *  (peoples.js); `=body` is a creature (creatures.js). After it: slot=colour, tall=, wide=, off=what it does without,
 *  bald=1. */
const CAST = {};
/** `@id` is the body of an entry made before, with what follows changed. */
function parsed(text) {
  const [body, ...more] = text.trim().split(/\s+/),
    from = body[0] === "@" ? CAST[body.slice(1)] : null,
    col = { ...from?.col },
    opt = {};
  for (const m of more) {
    const [k, v] = m.split("=");
    if (/^#/.test(v)) col[k] = v;
    else opt[k] = /^[\d.]+$/.test(v) ? +v : v;
  }
  if (from) return { ...from, col, ...opt };
  const [kind, race] = body.replace("=", "").split(":");
  return { beast: body[0] === "=", kind, race, col, ...opt };
}
const cast = (text) => {
  for (const line of text.trim().split("\n")) {
    const [, ids, body] = /^(\S+)\s+(.+)$/.exec(line.trim());
    for (const id of ids.split(",")) CAST[id] = parsed(body);
  }
};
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
gnoll tribalwarrior:beastfolk as=wolf skin=#a8895a fur=#6a5236
sahuagin tribalwarrior:sharkfolk skin=#4c7a68
merfolk tribalwarrior:merfolk
satyr scout:satyr
sprite scout:fairy tall=.72
minotaur,ridge-hulk berserker:minotaur
ogre,hill-lout ogrekin:giantkin skin=#9a9a5e hair=#2c241e fur=#5a4636 inner=#a08a68 add=kin:tusks
hill-giant,boulder-thrower hillbrute:giantkin skin=#b88a64 hair=#5a3a26
stone-giant,mountain-yaksha stonebrute:giantkin skin=#8e8e94 hair=#5a5a60 fur=#5c5a5c inner=#a8a49c shoe=#6e6e74
frost-giant berserker:giantkin skin=#8ab0d8 hair=#e8f0f8 metal=#8aa0b8 fur=#e4e8ec inner=#b8c4d0 wide=1.34 add=beard:long
fire-giant forgelord:giantkin skin=#4a3a3c hair=#ff7a28 metal=#4c4448 accent=#a83420
cloud-giant noble:giantkin skin=#b8c8dc hair=#f0f0f4
storm-giant stormlord:giantkin skin=#7a8ab0 hair=#e8ecf4 metal=#c8a858
troll trollkin:troll skin=#6e8a5c hair=#33402e fur=#4a4030 inner=#8a7a5c shoe=#566c48 leather=#54452f
oni executioner:oni skin=#4a6a9c hair=#26222c
deva,planetar,solar knight:celestial metal=#d8c078
erinyes knight:demon metal=#7a3434
barbed-devil,horned-devil,brimstone-fiend,bargain-fiend berserker:demon
balor fiend:demon skin=#6a1f1c fur=#2e1a1c horn=#2a2226 glow=#ff8a30 hair=#ff7a28 tip=#ffd060 add=extra:greatsword,kin:flames tall=1.16 wide=1.4 held=great el=fire inner=#8a2c1c
pit-fiend fiend:demon skin=#a8332a fur=#5a1c20 horn=#e0d0b0 inner=#7a3a2c add=extra:mace,kin:longtusks tall=1.16 wide=1.4 held=one
succubusincubus noble:demon
vampire,count-of-the-long-night noble:vampire
vampire-spawn,blood-courtier spy:vampire
pale-thrall commoner:vampire
zombie corpse:revenant
hearthless-sire commoner:revenant
ghoul,ghast,ditch-ghoul,crypt-gorger ghoul:revenant bald=1
walker,riot-gear-walker,armoured-dead corpse:revenant skin=#9aa08a
runner,screamer corpse:revenant skin=#a8a490
bloater thug:revenant skin=#8a9a6a wide=1.4
swollen-infected,hulking-infected,juggernaut-infected thug:revenant skin=#8a9272 wide=1.45 tall=1.15
spore-host,fungal-shambler corpse:revenant skin=#a89a6a
infected-hound,starved-pack-dog,feral-dog =dog skin=#7a6c5a fur=#4a4038
infected-bear,zoo-escaped-bear,ravaged-grizzly =bear
feral-pig,corpse-fed-boar,infected-boar,old-tusker =boar
carrion-crow,corpse-vulture,murder-of-crows =raven
wight veteran:revenant
lich cultfanatic:undead glow=#70f0c0
skeleton,barrow-bones soldier:undead skin=#e8e0cc
grave-legionary,grave-sentinel,ossuary-knight veteran:undead skin=#e8e0cc
mummy-lord,mummy acolyte:revenant skin=#c8b890
werewolf,full-moon-brute berserker:beastfolk as=wolf skin=#5e5650 fur=#46403c tall=1.16 off=greataxe,harness
wererat bandit:beastfolk as=mouse skin=#7a6a60
weretiger berserker:beastfolk as=tiger skin=#d88a3c fur=#d88a3c
wereboar berserker:beastfolk as=boar
werebear berserker:beastfolk as=bear off=greataxe,harness
harpy scout:birdfolk
salamander tribalwarrior:naga skin=#c84c24
yuan-ti spy:naga
medusa priest:naga
guardian-naga,spirit-naga priest:naga
service-frame corpsec:robot
war-frame heavytrooper:robot
animated-armor,runeforged-colossus,bronze-warder veteran:construct
doppelganger spy:grey
night-hag,green-hag,sea-hag cultist:fae skin=#7c9a68
rakshasa noble:beastfolk as=tiger
grimlock waster:mutant
deep-one,fish-folk tribalwarrior:sharkfolk skin=#5f7d68
serpent-priest,serpent-folk,snake-folk priest:naga
risen-dead corpse:revenant
faceless-flyer,night-gaunt scout:birdfolk skin=#26242c hair=#1a1820
tengu onmyoji skin=#b8382c hair=#f0ece4 top=#3a3a4a trim=#d8b050 fur=#26242c inner=#4a4650 add=kin:tengunose,kin:darkwings tall=1.08
walker-snow,wendigo berserker:giantkin skin=#c4d4e2 hair=#eef4f8
`);
// beasts with a body of their own so far
cast(`
wolf,pack-sire-of-the-long-night =wolf
dire-wolf =wolf skin=#5c5860 fur=#3e3c46
winter-wolf =wolf skin=#dce6ee fur=#b8c8d8 inner=#ffffff
worg =wolf skin=#5e4a3e fur=#3c302c
hell-hound,scorchfang =wolf skin=#4a2a28 fur=#e8602a inner=#8a3a28
death-dog =dog skin=#3a3230 fur=#1e1a1a inner=#6a5448
mastiff,ditch-cur,moor-hound,leashless-hunter,moonsick-stray =dog
jackal =fox skin=#c09a5c fur=#4a3e34 inner=#e8d8b4 dark=#7a5c38
ashmane-hound,ashback =wolf skin=#7c7876 fur=#b8b0aa
hyena,giant-hyena =hyena
blink-dog =wolf skin=#c89a58 fur=#e0c080
black-bear =bear skin=#3a3238 fur=#2c262c inner=#8a6a50
brown-bear,barrow-bear,cragback,stonepelt-elder =bear
polar-bear =bear skin=#e8e6e0 fur=#d0d0d0 inner=#fff8ec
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
raven =raven
roc =eagle skin=#a07848 fur=#7a5230
green-slime,mire-gel =slime
bile-gel,ochre-jelly =slime skin=#d0b040 inner=#f0e090 dark=#5a4418
quicksilver-gel,quicksilver-bead,quicksilver-pool,quicksilver-puddle,gray-ooze =slime skin=#9aa4b0 inner=#e0e8f0 dark=#3a4250
gilt-gloop,crown-gold-ooze,gilded-ooze =slime skin=#e0b040 inner=#fff0a8 dark=#6a4a18
shoggoth =slime skin=#26302a inner=#5c7a52 dark=#0c100e
quickglass-gel =slime skin=#90d8e0 inner=#d8fbff dark=#2a5a68
black-pudding,nanite-sludge =slime skin=#3a3444 inner=#6a5c80 dark=#100c18
hatchling-drake,crag-drake,sky-tyrant-drake =dragon skin=#8a7050 fur=#c8a870
crater-wyrm,flood-jiao =dragon skin=#4a7a8a fur=#8ad0c8
`);
// ...and the rest of them (menagerie.js, oddities.js). el= is what their blows are made of
cast(`
lion =lion
tiger =tiger
panther =panther
saber-toothed-tiger =sabertooth
cat =cat
black-eyed-stray =dog skin=#2a2628 fur=#161416 inner=#3e383c
ninefold-fox =ninetails el=fire
jade-guardian-lion =guardlion
riding-horse,draft-horse,warhorse =horse
mule,pony =horse skin=#9a7a5c fur=#5a4434 tall=.85
unicorn =unicorn el=radiant
pegasus =pegasus
nightmare =nightmare el=fire
deer,sterling-stag =deer
elk,giant-elk =elk
goat,giant-goat =goat
cloud-ram =ram fur=#f4f6fc skin=#6a7898 horn=#e0c070 el=lightning
bramble-ox =bull skin=#5a6a3c fur=#3e5a30 horn=#c8b890
gorgon =gorgon el=poison
camel =camel
rhinoceros =rhino
elephant =elephant
mammoth =mammoth
triceratops =triceratops
tyrannosaurus-rex =rex
tarrasque =tarrasque
crocodile,giant-crocodile =croc
lizard,giant-lizard =lizard
basilisk =basilisk el=earth
giant-frog,glow-hopper =frog
giant-toad =frog skin=#7a6a48 fur=#5a4a34
copper-cash-toad =frog skin=#b8783c fur=#8a5428 inner=#f0d088
qi-pearl-hopper =frog skin=#4a9a90 fur=#2e7068 inner=#e8f4ec el=water
dragon-turtle =tortoise skin=#4a7a68 fur=#5a4a3c horn=#e0d0a0 el=fire
giant-ape =ape
ape =ape skin=#5a4a44 fur=#7a6a5c
baboon =ape skin=#8a7458 fur=#a08a6c inner=#c87a70
badger,giant-badger =badger
weasel,giant-weasel =weasel
sterling-hare =hare skin=#b8bcc8 inner=#f0f2f8
sterling-squirrel =squirrel skin=#a8acb8 inner=#f0f2f8
mound-glutton =hippo skin=#8a7458 inner=#c8a888
griffon =griffon
hippogriff =hippogriff
androsphinx =sphinx el=radiant
gynosphinx =sphinx fur=#3a5a90 skin=#d8b070 el=radiant
manticore =manticore
chimera =chimera el=fire
owlbear =owlbear
thorn-beast =boar skin=#5a6a40 fur=#3a5a2c inner=#9aa070 horn=#d8c890
bulette =bulette
behir =behir el=lightning
hydra =hydra
pseudodragon =drake
flying-snake =drake skin=#5a8a5c fur=#a8c070 inner=#e0e0a8
couatl =phoenix skin=#3a9a88 fur=#4ab0c8 inner=#e8c050 accent=#d85a40 el=radiant
jade-phoenix =phoenix skin=#3a9a78 fur=#70c8a0 inner=#d8f0c8 accent=#e0b848 el=fire
owl,giant-owl =owl
bladefeather-crane =crane
territorial-swan =goose skin=#f0f0ee fur=#dcdee4 inner=#ffffff
angry-goose =goose
axe-beak =axebeak
cockatrice =cockatrice el=earth
wyvern =wyvern el=poison
bat,giant-bat =bat
darkmantle =darkmantle
vrock =hornbird skin=#6a5a6c fur=#4a3c50 horn=#c8a060
reef-shark,giant-shark =shark
hunter-shark =hammerhead
killer-whale =whale
plesiosaurus =plesiosaur
quipper =fish
giant-sea-horse =seahorse
aboleth =aboleth el=psychic
paddy-leech =leech
crab,giant-crab =crab
fungus-outer =crab skin=#c88a90 fur=#9a5c6c inner=#e8c0c0
chuul =crab skin=#6a5a7a fur=#4c4058 inner=#a898b0
giant-scorpion,scorpion =scorpion
giant-fire-beetle =beetle el=fire
hull-mite,ore-tick =tick skin=#6a7480 fur=#3c444e glow=#ffb040
mire-tick =tick
glass-roach =roach skin=#8ab0b8 fur=#b0d0d4 inner=#e0f4f8
giant-wasp,queen-guard-wasp =wasp
bloodwasp,stirge =wasp skin=#a83c38 fur=#5a2428
hornet-kite =wasp skin=#d89a30 fur=#4a5464 dark=#2a3038 inner=#c8e0f0
hive-lancer =lancer
cinder-moth =moth skin=#a86a48 fur=#5a3a34 glow=#ff8a38 el=fire
lore-moth =moth skin=#b0a8d0 fur=#6a608a glow=#80e0ff el=psychic
xorn =xorn
ankheg =ankheg el=acid
rust-monster =rust
giant-centipede =centipede
carrion-crawler,brood-apex =crawler
tunnel-lurker,tunnel-brood =ankheg skin=#6a5a70 fur=#4a3e54
remorhaz =remorhaz el=fire
purple-worm,dune-swallower =leech skin=#7a4a8a fur=#a06aa8 el=earth
grick =leech skin=#6a7060 fur=#8a8c70
vent-larva =larva
giant-fly =fly
animated-chain =chain
animated-tree =tree
phantom-steed =horse skin=#b8c8dc fur=#8aa0c0 inner=#e0ecf8 dark=#4a5a78
feather-token-bird =eagle skin=#f0ece4 fur=#c8c0b4 inner=#ffffff
donkey =donkey
fox =fox
leopard =leopard
frog =frog
mist =ghost skin=#c8ccd4 fur=#9aa0ac glow=#d83038 el=necrotic
octopus,giant-octopus =octopus
kraken =octopus skin=#4a5a7c fur=#34405c inner=#a8b0c8 el=lightning
otyugh =otyugh
roper =roper
ritual-tentacle =tentacle el=necrotic
gibbering-mouther =mouther el=psychic
violet-fungus,spore-shambler =mushroom el=poison
toxic-bloom,snap-pod =bloom el=poison
reclaimer-bloom =bloom skin=#e0a040 accent=#f0d890 fur=#5a7a4c
awakened-shrub,brambleling =bush
shambling-mound =bush skin=#5a6a3c fur=#46542e dark=#2a2a1c horn=#4a5a30
gallows-vine =vine
awakened-tree,treant,old-thornwood =tree
elderbough-colossus =woodhulk
fire-elemental,bonfire-heart =flamebody el=fire
water-elemental,wishing-well-sprite =flamebody skin=#4a90c8 fur=#2c68a8 glow=#a0e0ff dark=#1a2c4a el=water
air-elemental,rooftop-gale =flamebody skin=#7f98b4 fur=#5a7a9c glow=#aac4da dark=#3a4a60 el=wind
invisible-stalker =flamebody skin=#66768c fur=#4a586e glow=#8c9cb2 dark=#2e384a el=wind
ember-mote =mote el=fire
rime-mote,window-frost =mote skin=#a0d8f0 fur=#70b0e0 glow=#e8faff dark=#2c4a68 el=ice
spark-mote,live-wire =mote skin=#ffe060 fur=#a888ff glow=#fff8c0 dark=#4a3c18 el=lightning
sapling-mote,ginseng-sprite =mote skin=#7ab850 fur=#4a8a3c glow=#d8f0a0 dark=#26401c el=nature
pebble-mote =mote skin=#8a7a6c fur=#6a5c50 glow=#c8b8a4 dark=#30261e el=earth
dew-mote =mote skin=#5aa8d8 fur=#3a80c0 glow=#c8f0ff dark=#1c3450 el=water
filing-mote =mote skin=#8a94a4 fur=#5c6676 glow=#d0d8e4 dark=#262c36 el=physical
breeze-mote =mote skin=#d8e8ec fur=#a8c8d4 glow=#ffffff dark=#405460 el=wind
blaze-spirit =spirit el=fire
hoarfrost-spirit =spirit skin=#90c8e8 fur=#6098c8 glow=#b0e0f8 dark=#1c3450 el=ice
thunder-spirit =spirit skin=#8a7ad0 fur=#5c4cb0 glow=#ffe870 dark=#241c4a el=lightning
briarheart-spirit,child-woods,dark-young =spirit skin=#5a8a40 fur=#3c6630 glow=#d8e870 dark=#1e3018 el=nature
bedrock-spirit,faultline-core =spirit skin=#8a7868 fur=#645648 glow=#e8b060 dark=#2a221c el=earth
undertow-spirit =spirit skin=#3a80b8 fur=#285c90 glow=#a0e8ff dark=#12283c el=water
swordsong-spirit =spirit skin=#76839a fur=#505c72 glow=#b2bccc dark=#2a3038 el=physical
galeborn-spirit =spirit skin=#84aab8 fur=#548094 glow=#b4d4de dark=#38505c el=wind
will-o-wisp,marsh-light,remembering-light =wisp el=lightning
ghost,specter,wraith,weeping-shade,veiled-haunt =ghost el=necrotic
bell-tolled-wraith =ghost skin=#5a5870 fur=#46445c inner=#a8a4c0 glow=#c0a0ff el=necrotic
static-ghost =ghost skin=#8ac8d0 fur=#5a98a8 glow=#ffffff el=lightning
cold-spot =ghost skin=#d0e8f4 fur=#a0c4dc glow=#60b0ff el=ice
derelict-choir =ghost skin=#7a8a78 fur=#586a58 glow=#d0ffb0 el=psychic
shadow =ghost skin=#2c2834 fur=#201c28 inner=#4a4458 glow=#a080ff el=necrotic
cloaker =cloak
rug-of-smothering =cloak skin=#a83c44 inner=#c8843c
flying-sword =blade
prism-seraph =mask el=radiant
halo-overseer =eyeball el=radiant
gnatcam,picket-mote,cutter-drone,vane-glider =drone
hull-popgun,rail-picket,lance-battery,tollgate-turret =turret
lattice-node =lattice el=lightning
lobby-bulkbot =bot
mimic =mimic
sparring-dummy =dummy
clay-golem,clay-warder =claygolem
stone-golem,rubble-giant,peak-colossus =golem
iron-golem,shield-guardian,anvil-colossus =irongolem
flesh-golem =claygolem skin=#8a9a80 fur=#6a7a68 glow=#e0f0a0
scrap-golem,scrap-hulk =scraphulk
chromejaw =steeldog
earth-elemental,mountains-heart =golem skin=#7a6650 fur=#5e4c3a glow=#ffb050 el=earth
pyre-colossus =firehulk el=fire
glacier-colossus =icehulk el=ice
tempest-colossus =firehulk skin=#3a3468 fur=#7a68d0 glow=#ffe870 el=lightning
tidewrack-colossus =firehulk skin=#1c4468 fur=#3a88c0 glow=#a0e8ff el=water
skyrend-colossus =firehulk skin=#6e8aa0 fur=#8eaec4 glow=#c4dce8 el=wind
hezrou,dretch =toadfiend
glabrezu =dogfiend
nalfeshnee =boarfiend
lemure =mouther skin=#b87868 el=necrotic
warhorse-skeleton =bonehorse
bronze-idol =idol el=radiant
gelatinous-cube =cube el=acid
swarm-of-bats =bats
swarm-of-beetles =beetles
swarm-of-centipedes =beetles skin=#8a4a38
swarm-of-insects =bugs
swarm-of-poisonous-snakes =snakes
swarm-of-quippers =fishes
swarm-of-rats =rats
swarm-of-ravens =ravens
swarm-of-spiders =spiders
swarm-of-wasps =wasps
glitch-swarm =shards el=lightning
bulkhead-swarm =bots
`);
// people of flesh, stone and iron
cast(`
bearded-devil tribalwarrior:demon skin=#8a4a3c hair=#4a6a3c
bone-devil scout:demon skin=#c8b898 hair=#e8dcc0
chain-devil executioner:demon skin=#8a7a7c metal=#6a7078
ice-devil tribalwarrior:demon skin=#90c0d8 hair=#e0f4ff el=ice
marilith tribalwarrior:naga skin=#8a4a6c hair=#2c2430
sulfur-duke noble:demon skin=#c8a83c hair=#4a3a20 el=fire
ash-imp,imp bandit:demon skin=#8a4440 tall=.62 el=fire
quasit bandit:demon skin=#5a7a4c tall=.62
homunculus bandit:demon skin=#b89080 tall=.6
magmin,magma-mephit bandit:elemental tall=.66 el=fire
dust-mephit bandit:demon skin=#b8a078 hair=#8a7450 tall=.66 el=earth
ice-mephit bandit:demon skin=#a8d8ec hair=#e8f8ff tall=.66 el=ice
steam-mephit bandit:demon skin=#c0ccd4 hair=#ffffff tall=.66 el=water
gargoyle berserker:demon skin=#8a8888 hair=#6a6868
djinni jinn skin=#7ab0d8 fur=#9ac0e0 inner=#e8f4ff add=kin:snakebody tall=1.2 el=wind
efreeti jinn:demon skin=#b83a24 hair=#2a1a1a fur=#e8702a inner=#ffd060 horn=#3a2a26 add=kin:snakebody tall=1.2 el=fire
ettin hillbrute:giantkin skin=#a8906c hair=#4a3a2c off=treeclub,pelt add=extra:axe,extra:harness held=one twin=1
ogre-zombie ogrekin:revenant skin=#8a9478 fur=#4a4038 inner=#8a7e68 wide=1.4 tall=1.25
minotaur-skeleton berserker:minotaur skin=#e8e0cc fur=#d0c4a8
drider assassin:drider fur=#38303e accent=#a83450 bare=1
ettercap assassin:insectoid skin=#5a4a68
lamia priest:naga skin=#d0a878
merrow tribalwarrior:sharkfolk skin=#5a8a78 wide=1.2
siege-walker heavytrooper:robot wide=1.3
`);
for (const [c, col] of Object.entries({
  red: {},
  black: { skin: "#3a3842", fur: "#6a5c78", inner: "#8a8494" },
  blue: { skin: "#3a5a9c", fur: "#80a8e0", inner: "#d8d0b0" },
  green: { skin: "#3e7a48", fur: "#8ab84c", inner: "#d8dc9c" },
  white: { skin: "#dfe6ec", fur: "#a8c4d8", inner: "#ffffff" },
  brass: { skin: "#b08a40", fur: "#d8a850", inner: "#f0dca0" },
  bronze: { skin: "#8a5e30", fur: "#4c8a70", inner: "#e0b878" },
  copper: { skin: "#b0603a", fur: "#5aa088", inner: "#e8b088" },
  gold: { skin: "#d8a838", fur: "#f0d070", inner: "#fff0b8" },
  silver: { skin: "#a8b2c0", fur: "#d8e0ea", inner: "#f0f4f8" },
}))
  for (const id of [`${c}-dragon-wyrmling`, `young-${c}-dragon`, `adult-${c}-dragon`, `ancient-${c}-dragon`])
    CAST[id] = {
      beast: true,
      kind: "dragon",
      col,
      el:
        {
          black: "acid",
          copper: "acid",
          blue: "lightning",
          bronze: "lightning",
          green: "poison",
          white: "ice",
          silver: "ice",
        }[c] ?? "fire",
    };

/** The people of each setting, by what they are called; the first is anybody. */
const FOLK = {
  high_fantasy: [
    ["bandit", /./],
    ["banditcaptain", /captain|chief|leader|boss/i],
    ["knight", /knight|paladin|champion/i],
    ["guard", /guard|watch|sentry|sentinel|warden/i],
    ["soldier", /soldier|warrior|fighter|sellsword|mercenar|swordsman|duel/i],
    ["scout", /archer|scout|hunter|ranger|bow/i],
    ["mage", /mage|wizard|sorcer|witch|warlock/i],
    ["priest", /priest|cleric|healer|monk/i],
    ["cultist", /cult|acolyte|zealot/i],
    ["assassin", /assassin|rogue|cutthroat|thief|ninja|killer/i],
    ["berserker", /berserk|barbarian|raider|marauder/i],
    ["thug", /thug|brute|bruiser|ruffian|goon/i],
    ["executioner", /execution|jailer|headsman/i],
    ["noble", /noble|lord|lady|duke|baron|prince/i],
    ["commoner", /farmer|commoner|villager|peasant|merchant/i],
  ],
  the_1920s: [
    ["hood", /./],
    // the Wild West shares the 1920s' figures (figureKit): its own foes by their names first
    ["cattlebaron", /cattle baron|rancher|range-war boss|outlaw chief/i],
    ["lawman", /deputy|marshal|sheriff|ranger|lawman|posse/i],
    ["rifleman", /sharpshooter|buffalo hunter|bushwhacker|rifleman|sniper/i],
    ["gunslinger", /gunslinger|hired gun|regulator|gunfighter|drifter|bounty/i],
    ["outlaw", /outlaw|rustler|bandit|road agent|night rider|desperado|card sharp|train robber|gang/i],
    ["gangster", /gangster|tommy|drum|soldier|heavy|lieutenant/i],
    ["gunman", /gunman|gunsel|shooter|hitman|detective|agent|killer|stick/i],
    ["mobboss", /boss|don\b|captain|kingpin|chief|ringleader/i],
    ["beatcop", /cop|police|officer|guard|warden|deputy|sheriff/i],
  ],
  modern_day: [
    ["punk", /./],
    ["robber", /robber|thief|burglar|crook|dealer/i],
    ["enforcer", /enforcer|bodyguard|agent|boss|hitman|suit/i],
    ["riotcop", /riot|police|cop|officer|guard|swat/i],
    ["gunner", /gun|soldier|mercenar|shooter|sniper|militia/i],
  ],
  cyberpunk: [
    ["ganger", /./],
    ["netblade", /ninja|blade|netrunner|hacker|assassin|samurai|runner/i],
    ["corpsec", /corp|security|guard|soldier|officer|agent|trooper/i],
    ["chromebrute", /brute|heavy|enforcer|boss|chrome|borg/i],
  ],
  space_opera: [
    ["pirate", /./],
    ["trooper", /trooper|soldier|marine|guard|security|officer|patrol/i],
    ["heavytrooper", /heavy|sergeant|captain|commander|elite/i],
    ["voidblade", /blade|assassin|cult|monk|knight|duel|acolyte/i],
  ],
  post_apocalyptic: [
    ["raider", /./],
    ["scrapgunner", /gun|shooter|sniper|rifle/i],
    ["waster", /cannibal|scav|wast|mutant|ghoul|cult/i],
    ["warlord", /warlord|boss|chief|leader|captain/i],
  ],
  wuxia_xianxia: [
    ["brigand", /./],
    ["blackninja", /ninja|assassin|shadow|killer|spy/i],
    ["imperial", /guard|soldier|imperial|officer|captain|constable/i],
    ["swordmaster", /master|sword|disciple|adept|elder|duel/i],
  ],
};
/** Names for people who live by robbing others: the setting's own first sort, armed, never a passer-by in good robes. */
const ROUGH =
  /raider|bandit|brigand|pirate|robber|outlaw|marauder|reaver|looter|smuggler|poacher|highway|thug|goon|ruffian|cutthroat|mugger|hooligan|gang|\btoughs?\b|\bbravos?\b|\bbull(?:y|ies)\b/i;
/** not somebody's calling unless their name says so */
const LAWFUL =
  "guard knight priest noble commoner executioner beatcop riotcop corpsec trooper heavytrooper imperial lawman".split(
    " ",
  );
// the Wild West's figures sit in the 1920s' list but are only ever drawn by name, never as a 1920s fight's unnamed rough
const NAMED_ONLY = new Set(["cattlebaron", "rifleman", "gunslinger", "outlaw"]);
const dice = (s) => {
  let x = (Math.abs(s) * 48271 + 11) % 2147483647 || 7;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
};
const hash = (s) => {
  let h = 7;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 99991;
  return h;
};

/** without the marks on its letters: "Ōmukade" is "omukade" */
const unmarked = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/æ/g, "ae")
    .replace(/ð/g, "d");
const words = (s) =>
  unmarked(s)
    .split(/[^a-z]+/)
    .filter(Boolean)
    .map((w) => (w.length > 3 ? w.replace(/ves$/, "f").replace(/(?<![su])s$/, "") : w));
let NAMES = null;
const named = new Map();
/** The bestiary entry someone's name speaks of ("Gnoll Brute" -> gnoll): the one that takes up most of the name. */
function byName(name) {
  if (!name) return null;
  if (named.has(name)) return named.get(name);
  NAMES ??= Object.keys(CAST)
    .map((id) => [id, words(id)])
    .sort((a, b) => b[1].length - a[1].length || b[0].length - a[0].length);
  const has = new Set(words(name)),
    hit = NAMES.find(([, w]) => w.every((x) => has.has(x)))?.[0] ?? null;
  named.set(name, hit);
  return hit;
}

/** A name as named.js is asked for it. */
const plain = (name) =>
  unmarked(name)
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
/** The rows of named.js: setting ("" is any) -> name -> body. */
const ROWS = new Map([["", new Map()]]);
{
  let list = ROWS.get("");
  for (const line of NAMED.trim().split("\n")) {
    const at = /^\[(\w+)\]$/.exec(line)?.[1];
    if (at) {
      ROWS.set(at, (list = new Map()));
      continue;
    }
    const [names, text] = line.split(" | "),
      body = parsed(text);
    for (const name of names.split(",")) list.set(plain(name), body);
  }
}
/** What named.js gives this very name ("Animated object, Huge" counts as "Animated object"). */
function rowOf(name, kit) {
  for (const text of [name, String(name ?? "").split(",")[0]]) {
    const key = plain(text),
      row = key && (ROWS.get(kit)?.get(key) ?? ROWS.get("").get(key));
    if (row) return row;
  }
  return null;
}
const SIZES = ["tiny", "small", "medium", "large", "huge", "gargantuan"];
/** Sizes as their figures have them: a name's own, unless the fight says it is bigger still. */
const bigger = (a, b) => (SIZES.indexOf(a) > SIZES.indexOf(b) ? a : b);
const BULK = {
  large:
    "ankheg bear bloom bull crawler crocodile deer elk griffon hippo horse hyena lion manticore rhino tiger tortoise wall claygolem irongolem golem woodhulk scraphulk firehulk icehulk fleshlump guardlion basilisk leech chain behir",
  huge: "bonegiant dragon hydra longdragon mammoth elephant octopus orca plesiosaur rex seamonk shark treant wyvern",
};
const BULK_OF = new Map(Object.entries(BULK).flatMap(([size, kinds]) => kinds.split(" ").map((kind) => [kind, size])));
const TITANIC =
    /\b(coloss(us|al)|titan(ic)?|behemoth|leviathan|kraken|j[oö]rmungandr|world.?(serpent|tree)|mountain.?(splitting|back)|kaiju|tarrasque|dragon king)\b/i,
  GREAT = /\b(giant|great|greater|ancient|elder|old|king|queen|matriarch|sovereign|alpha|dire)\b/i,
  YOUNG = /\b(young|hatchling|kit|chick|cub|whelps?|pups?|spawn|brood|kin|lesser|baby|wyrmling)\b/i;
/** How big a creature is where no rules say so: its kind's own bulk, and what its name adds to that. */
export function sizeOf(role, name = "") {
  const told = role.size ?? "medium";
  if (!role.beast) return told;
  const plain = unmarked(name),
    own = SIZES.indexOf(BULK_OF.get(role.kind) ?? "medium");
  if (YOUNG.test(plain)) return bigger(told, SIZES[Math.min(own, 3)]);
  return bigger(
    told,
    TITANIC.test(plain) ? SIZES[Math.max(own + 1, 4)] : GREAT.test(plain) && own > 2 ? SIZES[own + 1] : SIZES[own],
  );
}
/** What a bracket after the name says somebody has turned into: "Werewolf (wolf form)". */
const FORMS = {
  rat: "rat",
  raven: "raven",
  spider: "spider",
  bat: "bat",
  centipede: "giant-centipede",
  toad: "giant-toad",
  bear: "brown-bear",
  boar: "boar",
  tiger: "tiger",
  wolf: "wolf",
  mist: "mist",
};
const formOf = (name) => CAST[FORMS[/\(([a-z]+) form\)/i.exec(name ?? "")?.[1]?.toLowerCase()]] ?? null;

/** Bodies for tamed beasts whose names the bestiary doesn't hold: what a word in the name speaks of, else the family's own. */
const TAME = [
  [/hornet|wasp/, /swarm/, "swarm-of-wasps"],
  [/hornet|wasp|\bbee/, "giant-wasp"],
  [/swarm|brood/, /\brat|gnaw|cellar/, "swarm-of-rats"],
  [/crow|rook|raven|magpie/, "raven"],
  [/buzzard|condor|carrion/, "vulture"],
  [/crane|swan|goose|heron|stork/, "bladefeather-crane"],
  [/centipede|leg\b/, "giant-centipede"],
  [/roach|scuttl/, "glass-roach"],
  [/mite|tick/, "mire-tick"],
  [/beetle|chitin|lancer/, "giant-fire-beetle"],
  [/weaver|spider/, "giant-spider"],
  [/viper|adder|snake|serpent/, "poisonous-snake"],
  [/coil|\beels?\b|python|cobra|swallower/, "constrictor-snake"],
  [/toad|frog/, "giant-toad"],
  [/larva|hatchling/, "vent-larva"],
  [/\bapes?\b|monkey/, "ape"],
  [/\bcat\b|panther|lynx|leopard/, "panther"],
  [/dog|hound|cur\b|mutt|lurcher|k-9|stray/, "mastiff"],
  [/hog\b|\bpig|tusk/, "boar"],
  [/hulk|bear/, "brown-bear"],
  [/\brat|gnaw/, "giant-rat"],
  [/wolf|lupine/, "wolf"],
];
const TAME_KIND = {
  gnawer: "giant-rat",
  hound: "mastiff",
  tusker: "boar",
  "great-beast": "brown-bear",
  raptor: "eagle",
  stinger: "giant-wasp",
  serpent: "constrictor-snake",
  stalker: "dire-wolf",
};
/** How long (or tall, those who stand up) they are next to a person of 1.78. */
const LONG = {
  rat: 0.95,
  rats: 1.1,
  eagle: 1.05,
  crane: 1.4,
  tick: 0.8,
  roach: 0.85,
  beetle: 1,
  beetles: 1.1,
  crawler: 1.35,
  centipede: 1.5,
  ray: 1.4,
  hyena: 1.35,
  wasp: 0.9,
  wasps: 1.1,
  spider: 1.15,
  snake: 1.4,
  frog: 0.95,
  larva: 0.9,
  ape: 1.35,
  panther: 1.6,
  wolf: 1.5,
  dog: 1.25,
  fox: 1.05,
  cat: 0.8,
  hare: 0.65,
  squirrel: 0.6,
  weasel: 0.9,
  owl: 0.8,
  raven: 0.7,
  badger: 1,
  leech: 0.9,
  fly: 0.7,
  boar: 1.4,
  bear: 1.75,
  bull: 2,
  horse: 2.1,
  elk: 2.1,
};
/** The bestiary entry nearest to what some words speak of; null when they speak of none. */
function nearest(text) {
  if (!text) return null;
  const low = text.toLowerCase(),
    id =
      byName(text) ??
      SHAPES.find(([re]) => re.test(text))?.[1] ??
      TAME.find((row) => row.slice(0, -1).every((re) => re.test(low)))?.at(-1);
  return CAST[id] ? id : null;
}
/** What is no beast at all, by the words told of it: a "pale shape in willow fronds" is a spirit of the trees. */
const NATURES = [
  [
    /\b(?:willow|fronds?|vines?|roots?|moss|bark|leaf|leaves|thorns?|briars?|reeds?)\b|[\u{1F331}-\u{1F335}\u{1F33E}\u{1F33F}]/iu,
    "briarheart-spirit",
  ],
  [/\b(?:flames?|fire|embers?|burning)\b|\u{1F525}/iu, "blaze-spirit"],
  [/\b(?:frost|ice|snow)\b|\u2744/iu, "hoarfrost-spirit"],
  [/\b(?:water|river|tide|pool)\b|\u{1F30A}/iu, "undertow-spirit"],
  [/\b(?:stone|rock|clay|earth)\b|\u{1FAA8}/iu, "bedrock-spirit"],
  [/\b(?:shapes?|shades?|shadows?|spirits?|ghosts?|pale|mist|phantom)\b|\u{1F47B}/iu, "ghost"],
  [/\b(?:lights?|glow\w*|hum\w*)\b/iu, "will-o-wisp"],
];
/** A party member or one of the town who is only an animal (lib/plain-beasts.ts). */
function plainRole({ beast, name, fur }) {
  const [body, long] = PLAIN_BEASTS[beast],
    role = parsed(body);
  return { ...role, col: { ...role.col, ...(fur ? { skin: fur } : {}) }, long, seed: 1 + (hash(name) % 900) };
}

/** The beast that goes with a tamer. pet: its name, then its family after a "~" (lib/tamed-beast.ts). Always a beast, never a person. */
function petRole(pet) {
  const [name, family] = pet.split("~"),
    row = rowOf(name, ""),
    low = name.toLowerCase(),
    has = new Set(words(name));
  byName(name);
  const own = NAMES.find(([id, w]) => CAST[id].beast && w.every((x) => has.has(x)))?.[0],
    said = TAME.find((row) => row.slice(0, -1).every((re) => re.test(low)))?.at(-1),
    id = [own, said, TAME_KIND[family], "mastiff"].find((x) => CAST[x]?.beast && CREATURES[CAST[x].kind]);
  if (row?.beast && CREATURES[row.kind]) return { ...row, long: LONG[row.kind] ?? 1.4, seed: 1 + (hash(name) % 900) };
  return {
    ...CAST[id],
    id,
    long: id === "raven" ? 0.7 : /^(poisonous-snake|fen-adder)$/.test(id) ? 0.8 : (LONG[CAST[id].kind] ?? 1.4),
    seed: 1 + (hash(name) % 900),
  };
}
/** Shapes a name speaks of, for a foe whose bestiary creature only stands in for what it is (Sonnet wasteland playtest,
 *  2026-12-23: a "Tar Crawler", a plated bug in the story, was a smiling green slime). */
const SHAPES = [
  // (a werewolf in war form was a four-legged wolf: Sonnet V20 playtest, 2026-12-27)
  [/\b(?:lupine|garou|lycan\w*|black spiral dancer|crinos)\b/i, "werewolf"],
  [/crawler|centipede|millipede/i, "giant-centipede"],
  [/roach/i, "glass-roach"],
  [/beetle|\bbugs?\b/i, "giant-fire-beetle"],
  [/\bticks?\b|\bmites?\b/i, "mire-tick"],
  [/spider/i, "spider"],
  [/scorpion/i, "scorpion"],
  [/wasp|hornet/i, "giant-wasp"],
  [/\bmoths?\b/i, "lore-moth"],
  [/\bcrabs?\b/i, "crab"],
  [/leech/i, "paddy-leech"],
  [/hammerhead/i, "hunter-shark"],
  [/\borcas?\b|killer whale/i, "killer-whale"],
  [/clay golem/i, "clay-golem"],
  [/flesh golem/i, "flesh-golem"],
  [/(?:iron|steel|brass|bronze) golem/i, "iron-golem"],
  [/(?:scrap|junk|rust\w*) golem/i, "scrap-golem"],
  [/golem/i, "stone-golem"],
  // (Sonnet screens playtest, 2026-12-24: a "Hunting Hound" was a tiny rat)
  [/hound|\bdogs?\b|\bcurs?\b|mastiff|mongrel/i, "mastiff"],
  [/\bwol(f|ves)\b/i, "wolf"],
  [/\bboars?\b/i, "boar"],
  [/\bbears?\b/i, "brown-bear"],
  [/\brats?\b/i, "giant-rat"],
];
/** Many small ones told of as one foe, by what they are. */
const SWARMS = [
  [/\bbats?\b/i, "swarm-of-bats"],
  [/\brats?\b|gnaw/i, "swarm-of-rats"],
  [/spider|weaver/i, "swarm-of-spiders"],
  [/centipede|millipede/i, "swarm-of-centipedes"],
  [/beetle|scarab|roach/i, "swarm-of-beetles"],
  [/wasp|hornet|\bbees?\b/i, "swarm-of-wasps"],
  [/snake|viper|adder|serpent/i, "swarm-of-poisonous-snakes"],
  [/crow|raven|rook|magpie|\bbirds?\b/i, "swarm-of-ravens"],
  [/fish|quipper|piranha|\beels?\b/i, "swarm-of-quippers"],
  [/drone|\bbots?\b|nanite|machine/i, "bulkhead-swarm"],
  [/glitch|data|code/i, "glitch-swarm"],
  [/\b(?:flies|fly|insects?|locusts?|ants?|midges?|gnats?|moths?|bugs?)\b/i, "swarm-of-insects"],
];
const swarmOf = (text) =>
  /\bswarms?\b|\bmurder of\b|\b(?:cloud|flock|carpet) of\b/i.test(text ?? "")
    ? (CAST[SWARMS.find(([re]) => re.test(text))?.[1]] ?? null)
    : null;
const TONES = [
  [
    /\b(tar|oil|pitch|black|soot|asphalt)\b/i,
    { skin: "#34302e", fur: "#1e1c1c", inner: "#5a4e44", dark: "#141212", glow: "#d89040" },
  ],
  [/\b(rust|scrap|iron)\b/i, { skin: "#8a5438", fur: "#5a3a2a", inner: "#b08a68" }],
  [/\b(ash|dust|bone|pale)\b/i, { skin: "#b0a490", fur: "#8a7e6c", inner: "#d8ccb4" }],
  [/sludge|sewage|\bwaste\b/i, { skin: "#6a6a3c", inner: "#a8a868", dark: "#26261a" }],
];
/** The creature a foe's own name speaks of, when the bestiary's isn't the same kind of beast. */
function shapeOf(name, given) {
  const said = new Set(words(name)),
    many = swarmOf(name);
  if (many) return many;
  // the bestiary's own entry by its own name needs no other body
  if (CAST[given] && words(given).every((w) => said.has(w))) return null;
  const id = name && CAST[given]?.beast && SHAPES.find(([re]) => re.test(name))?.[1],
    c = id && CAST[id],
    tone = TONES.find(([re]) => re.test(name ?? ""))?.[1],
    own = CAST[given];
  if (!c || c.kind === own.kind) return tone && own?.kind === "slime" ? { ...own, col: { ...own.col, ...tone } } : null;
  return { ...c, el: CAST[given].el, col: { ...c.col, ...tone } };
}

/** Kits of today's world after its end: their people dress as today's. */
const RUIN_KITS = new Set(["zombie_outbreak", "nuclear_winter", "drowned_world"]);
/** What an outbreak's dead wear (folk3d/foes.js): everyday clothes of the town, dulled and bloodied. */
const DEAD_KINDS = ["deadtee", "deadhood", "deadoffice", "deadwork", "deadcoat", "deadtee"];
/** What a living hand would carry (parts of folk3d). */
const HELD_THINGS =
  /^extra:(?:sword|dirk|offdirk|scimitar|dao|jian|katana|great\w*|axe|hammer|mace|club|bat|pipe|baton|shockbaton|cleaver|spear|banner|\w*staff|bow|crossbow|rifle|hunting|shotgun|pistol|revolver|\w+gun|medkit|\w*shield)$/;
/** Words for somebody alive, and for what is not. */
const LIVING = /\b(?:m[ae]n|wom[ae]n|guy|fellow|lad|boy|girl|lady|youth|person)\b/i;
const CORPSE =
  /\b(?:creatures?|corpses?|dead|undead|rott(?:en|ing)|decay\w*|drowned|claws?|talons?|fangs?|muzzle|snout|all fours|hunched|beast\w*|monst\w*)\b/i;
/** Words for a beast of no kind told: claws, fangs, something that prowls. */
const FERAL =
  /\b(?:beasts?|creatures?|monsters?|animals?|predators?|prowl\w*|stalk\w*|claw\w*|fang\w*|talons?|paws?|fur|hide|howl\w*|snarl\w*|growl\w*|maw|jaws?|hunts? on all fours|all fours|feral|alpha|pack|whelps?)\b/i;
/** The dead who walk, by a name the bestiary doesn't hold: bare bones, or a corpse. */
const deadOf = (name, kit) =>
  /\bskelet(on|al)/i.test(name) || (kit === "high_fantasy" && /\bbones\b/i.test(name))
    ? "undead"
    : /\b(undead|zombies?|ghouls?|revenants?|wights?|draugr|jiangshi|(restless|walking|drowned|risen|barrow) dead)\b/i.test(
          name,
        )
      ? "revenant"
      : null;

/** The dead of today's towns are its own people: what they wore the day they died, soaked and dulled, and empty hands.
 *  Somebody the story described keeps their own clothes and is dead in them (`gone`, see bodyOf). */
const townsDead = (who, seed) => ({
  kind: /riot|armou?red/i.test(who.name ?? "") ? "deadriot" : DEAD_KINDS[seed % DEAD_KINDS.length],
  race: "revenant",
  seed,
  size: who.size,
  col: {},
  ...(who.look ? { look: who.look, kit: "modern_day", gone: 1 } : {}),
});
/** Names of the walking dead, in a fight of today. */
const WALKERS = /\b(?:zombies?|infected|undead|(?:walking|restless|risen) dead)\b/i;

/** A creature of the player's asset packs: the one made for this name, else the one in place of its bestiary creature. */
function modelRole(who) {
  if (!who.pet && (who.png || who.ally)) return null;
  const model =
      assetNamed("creature", who.pet ? who.pet.split("~")[0] : who.name) ??
      (assetModel("creature", who.creature) && who.creature),
    was = who.pet ? petRole(who.pet) : CAST[who.creature],
    pet = who.pet && !model && assetModel("creature", was.id) ? was.id : null;
  if (!model && !pet) return null;
  return {
    model: model || pet,
    beast: true,
    kind: was?.kind,
    el: was?.el,
    size: who.size,
    ...(who.pet ? { long: was.long } : {}),
  };
}

/** What a fighter is drawn as. who: { png (a party member's sheet), creature (bestiary id), name, kit, id }. Null when
 *  there is no 3D body for it yet, and its picture stays. */
export function rolesFor(who) {
  const packed = modelRole(who);
  if (packed) return packed;
  if (who.pet) return petRole(who.pet);
  const plain = plainBeastOf(who.png);
  if (plain) return plainRole(plain);
  if (who.png) return isStock(who.png) || readRecipe(who.png) ? { party: who.png } : null;
  // an ally with neither a card sprite nor a picture is somebody made from their name (folk3d/companion.js)
  if (who.ally)
    return {
      party: `/party-sprites/${FOLK[who.kit] ? who.kit : RUIN_KITS.has(who.kit) ? "modern_day" : "high_fantasy"}/${(who.seat ?? 0) % 4}.png${who.name ? `?who=${encodeURIComponent(who.name)}` : ""}`,
    };
  // (who.creature is foe-...: a person already, so a "Rat Catcher" is no rat.) The same name is the same person in every fight; of several with one name, each is somebody else
  const seed = 1 + (hash(who.name && !who.many ? who.name : `${who.name ?? ""}${who.id}`) % 900),
    kit = FOLK[who.kit] ? who.kit : RUIN_KITS.has(who.kit) ? "modern_day" : "high_fantasy";
  // what a name puts in brackets tells one from another ("Hunter (Bat)", with a baseball bat) and names no creature
  const full = who.name,
    bare = (full ?? "").replace(/\s*\([^)]*\)?/g, " ").trim();
  if (bare) who = { ...who, name: bare };
  const turned = formOf(full) ?? (/\(rope of/i.test(full ?? "") ? rowOf("Rope of Entanglement", "") : null);
  if (turned) return { ...turned, seed, size: who.size };
  // a "ghoul" told as a man or a woman is a vampire's living servant, whichever bestiary page is nearest (Sonnet V20
  // playtest, 2026-12-28: "burly man, buzz cut, Carhartt jacket" and "thin twitchy man" stood there as two corpses)
  if (/\bghouls?\b/i.test(who.name ?? "") && LIVING.test(who.said ?? "") && !CORPSE.test(who.said ?? ""))
    who = { ...who, creature: "foe-person", name: who.name.replace(/\bghouls?\b/gi, "retainer") };
  // the bestiary's own names first, whatever picture they borrow
  const row = rowOf(who.name, kit);
  if (row && (row.beast || row.race || !who.sheet)) {
    const size = bigger(row.size, who.size) ?? row.size ?? who.size,
      dressed = who.look && !row.beast && (!row.race || row.race === "revenant");
    return { ...row, seed, size, ...(dressed ? { look: who.look, kit, col: row.race ? row.col : {} } : {}) };
  }
  if (who.creature && !/^foe-/.test(who.creature)) {
    const c = shapeOf(who.name, who.creature) ?? CAST[who.creature];
    if (c?.race === "revenant" && kit === "modern_day" && (!who.look || WALKERS.test(who.name ?? "")))
      return townsDead(who, seed);
    // somebody the fight or the story describes is as described, in what their kind wears and carries
    const person = c && who.look && !c.beast && (!c.race || c.race === "revenant");
    return c
      ? { ...c, seed, size: who.size, ...(person ? { look: who.look, kit, col: c.race ? c.col : {} } : {}) }
      : null;
  }
  // in a modern city a "ghoul" no bestiary's ghoul was picked for is a vampire's living servant (Sonnet V20 playtest,
  // 2026-12-27: two of them stood there as skeletons)
  if (kit === "modern_day" && /\bghouls?\b/i.test(who.name ?? ""))
    who = { ...who, name: who.name.replace(/\bghouls?\b/gi, "retainer") };
  if (kit === "modern_day" && WALKERS.test(who.name ?? "") && (!who.creature || /^foe-/.test(who.creature)))
    if (who.creature || who.pictureless) return townsDead(who, seed);
  const said = FOLK[kit].slice(1).find(([, re]) => re.test(who.name ?? "")),
    known = said && kit !== "high_fantasy" ? null : byName(who.name);
  if (known && !(CAST[known].beast && who.creature)) {
    if (kit === "modern_day" && CAST[known].kind === "corpse") return { ...townsDead(who, seed), col: CAST[known].col };
    // a "Sluice Guard" told in a grey coat wears it
    const person = who.look && !CAST[known].beast && !CAST[known].race;
    return { ...CAST[known], seed, size: who.size, ...(person ? { look: who.look, kit, col: {} } : {}) };
  }
  if (!who.creature) {
    if (!who.pictureless) return null;
    // a creature no book has and with no picture: the nearest body its name or the fight's words speak of, never a
    // letter in a square (Sonnet fantasy playtest, 2026-12-25)
    const words = `${who.name ?? ""} ${who.said ?? ""}`;
    const swarm = swarmOf(words);
    if (swarm) return { ...swarm, seed, size: who.size };
    const near =
      nearest(who.name) ??
      nearest(who.said) ??
      (said || deadOf(who.name ?? "", kit) ? null : NATURES.find(([re]) => re.test(words))?.[1]) ??
      (FERAL.test(words) ? "dire-wolf" : null);
    if (near) return { ...CAST[near], seed, size: who.size };
    // nothing in the words speaks of a beast: somebody of this setting
    who = { ...who, creature: "foe-person" };
  }
  const look = who.look ? { look: who.look, kit } : {}; // what the story says they look like (lib/told-look.ts)
  const dead = deadOf(who.name ?? "", kit);
  if (dead)
    return {
      kind: said?.[0] ?? (dead === "undead" ? "soldier" : "corpse"),
      race: dead,
      ...(dead === "undead" ? { bare: 1 } : {}),
      seed,
      col: {},
      ...look,
    };
  if (said) return { kind: said[0], seed, col: {}, ...look };
  if (ROUGH.test(who.name ?? "")) return { kind: FOLK[kit][0][0], seed, col: {}, ...look };
  // somebody the story already showed is drawn as it showed them (Sonnet space playtest, 2026-12-25: one man was another
  // in the fight than in the cantina)
  if (who.sheet && isStock(who.sheet)) return { party: who.sheet };
  // nobody's calling is known. By name, half are somebody of their own (folk3d/companion.js), the rest the setting's rougher sort
  const own = `/party-sprites/${kit}/0.png?who=${encodeURIComponent(full ?? who.id)}${who.look ? `&look=${encodeURIComponent(JSON.stringify(who.look))}` : ""}`;
  if (who.name && seed % 2) return { party: own };
  const rough = FOLK[kit].map(([k]) => k).filter((k) => !LAWFUL.includes(k) && !NAMED_ONLY.has(k));
  return { kind: rough[(seed >> 1) % rough.length], seed, col: {}, ...look };
}
/** The figure itself: { root, update(dt, speed), mover, who, dispose, beast } */
export function bodyOf(role, q) {
  if (role.model) return ModelBody.of(role.model);
  if (role.party) {
    const I = standIn(role.party);
    return I && I.figure;
  }
  if (role.beast) return CREATURES[role.kind] ? new Solo(creature(role.kind, role.seed, role.col), { q }) : null;
  if (!FOES[role.kind]) return null;
  let p =
    (role.look && dressed(role.kit, role.look, (i) => foe(role.kind, role.seed + i))) || foe(role.kind, role.seed);
  if (role.gone) {
    p.face = { ...p.face, mark: "gore" };
    p.parts = p.parts.filter((x) => !HELD_THINGS.test(x));
    p.held = role.seed % 2 ? "lurch" : "shamble";
  }
  if (role.race && PEOPLES[role.race])
    p = makeKin(p, role.race, dice(role.seed * 7 + 3), role.as ? { ...p, variant: role.as } : p);
  const { SLOT } = TAILOR;
  for (const k in role.col) if (SLOT[k] !== undefined) p.col[SLOT[k]] = role.col[k];
  if (role.tall) p.tall = (p.tall ?? 1) * role.tall;
  if (role.wide) p.wide = role.wide;
  // fights with its claws: what its body's trade carries is left out
  if (role.off) {
    const off = role.off.split(",");
    p.parts = p.parts.filter((x) => !off.includes(x.split(":")[1]));
    p.held = "none";
  }
  // more that it wears, holds or grows: "extra:bow,kin:darkwings"
  if (role.add) {
    p.parts = [...p.parts, ...role.add.split(",")];
    if (/kin:snakebody/.test(role.add)) {
      // what has a tail has no legs to dress
      p.parts = p.parts.filter((x) => !/^bottom:|^extra:cloak/.test(x));
      p.legless = p.skirted = true;
      p.still = "still0";
    }
    if (/kin:\w*nose/.test(role.add)) p.face = { ...p.face, nose: "none" };
  }
  if (role.held) p.held = role.held;
  if (role.bald) p.parts = p.parts.filter((x) => !x.startsWith("hair:"));
  if (role.bare)
    p.parts = p.parts.filter((x) => !x.startsWith("hat:")).map((x) => (x.startsWith("hair:") ? "hair:long" : x));
  // the second head goes without a beard and wears its hair another way
  if (role.twin)
    p.twin = p.parts
      .filter((x) => !x.startsWith("beard:"))
      .map((x) => (x.startsWith("hair:") ? (x === "hair:mohawk" ? "hair:long" : "hair:mohawk") : x));
  return new Solo(p, { q });
}
export const knownBodies = () => Object.keys(CAST);
