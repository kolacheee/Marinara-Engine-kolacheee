// @ts-nocheck
// The bestiary's own names and the figure each one gets. A name stands here when the words in it, or the picture it
// borrows, would have given it another creature's body: a "Warg" is a wolf, an "Okuri-inu" a dog, a "Nurikabe" a wall.
/** `names | body options` as in casting.js; `@id` takes the body of that creature, and what follows changes it. Under a
 *  `[kit]` line the names count only where that setting's people are drawn. size=: how big it stands on a board. */
export const NAMED = `
Paddy Rat, Granary Rat, Alley Rat, Dock Rat, Barn Rat, Storehouse Rat, Bilge Rat, Ship Rat, Ruin Rat, Vent Rat, Witch's Rat, Cargo Gnawer | =rat
Barrow Rat, Tomb Rat, Grave Rat, Corpse Rat, Charnel Rat, Tomb Gnawer, Corpse-Gnawer, Ash Gnawer, Plague Rat | =rat skin=#7c7468 fur=#4a443e inner=#c09088
Rat of a Thousand Years, Thousand-Tooth Rat, Plague Rat King | =rat skin=#d8d2c6 fur=#9a9084 inner=#d89a90 size=medium
Tesso Rat, Tesso the Iron Rat, Wire Gnawer | =rat skin=#6a7078 fur=#3e444c inner=#b08a84 size=medium
Packrat, Hoard Rat | =rat skin=#a88a62 fur=#6e5438 inner=#e0c8b0
Dwarf's Hoarder | @duergar
Swarmmother's Brood, Cellar Swarm, Prairie Rat Swarm, Tunnel Brood, Sewer Brood | =rats
Hull Mite, Data Mite, Cache Leech | @hull-mite
Prism Mite, Prism Skitter | @hull-mite skin=#a8d8f0 fur=#e0a8f0 glow=#ffffff
Glitch Swarm | @glitch-swarm
Bulkhead Swarm | @bulkhead-swarm
Jindo Hound, Mountain Dog, Feral Dog, Stray Dog | =dog
Ditch Cur, Gutter Mutt, Starved Pack Dog, Moonsick Stray | =dog skin=#8a7662 fur=#4a3e36 inner=#c8b8a0
Junkyard Dog, Rail Yard Hound, Police K-9, Guard Dog | =dog skin=#9a6c3c fur=#1e1a1a inner=#c09058
Fighting Dog, Plantation Mastiff | =dog skin=#b08a5c fur=#8a6844 inner=#e0d0b8 wide=1.15
Black Shuck, Black-Eyed Stray, Moor Hound, Gloaming Hound, Hell-Hound of Tortuga | =dog skin=#2a2628 fur=#161416 inner=#3e383c dark=#120e10 size=medium
Ghoul-Hound, Infected Hound | =dog skin=#7a7a6c fur=#4c483e inner=#8a4a42
Bulgae Hound, Moon-Eating Bulgae, Hound of Iblis | =dog skin=#8a2c20 fur=#e8702a inner=#f0b050 el=fire size=medium
Scorchfang | =dog skin=#4a2a28 fur=#e8602a inner=#8a3a28 el=fire
Heavenly Hound, Heavenly Dog | =dog skin=#f0ece2 fur=#d8b868 inner=#ffffff size=large
Hound of the Last Gate, Garm | =dog skin=#3a2c30 fur=#8a2c28 inner=#5a4448 size=large
Ashland Hound, Ashmane Hound | =dog skin=#8a8682 fur=#c4beb8 inner=#b0a8a0
Leashless Hunter | =dog skin=#50566a fur=#2c3040 inner=#8a90a4
Scrub Lurcher, Dune Lurcher | =dog skin=#c8a878 fur=#9a7a50 inner=#e8d8b8
Void Lurcher, Lurcher Alpha | =dog skin=#3c3850 fur=#232032 inner=#6a6488 size=medium
Inugami | =dog skin=#e8e4dc fur=#b03a30 inner=#ffffff size=medium
Hearthless Sire | =wolf skin=#8a8480 fur=#3e3632 inner=#c8682c size=large
Okuri-inu | =wolf skin=#4a464c fur=#2a262c inner=#8a8488
Grey Wolf, Lobo, Grave-Mound Wolf, Moon-Howling Wolf | =wolf
Old Lobo of the Canyon | =wolf skin=#b0aaa0 fur=#6a645c inner=#e4dfd4 size=medium
Warg, Pack-Mother | =wolf skin=#5e4a3e fur=#3c302c size=medium
Fenrir's Whelp, Night Alpha, Pack Sire of the Long Night | =wolf skin=#4a4854 fur=#2a2834 inner=#8a8894 size=large
Moonstruck Hound | =wolf skin=#8a909c fur=#5a606c inner=#d0d6e0
Coyote | =fox skin=#a89070 fur=#6e5a44 inner=#e0d4bc dark=#5a4a3c
Desert Jackal, Hill Jackal | =fox skin=#c09a5c fur=#4a3e34 inner=#e8d8b4 dark=#7a5c38
Striped Hyena | =hyena
Chromejaw | @chromejaw
Wild Boar, Wild Hog, Feral Pig, Mountain Boar, Bristleback, Barrow Boar | =boar
Razorback, Island Boar, Great Razorback, Tusked Boar | =boar skin=#4a3c34 fur=#2a2220 inner=#8a7868
Javelina, Razorback Javelina | =boar skin=#5e5a58 fur=#3a3634 inner=#a8a49c tall=.85
Old Tusker of the Brush, Old Tusker, Oldtusk the Unfelled | =boar skin=#8a8078 fur=#5a524c inner=#c8beb0 size=medium
Stone-Tusk Boar, Iron-Bristle Boar, Ironbristle, Iron-Hide Patriarch | =boar skin=#7a7c80 fur=#4c4e54 inner=#a8aaac
Hundred-Year Boar, Moonhide Boar | =boar skin=#c8c4bc fur=#8e8a84 inner=#f0ece4 size=medium
Mountain-Splitting Boar, Sæhrímnir | =boar skin=#5a4238 fur=#2c2226 size=large
Gullinbursti's Kin | =boar skin=#c89a3c fur=#f0cc60 inner=#f8e8b0 size=medium
Ash-Boar, Boar of the Empty Quarter | =boar skin=#a89478 fur=#7a6850 inner=#d8c8a8 size=medium
Corpse-Fed Boar, Infected Boar | =boar skin=#7e7668 fur=#4a3e38 inner=#9a5a50
Scrap Boar, Gutter Tusk, Furnace Hog | @scrap-boar
Dust Grazer | =bull skin=#a88c68 fur=#7a6044 horn=#d8c8a8
Ridge Tusker, Hullbreaker Tusker | =rhino skin=#6a7480 fur=#4c545e
Herd Sovereign | =mammoth
Amur Tiger | =tiger
Man-Eating Tiger | =tiger skin=#b8622c fur=#1e1614
Mountain Lord Tiger | =tiger skin=#ece6dc fur=#3a3438 size=large
Brown Bear, Grizzly, Barrow Bear, Cragback | =bear
Cave Bear, Bear of the Fells, Stonepelt Elder | =bear skin=#6a5a4c fur=#4a3c34 size=large
Old Silvertip | =bear skin=#9a948c fur=#d8d4cc inner=#c0b8ac size=large
Black Bear, Black Ridge Bear, Moon Bear, Zoo-Escaped Bear | =bear skin=#2e2a2c fur=#1e1a1c inner=#c8b8a0
Rubble Bear | =bear skin=#8a847c fur=#5e5852
Ashback | =bear skin=#8a8682 fur=#c4beb8
Cinder Hulk | =bear skin=#3a2c2a fur=#c8502a el=fire
Infected Bear, Ravaged Grizzly | =bear skin=#6e6658 fur=#4a3e36 inner=#8a4a40
Desert Lion, Maned Lion, Lion of the Sands | =lion
Jaguar, Island Jaguar Lord | =leopard
Black Jaguar | =panther
Hibagon Ape | =ape skin=#4a3c34 fur=#8a7a6a
Shōjō of the Peaks | =ape skin=#b0402c fur=#d8643a inner=#e8a888
Iron-Palm Ape | =ape skin=#3c4046 fur=#5a6068 inner=#6a7078
White Ape of the Peaks | =ape skin=#eeeae2 fur=#d0cac0 inner=#d8a898 size=large
Bramble Ox | @bramble-ox
Ridge Hulk | @ridge-hulk
Mountain-Back | =tortoise skin=#7a7468 fur=#5a5448 horn=#a8a090 size=large
Eagle-Owl | =owl
Golden Eagle, Golden Eagle of the Peaks, Red-Tail Hawk, Crag Kite, Red Kite, Desert Falcon | =eagle
Sea Eagle | =eagle skin=#8a7c6c fur=#5a4e42 inner=#f0ece4
Black Kite | =eagle skin=#4a3a30 fur=#2e2420 inner=#8a7460
Giant Roc Chick | =eagle skin=#c8a878 fur=#a08050 size=medium
Roc | =eagle skin=#a07848 fur=#7a5230 size=huge
Hræsvelgr's Brood | =eagle skin=#c8d4dc fur=#8a9cac inner=#ffffff size=large
Raven, Omen Crow, Pallbearer Crow, Tengu Crow, Carrion Crow | =raven
Three-Legged Crow, Storm-Rook | =raven skin=#2a2026 fur=#8a2c24 size=medium
Murder of Crows | =ravens
Frigatebird | =hornbird skin=#26242c fur=#1a181e horn=#b0a890 inner=#c83a30
Great Albatross | =goose skin=#f4f4f0 fur=#3a3a40 inner=#ffffff
Storm Albatross | =goose skin=#9aa8b8 fur=#3a4454 inner=#e0e8f0 el=lightning size=medium
Great Tengu | @tengu
Turkey Buzzard, Carrion Buzzard, Ash Vulture, Corpse Vulture | @vulture
Firestorm Vulture | @vulture fur=#c8502a el=fire size=medium
Bladefeather Crane | =crane
Sunfall Crane | =crane skin=#f8ecd0 fur=#d8803a size=medium
Skimmer, Vane Glider, Stormskimmer | =ray
Giant Hornet, Giant Wasp, Queen-Guard Wasp | =wasp
Hornet Swarm | =wasps
Tarantula Hawk | =wasp skin=#24304c fur=#161c30 inner=#e87a28 dark=#14161e
Giant Centipede, Jungle Centipede | =centipede skin=#7a3424 inner=#d08a3c accent=#e8b050
Centipede Spirit, Centipede of Mount Mikami, Ōmukade | =centipede skin=#3a2628 fur=#1e1216 inner=#c8502c accent=#f0a040 size=large
Jade Centipede | =centipede skin=#3c8a68 fur=#235a44 inner=#a8d8b0 accent=#d8f0c0
Hundred-Leg | =centipede skin=#5a3e34 fur=#34221c inner=#a8805c accent=#d8b080
Golden Centipede | =centipede skin=#c8963a fur=#8a5c1c inner=#f0d890 accent=#fff0b0 size=medium
Barrow Spider, Cellar Weaver, Shroud Spider | =spider
Mirkwood Spider, Mourning Weaver | =spider skin=#26222a accent=#6a5a70 glow=#a8e060 size=medium
Chitin Picker | =beetle skin=#6a7a5a fur=#4a5a44 glow=#c8f060
Hive Lancer, Hive Matron, Hive Warden | @hive-lancer
Ash Scuttler | =roach skin=#8a8480 fur=#b0a8a0
Scorpion, Giant Scorpion, Bark Scorpion, Reef Scorpion | =scorpion skin=#a87a44 fur=#7a4e28 inner=#d8b880
Giant Desert Scorpion, Emperor Scorpion | =scorpion size=medium
Korean Viper, Mamushi Viper, Adder, Pit Viper, Horned Viper | =snake skin=#8a7048 fur=#4a3626 inner=#d8c8a0
Bamboo Viper | =snake skin=#5a9a40 fur=#3a6a2c inner=#d8e0a0
Dust Viper, Sidewinder | =snake skin=#c8a878 fur=#8e6c48 inner=#ece0c4
Diamondback, Old Rattler of the Mesa | =snake skin=#9a8260 fur=#3e3228 inner=#e0d0a8
Cobra | =snake skin=#4a3c30 fur=#d8b868 inner=#e8d8a8
White Snake of the Shrine, White Silk Snake | =snake skin=#f0ece8 fur=#d8c8c8 inner=#ffffff dark=#8a3a3a
Ormr, Eopsin Serpent, Thousand-Year Python | =snake skin=#4a5a3c fur=#2e3a28 inner=#c8c890 size=large
Jörmungandr's Spawn, Serpent of the Seven Seas, Great Sea Serpent | =snake skin=#2c5a6c fur=#1c3a4c inner=#a8d0c8 size=huge
Sea Snake, Sump Eel, Lash Coil, Deep Coil | =snake skin=#3a4a5c fur=#d8c868 inner=#c8d0d0
Sand Coil | =snake skin=#b89868 fur=#7a5c3c inner=#e8d8b0
Orochi | =hydra skin=#4a5a34 fur=#a83828 inner=#d8b878 size=huge
Imugi | =snake skin=#3c5a5c fur=#1e3234 inner=#c8c8a0 size=huge
Gyo Dragon, River Serpent | =longdragon size=large
Yong, Flood Jiao, Mizuchi | =longdragon skin=#3a6a9c fur=#24466c inner=#d8dcc8 accent=#a8d8e8 el=water size=large
Dragon King of the East Sea, Dragon of the Inland Sea | =longdragon skin=#2c5a8a fur=#1c3a60 inner=#f0d890 accent=#f0f0e8 horn=#e8c860 el=water size=huge
Storm Dragon of the Nine Rivers | =longdragon skin=#4a4470 fur=#2c284c inner=#d8d0e8 accent=#f0d860 el=lightning size=huge
Hullshadow | =panther skin=#26243a fur=#14121e glow=#a080ff
Tunnel Lurker | @tunnel-lurker
Deep Hunter | @tunnel-lurker skin=#8a5a5c fur=#4a2c34 size=medium
Pale Stalker | ghoul:mutant skin=#dcd6d0 bald=1
Moonsick Woodsman, Half-Turned, Full-Moon Brute | @werewolf
Paddy Leech | =leech
Blood Leech | =leech skin=#8a2c28 fur=#5a1c1c inner=#d87a68
Corpse Leech | =leech skin=#8a907c fur=#5a6050 inner=#c8c8a8
Well Slime, Hull Slick | =slime skin=#4a7a80 inner=#a8d0d0 dark=#1c3438
Marsh Horror | =slime skin=#4a5a34 inner=#8aa068 dark=#1c2414 size=large
Nuppeppō | =fleshlump
Akaname | ghoul:goblin skin=#b85a4c
Ectoplasm Pool | =slime skin=#b8e8d8 inner=#f0fff8 dark=#3a6a60
Hungry Residue, Weeping Residue | =slime skin=#6a6478 inner=#a8a0b8 dark=#242030
Biowaste Sludge, Sump Sludge | =slime skin=#8a9a3c inner=#d0e070 dark=#2c3414
Grey Bloom | =slime skin=#8a8e92 inner=#c8ccd0 dark=#34383c
Reactor Gel | =slime skin=#58d868 inner=#d8ffb8 dark=#1c5a2c
Brood Gel | =slime skin=#b06a78 inner=#f0b8b8 dark=#4a2430
Tar Crawler | =crawler skin=#34302e fur=#1e1c1c inner=#5a4e44 dark=#141212 accent=#5a5048
Kodama, Sprout Sprite, Spirit Herb Sprite, Sapling Mote | =rootling skin=#e8ecd8 inner=#b8c8a0
Ginseng Spirit | =rootling
Thousand-Year Ginseng | =rootling skin=#c89a58 inner=#8a5c30 accent=#d84838 size=medium
Vine Yōkai, Vine Demon, Graveyard Briar | =vine
Thousand-Year Camphor, Old Cedar Kami, Spirit Tree of the Village, Hanging Tree | =tree size=large
Hedgewarden | =bush
Kodama Elder, Old Pine Spirit, Thousand-Root Spirit | =woodhulk
Lure Bloom, Jungle Maw, Bloom Mother | =bloom skin=#a83c6c accent=#f0b0a0 fur=#4a6a3c size=medium
Rot Cap | =mushroom
Walking Corpse | hanbokcorpse:revenant
Wandering Shibito | kimonocorpse:revenant
Stiff Corpse | jiangshi:revenant skin=#9aa8a4
Iron Corpse | imperial:revenant skin=#7a8288 metal=#6a7078 off=spear
Bronze Armour Corpse | imperial:revenant skin=#8a9a7c metal=#a8783c
Grave-Mound Skeleton | brigand:undead off=facecloth
General's Bones | samurai:undead tall=1.1
Gashadokuro Bones | =bonegiant size=medium
Gashadokuro | =bonegiant size=huge
Draugr, Barrow Draugr | viking:revenant skin=#7a8e98
Draugr Lord | jarl:revenant skin=#6a828e glow=#80e0ff tall=1.14 wide=1.3
Desert Mummy, Tomb Guardian | @mummy
Sultan's Mummy | vizier:revenant skin=#c8b890 top=#c8a860
Drowned Sailor, Sea Ghoul, Wreck Ghoul | buccaneer:revenant skin=#6a9088 hair=#3a5a4c
Skeleton Crewman | buccaneer:undead
Ghost Ship Captain | banditcaptain:undead glow=#70f0c0
Ghoul of Davy Jones | berserker:sharkfolk skin=#4c7a78 off=pelt
Gravewalker, Charnel Walker | deadcoat:revenant
Mausoleum Knight, Gallows Knight | knight:undead
Midnight Cavalier | veteran:undead accent=#2c2434 glow=#a080ff
Grave Ghoul, Ghoul, Ghul of the Graves, Corpse-Eating Ghoul, Gaki, Jikininki, Flesh-Eating Gwisin, Nár, Carrion Thing, Morgue Eater, Ditch Ghoul, Crypt Gorger | @ghoul
Ghul Queen, Mountain Corpse Fiend, Corpse-Eater of Náströnd, Vault Gorger | @ghoul wide=1.35 tall=1.18
Haugbúi, Bone-Gnawing Fiend | thug:revenant skin=#7a8a8c wide=1.4 tall=1.12 off=club
Mound Glutton | thug:revenant skin=#8a9a7a wide=1.6 tall=1.12 off=club bald=1
Bone-Gnawing Oni | executioner:oni skin=#8a8c84
Flesh-Hungry Ghost, Hungry Ghost, Restless Shade, Fylgja Shade, Drowned Shade, Lantern Ghost, Gwisin, Echo Shade | =ghost el=necrotic
Yūrei, Maiden Ghost, Ghost of the Old Palace, Myling | ghostmaid
Onryō | ghostmaid skin=#c8ccd4 hair=#0e0c12 glow=#c83030
Vengeful Bride | ghostmaid top=#a82c34 bottom=#8a2028 trim=#d8b050
Drowned Bride, Winter's Widow, Flood Widow, Hurricane Widow, Valkyrie's Shadow | ghostbride
Qarin, Shade of the Old Kings | =ghost skin=#3a3448 fur=#26223a inner=#6a5c80 glow=#f0b040 el=necrotic
Ghost of the Flying Ship | =ghost skin=#8ac8b8 fur=#5a9a8a glow=#e0fff0 el=necrotic
Ghost General, Unburied General | samurai:undead tall=1.08 glow=#80c0ff
Lingering Blade, Grave Duelist, Ghost Rōnin, Ghost Hwarang, Unburied Sword Saint, Unburied Master | swordmaster:undead off=douli
Restless Duelist | noble:undead
Oathbroken Squire | soldier:undead
Barrow King's Champion | knight:undead accent=#3a5a48
Dokkaebi Fire, Kitsunebi Wisp, Onibi, Foxfire Wisp, Corposant, St Elmo's Fire, Will-o'-Wisp | =wisp
Burn Wisp, Hearth Sprite, Fire Sprite | =mote el=fire
Ember Wight, Surtr's Spark, Samadhi Flame, Arson Spirit, Firestorm Spirit, Ground Zero Flame, Bonfire Saint | =flamebody el=fire
Fire Crow Spirit | =phoenix skin=#3a2024 fur=#c83c20 inner=#f0a040 accent=#ffd060 el=fire
Wanyūdō | =wheel el=fire size=medium
Bulgasari | =hippo skin=#5a5c64 fur=#3a3c44 inner=#c85a30 el=fire size=large
Fire Thurs | @fire-giant
Ifrit, Winter Ifrit | @efreeti
Great Ifrit, King of the Jinn | @efreeti tall=1.45
Snow Wisp, Snow Maiden Wisp, Night Chill | @rime-mote
Frost Maiden, Yuki-onna, Winter Mountain Spirit, Ninth-Winter Spirit | ghostmaid skin=#e4eef6 hair=#1c2030 top=#e8f2fa bottom=#c8dcec trim=#8ab8d8 el=ice
Winter Sovereign Yuki-onna | ghostmaid skin=#e4eef6 hair=#f0f6fc top=#a8cce4 bottom=#e8f2fa trim=#d8e8f0 el=ice tall=1.2
Frost Lotus Spirit, Frost Wight, Cold Shade of the Peaks, Grave-Chill Spirit | @hoarfrost-spirit
Rime-Thurs, Hrimthurs | @frost-giant
Fog Wraith, Sea Mist, Fogbank Spirit | =ghost skin=#d0d8dc fur=#a8b4bc glow=#ffffff el=water
Thunder Sprite | @spark-mote
Storm Wight, Squall Spirit, Lightning Tribulation Spirit, Ion Spirit, Thunder Spirit | @thunder-spirit
Thor's Wrath, Ninefold Tribulation, Blackout Storm | @thunder-spirit size=large
Raijū | =fox skin=#4a6ac0 fur=#c8e0ff inner=#fff4b0 dark=#2a3a7a el=lightning size=medium
Thunder Dokkaebi, Thunder Oni | executioner:oni skin=#5a76a8 hair=#f0e080 el=lightning
Raijin's Drum, Storm God's Drum | =drums el=lightning size=medium
Dust Djinn | @djinni skin=#c8a070 fur=#b08850 inner=#f0e0b8
Sand Devil, Simoom | =flamebody skin=#c8a06a fur=#9a7444 glow=#f0d8a0 dark=#5a4028 el=wind
Hurricane Spirit, Hurakan's Eye | @air-elemental size=large
Grid Ghost, Hull Echo, Zero-Day Ghost | @static-ghost
Plasma Mote | @spark-mote skin=#b060ff fur=#60c0ff
Pine Wisp, Bamboo Wisp, Creeper Wisp, Ivy Haunt | @sapling-mote
Overgrowth Spirit | @briarheart-spirit
Greenwood Matron, Spring-Emperor Grove | @dryad tall=1.12
Overgrown City | @elderbough-colossus size=huge
Clay Sprite, Cellar Clod, Dust Wisp, Pebble Mote | @pebble-mote
Jangseung Post, Jangseung Guardian | =totem size=medium
Nurikabe | =wall el=earth size=medium
Sansin's Stone, Mountain Kami, Five-Peaks Ancestor | =golem skin=#7a8068 fur=#5a6a48 glow=#c8e090 el=earth size=large
Yellow Loess Spirit, Foundation Spirit, Rubble Spirit | @bedrock-spirit
Fault-Line Saint | @earth-elemental
Kappa | brigand:turtlefolk off=dao,facecloth skin=#6a9a5c
Umibōzu | =seamonk el=water size=huge
Sea Kami, Four-Seas Sovereign, Drowned Coast, Wishing-Well Sovereign, Wishing-Well Warden | @water-elemental size=large
Mulgwisin | ghostmaid skin=#a8c0bc hair=#16201e top=#c8dcd4 bottom=#9ab8b0 el=water
River Dragon's Maid, Dragon King's Herald, Nix, Näck, Rán's Daughter, Siren, Sea Siren, Calypso's Herald | @merfolk el=water
Marid Sprite, Marid | @djinni skin=#3a80b8 fur=#2c68a8 inner=#a0e8ff el=water
King of the Marids | @djinni skin=#2c5c9c fur=#1c4478 inner=#c0f0ff tall=1.45 el=water
Spring Sprite, Storm-Drain Wisp, Runoff Wisp | @dew-mote
Black River Spirit, Drowned Spirit, Floodwater Spirit | @undertow-spirit
Sword Spirit, Four Tigers Blade, Spirit of the Royal Sword, Tsukumogami Blade, Sword Kami | =blade el=physical
Haunted Armour | samurai:construct skin=#3a3444 glow=#a080ff
Bronze Bell Sprite, Chrome Gremlin, Rust Wisp | @filing-mote
Thousand-Edge Spirit, Razorwire Ghost, Scrapstorm Spirit | @swordsong-spirit
White Gold Sovereign, Foundry Saint | @anvil-colossus
Kamaitachi | =weasel el=wind size=medium
Wind Dokkaebi, Wind Oni | executioner:oni skin=#7aa088 hair=#e8f0e8 el=wind
Whirlwind Sprite, Willow-Wind Sprite, Draught Haunt, Vent Mote | @breeze-mote
Yeongdeung Halmang, Nine-Gale Spirit, Decompression Spirit | @galeborn-spirit
Fūjin's Breath, Heaven-Sweeping Wind | @air-elemental size=large
Gumiho Kit, Kitsune, Nogitsune, Fox Spirit, Silver Fox | =fox
Silver Fox Spirit | =fox skin=#b8bcc8 fur=#5a5e6c inner=#f0f2f8
Gumiho, Thousand-Year Gumiho, Nine-Tailed Fox, Ninefold Fox | =ninetails el=fire size=medium
Troll, Mountain Troll | @troll
Jötunn | @frost-giant skin=#8a98a0 hair=#c8703a
Div, Shaitan | @barbed-devil
Sea Devil, Davy Jones's Fiend | tribalwarrior:sharkfolk skin=#3a5a5c wide=1.3 tall=1.12
Duppy | =ghost skin=#c8d0b8 fur=#8a947c glow=#f0c040 el=necrotic
Contract Imp | @imp
Crossroads Duke, Bargain Fiend | @sulfur-duke skin=#8a2c30 hair=#1e1a20
Lindworm, Níðhöggr's Kin | =wyvern skin=#4a5a44 fur=#2c3a2c inner=#b8b890 el=poison size=large
Fire Drake, Dragon of the Ash Mountains, Crater Wyrm | =dragon size=huge
Hatchling Drake | =drake
Desert Wyrm, Sand Dragon | =dragon skin=#c89a5c fur=#8a6434 inner=#f0e0b8 size=large
Crag Drake | =wyvern skin=#8a7050 fur=#c8a870 size=large
Sea Drake | =plesiosaur size=large
Kraken Spawn | @octopus size=medium
Kraken | @kraken size=gargantuan
Scorch Lizard, Kiln Lizard | =lizard skin=#8a3c24 fur=#e8702a inner=#f0c080 el=fire size=medium
Dokkaebi, Club Dokkaebi, Dokkaebi King | thug:oni skin=#4a7a9c
Fire Dokkaebi | thug:oni skin=#c85a30 hair=#f0a040 el=fire
Oni, Red Oni | ogrekin:oni skin=#b8402c hair=#2c2024 fur=#c89038 inner=#3a2c22 off=sashrope wide=1.35 tall=1.15
Oni Lord of Ōeyama | executioner:oni skin=#a83020 wide=1.45 tall=1.3
Giant of the Brass City | @fire-giant skin=#b08440 metal=#c89a4c hair=#3a2c20
Hill Sleeper, Under-Bridge Lout, Tunnel Brute | @ogre
Lumbering Mutant, Ruin Brute | thug:mutant wide=1.5 tall=1.25
Ruin Colossus, Rubble Giant | @rubble-giant size=large
Titan-Born, Gravity Brute, Heavyworlder | berserker:giantkin off=greataxe,pelt,harness
Thrall | @pale-thrall
Night Courtier | @blood-courtier
Elder of the Court | @vampire
Jade Guardian Lion, Stone Haetae, Temple Guardian Statue | =guardlion
Haechi of the Palace | =guardlion skin=#4a7a9c fur=#2c4a6a inner=#f0d890 size=large
Niō Guardian, Bronze Arhat | @bronze-warder skin=#a8743c
Wooden Training Dummy, Wooden Sparring Man | =dummy
Riot Mech, War Machine Relic | @war-frame
Tower Sentinel, Old-World Sentry | @service-frame
Junk Rotor, Old-War Drone, Backyard Buzzer, Watchlist Drone, Stray Police Drone, Quarantine Drone | =drone
Sky-Warden Relic, Cordon Warden | @halo-overseer
Doorframe Gun, Citadel Gunwall, Scrap Turret, Bunker Gun, Fortress Battery | =turret
Lucky Cat, Lucky Stray Cat | =cat skin=#f0ece4 fur=#d8803a inner=#ffffff
Tanuki Trickster, Thousand-Year Tanuki | =badger skin=#8a6c4c fur=#2e2420 inner=#d8c8a8
Fortune Sprite, Silver Sprite, Doubloon Sprite, Lamp Sprite, Dokkaebi Club Sprite, Magic Bangmangi | =mote skin=#f0c850 fur=#c8902c glow=#fff4c0 dark=#5a3c10
Lamp Jinn | @djinni
Jinn of the Golden Lamp | @djinni skin=#d8a840 fur=#c89030 inner=#fff0c0 tall=1.35
Hacksilver Hoard Spirit, Hoard of Andvari, Aztec Gold Spirit | =idol skin=#d8a83c metal=#8a7a5c
Cursed Coin Swarm | =shards skin=#d8a83c glow=#fff0a0
Andvari's Pike | =fish skin=#8a9a5c fur=#c8a04c size=medium
Qi-Pearl Hopper, Qi-Pearl Leaper, Thousand-Year Qi Pearl | @qi-pearl-hopper
Sterling Stag, White Stag of the Ruins | =deer skin=#e0e4ea fur=#b8bcc8 inner=#ffffff
Moth of Old Secrets | @lore-moth size=medium
Glow Grub | =larva skin=#a8e070 inner=#e8ffc0
Glow Matriarch, Glow Hopper | =frog skin=#58a850 fur=#3a7a3c inner=#e0ffa8
Gold Toad, Koban Toad, Gold-Ryō Toad, Golden Toad of Fortune | =frog skin=#d8a83c fur=#a87a24 inner=#fff0b8
Silver Toad, Silver-Ingot Toad | =frog skin=#b0b8c4 fur=#808a98 inner=#f0f4f8
Treasure Scarab, Golden Scarab, Scarab of Sulaiman, Scrap-Gold Beetle, Brass Beetle, Reactor-Gold Beetle | =beetle skin=#c8963a fur=#a87428 glow=#fff0a0 dark=#4a3414
Treasure Crab, Gold-Shell Crab, Cursed Treasure Crab | =crab skin=#d8a83c fur=#a87428 inner=#f8e8b0
Coin-Hoarding Magpie, Jackpot Magpie, Kingpin's Magpie, Shiny-Thief Magpie, Vault Magpie | =raven skin=#24242c fur=#3a5a7a inner=#f4f4f4
Ore Tick, Platinum Tick, Iridium Tick | @ore-tick
Crater Colossus | @rubble-giant skin=#5a4a44 fur=#3a2e2c glow=#ff7a30 size=large
Junkyard Colossus | @scrap-hulk size=large
Solar Wind Colossus, Corona Colossus | @pyre-colossus skin=#8a3a1c fur=#ffb840 glow=#fff0a0
Heaven-Shaking Yaksha, Mountain Yaksha | executioner:oni skin=#5a8a7a wide=1.45 tall=1.3
Bronze-Skin Brute | brigand:giantkin skin=#b07a48 off=dao,facecloth wide=1.35
Hill Lout | @ogre
Cyclops | ogrekin:cyclopean skin=#b98a66 hair=#3a2c24 fur=#6a4a34 inner=#a08a68 bald=1 wide=1.3 tall=1.3 size=large
Dragon | =dragon size=huge
Animated Chain | =chain
Animated Rope | =rope
Golem | =claygolem
Scrap Hulk | @scrap-hulk
Succubus/Incubus, Succubus, Incubus | @succubusincubus
Donkey | =donkey
Frog | =frog tall=.7
Toad | =frog skin=#7a6a48 fur=#5a4a34
Dog, Hound | =dog
Cow, Ox | =bull skin=#8a5a3c fur=#5a3826
Sheep | =ram
Pig, Hog | =boar skin=#d8a898 fur=#c08c7c inner=#f0d0c4
Fox | =fox
Hare, Rabbit | =hare
Squirrel | =squirrel
Leopard | =leopard
Fly, Giant Fly, Ebony Fly | =fly
Animated object, Enchanted object, Object | =mimic
Arcane hand | =hand size=large
Dancing sword | =blade
Flying carpet | =carpet
Flying broom | =broom
Floating whip, Rope of Entanglement | =rope
Enormous bird | =eagle skin=#f0ece4 fur=#c8c0b4 inner=#ffffff size=large
Giant goat | @giant-goat
Sea Horse | =seahorse tall=.7
Shrieker | =mushroom skin=#a87ab0 fur=#7a5088
Animated tree | =tree size=huge
Phantom steed | =horse skin=#b8c8dc fur=#8aa0c0 inner=#e0ecf8 dark=#4a5a78 size=large
Mastiff | =dog skin=#b08a5c fur=#8a6844 inner=#e0d0b8 wide=1.15
[modern_day]
Hedge Healer, Order Chaplain, First Aider, Paramedic, Trauma Surgeon, Camp Medic, Safe-Zone Doctor, Cure-Seeker | medic
Walker | deadcoat:revenant
Runner, Screamer | deadtee:revenant skin=#a8a490
Bloater, Swollen Infected | deadbloat:revenant skin=#a3ad72 wide=1.6 tall=1.06
Hulking Infected, Juggernaut Infected | deadhulk:revenant skin=#8a9272 wide=1.5 tall=1.25
Riot-Gear Walker, Armoured Dead | deadriot:revenant
Cat Burglar | robber
Rot Preacher, Prophet of the Turning, Pilgrim of the Dead | deadpreacher
Mugger, Looter, Purse-Snatcher | punk
Brawler, Street Fighter, Hired Muscle, Camp Bruiser | enforcer off=pistol
Night Watchman, Order Warden, Security Guard, Safe-Zone Guard, Safe-Zone Marshal | gunner
Order Bastion | riotcop
Order Executioner | enforcer
Coven Witch, Coven Matriarch | mage
Hunter Initiate, Silver Shooter, Order Marksman, Silver-Knuckle Hunter | gunner
Grave Hierophant, Night Court Hierarch | cultfanatic
[the_1920s]
Second-Story Ghost | gunman
Deputy, Town Marshal, U.S. Marshal, Stage Payroll Guard | lawman
Sawbones, Army Surgeon, Mob Doctor | hood off=bat
Gang Lieutenant | gunslinger
Prize Fighter, Ring Champion, Saloon Brawler, Bare-Knuckle Champion | hood off=bat
Telegraph Runner, Pony Express Rider, Strongbox Courier, Payroll Courier, Bank Messenger, Wire Man's Runner, Ledger Runner | rifleman off=rifle
[cyberpunk]
Street Medic, Chop Clinic Surgeon, Black-Clinic Chief | medic top=#3a3e50 accent=#42e8c8
Ghost Fixer, Ripcord Kid, Chopshop Cutter | netblade
Chrome Brawler, Razor Enforcer, Pit Boxer, Wired Fighter, Reflex Champion | chromebrute
Chrome Cultist, Firmware Preacher, Uplink Prophet | netblade
Cred-Chip Courier, Black-Card Courier, Vault Key Courier | ganger off=pipe
[space_opera]
Hired Gun, Boarding Cutter, Dock Thief, Corsair Cutter, Void Corsair | pirate
Void Cultist, Null Preacher, Starless Hierarch, Psi Cadet, Void Adept, Rift Magister | voidblade
Corpsman, Combat Medic, Fleet Surgeon, Deck Officer, Squad Leader | trooper
[post_apocalyptic]
Hold Guard, Wall Keeper, Gate Captain of the Hold | raider
Lightning Priest, Arc Welder | scrapgunner glow=#80c0ff
Ash Cultist, Cinder Preacher, Last-Fire Prophet | waster
[wuxia_xianxia]
Escort Agency Guard | imperial
Mountain Bandit, Highway Bandit, Black Wind Robber, Greenwood Thief, Chief of the Greenwood | brigand
Shinobi Thief, Masked Night-Thief | blackninja
Hired Blade, Blood Saber, Saber Tyrant | swordmaster
Rōnin, Sword Demon | ronin
Musa Swordsman, Hwando Master, Sword Saint of Joseon | musa
Ashigaru, Gate Guard, Village Archer | ashigaru
Samurai Retainer, Castle Guard Captain, Samurai Captain, Daimyō's General | samurai
Palace Guard, Captain of the Royal Guard, Military Officer, Provincial Commander | imperial
Ashigaru Archer, Mounted Archer, Horn-Bow Archer, Master of the Gakgung, Hundred-Step Archer | easternarcher
Teppō Gunner | ashigaru off=spear add=extra:hunting held=gun
Iron Shirt Monk, Golden Bell Abbot, Heretic Monk, Yamabushi Heretic, Cult Abbot, Fallen Priest, Heresiarch of the Mountain | warriormonk
Onmyōji Apprentice, Onmyōji, Court Onmyōji, Black Sorcerer, Thunder Seal Master, Cloud-Riding Elder | onmyoji
Mudang Apprentice, Mudang, Great Mudang | mudang
Herb Doctor, Uinyeo Physician, Royal Physician, Temple Physician, Court Physician, Sect Physician, Divine Physician | onmyoji off=orbstaff top=#5a7a5c
Drum Bearer, Gong Master, Sect Herald | imperial
Sumō Wrestler, Ōzeki, Yokozuna, Ssireum Wrestler, Village Champion, Cheonha Jangsa | sumo
[high_fantasy]
Battle Priest, Support Priest | priest
Nature Priest | druid
Cryomancer | mage top=#3a6a9c accent=#d8ecf8 glow=#a0e0ff
Pyromancer | mage top=#8a2c24 accent=#e8a040 glow=#ff8a30
Enchanter | mage top=#6a3a7c accent=#f0b0d8 glow=#f090e0
Necromancer | cultfanatic glow=#70f0a0
Raider, Viking Raider, Húskarl, Shield-Thane, Hersir, Shield-Wall Chief | viking
Sea-King, Jarl, Jarl's Champion | jarl
Skógarmaðr, Wolf-Head of the Wilds, Javelin Thrower | tribalwarrior
Thrall Brute, Wrestler, Glíma Champion, Pehlwan, Champion Wrestler, Dock Brute, Bosun Brute, Bare-Knuckle Champion, Tavern Brawler, Deckhand Brawler | wrestler
Berserker, Úlfheðinn, Berserker Chief | berserker
Seiðr Adept, Völva, Galdr Master, Herb Woman, Wise Woman | druid
Níðing Cultist, Blood Godi, Loki's Priest | cultfanatic
Thief of Baghdad, Desert Raider, Prince of Thieves, Bazaar Bruiser | desertblade
Mamluk, Janissary, Emir's Champion, Palace Eunuch Guard, Captain of the Guard, Sheikh, Emir, Sultan's General | mamluk
Desert Archer, Horse Archer, Master Bowman | desertblade off=scimitar add=extra:bow,extra:quiver held=bow
Sorcerer, Magus of the Brass City, Grand Vizier, Hakim, Herbalist, High Priest of the Idol, Jinn-Worshipper | vizier
Pirate, Buccaneer, Smuggler, Pressganger, Ship's Mate Medic, Ship's Surgeon | buccaneer
Pirate Captain, Smuggler King, Pirate Lord, First Mate, Quartermaster, Fort Commander, Fleet Surgeon | banditcaptain
Marine, Fort Soldier, Musketeer, Sharp-Eye Gunner, Master Gunner | musketeer
Hedge Obeah, Bokor, Sea Witch, Voodoo Priest, Tide-Cult High Priest | druid top=#4a3a5c accent=#3a8a8a glow=#60f0d0
`;
