// What a card says somebody looks like, as the parts their 3D figure is made of (lib/hd2d/folk3d). A party member whose
// card has no sprite was a stranger in the setting's clothes: a medic in a grey hoodie walked about in a black suit
// (Sonnet modern playtest, 2026-12-23). Only what the words say plainly is read; the rest stays made from the name.

import {
  WORLD_ANIMAL_FIGURES,
  worldBeastFigure,
  worldAnimalDoing,
  worldAnimalFigure,
  worldAnimalTold,
  worldFigurePeoples,
} from "@marinara-engine/shared";
import { PLAIN_BEASTS } from "./plain-beasts";
import { unarmedWorld } from "./unarmed-world";

export interface FigureLook {
  /** Nobody a human figure can stand for, by their maker's word (a dragon, a voice): none is drawn. */
  none?: boolean;
  /** The colours of the group they serve (shared group-colors.ts); a mark is only a sash. */
  colours?: { main: string; second: string; mark?: boolean; full?: boolean };
  /** The colours the player gave this one's own gear, by the figure's slots. */
  gear?: Record<string, string>;
  /** The name their face, hair and build are made from, for somebody the story knew by another one before. */
  as?: string;
  /** Somebody of the town, in its everyday clothes, rather than an adventurer. */
  folk?: boolean;
  /** What people they are of, where the words say it outright ("dwarf"): one of lib/hd2d/folk3d/peoples.js. */
  race?: string;
  /** Which animal, for one who is an animal in clothes (`race` "animalfolk"). */
  animal?: string;
  /** An animal and nothing more, on its four legs or its wings (lib/plain-beasts.ts). */
  beast?: string;
  /** The color of its fur or feathers, where the words tell one ("a red squirrel"). */
  furColor?: string;
  /** What they are by their class or their card, for the clothes nothing else is told of. */
  calling?: "fighter" | "scout" | "priest" | "mage" | "druid";
  /** Works at a forge. */
  smith?: boolean;
  fem?: boolean;
  /** Carries no weapon, whatever the words or the trade say: somebody of a cozy world. */
  unarmed?: boolean;
  kid?: boolean;
  /** In their teens. */
  young?: boolean;
  old?: boolean;
  /** Past their youth and not yet old: lines in the face, and grey in hair of no told colour. */
  mature?: boolean;
  build?: "huge" | "strong" | "curvy" | "wide" | "slim";
  height?: "tall" | "short" | "small";
  hair?: string;
  hairColor?: string;
  /** A second colour in the hair: a dyed streak, highlights or tips. */
  hairStreak?: string;
  /** What is worn below a vest or an open jacket. */
  underColor?: string;
  beard?: string;
  top?: string;
  topColor?: string;
  /** The colour of the panels, stripes and trim on what they wear. */
  trimColor?: string;
  /** The tabard or stole down the front of a robe; a tie or a scarf. */
  /** A cloak's colour, and a shawl's over other clothes. */
  cloakColor?: string;
  wrapColor?: string;
  apronColor?: string;
  frontColor?: string;
  /** What goes round the waist or over the shoulder in a colour of its own. */
  belt?: string;
  beltColor?: string;
  bottom?: string;
  bottomColor?: string;
  shoeColor?: string;
  hat?: string;
  hatColor?: string;
  extras?: string[];
  /** The weapon they carry. */
  arm?: string;
  skin?: string;
  eyes?: string;
  /** A scar or the like on their face. */
  mark?: string;
}

/** A weapon by its name, and the kind of Classic weapon it is. */
export interface EquippedWeapon {
  name: string;
  kind?: string;
  /** Nobody chose it: something in their bag, or the first weapon of their class. The one they are told with goes before it. */
  spare?: boolean;
}

const CLOTH: ReadonlyArray<readonly [RegExp, string]> = [
  [/\brust(?:y|[ -](?:red|brown|colou?red))?\b/, "#8f4a34"],
  [/\b(?:gr[ae]y-blue|blue-gr[ae]y|slate|slate blue)\b/, "#5c7088"],
  [/\b(?:indigo)\b/, "#34406e"],
  [/\b(?:navy|dark blue|midnight blue)\b/, "#2c3a5e"],
  [/\b(?:light blue|sky blue|pale blue|powder blue|(?:pale|light) azure)\b/, "#8ab0d0"],
  [/\bazure\b/, "#4f8ab8"],
  [/\b(?:jade|sea[ -]green|celadon)\b/, "#5f9a80"],
  [/\b(?:blue|denim|sapphire|cobalt)\b/, "#40618f"],
  [/\b(?:teal|turquoise|cyan)\b/, "#2f7a80"],
  [/\b(?:dark green|forest green|emerald|olive)\b/, "#3f5a3c"],
  [/\b(?:green|sage|khaki green)\b/, "#5a8458"],
  [/\b(?:burgundy|maroon|wine|dark red|crimson)\b/, "#7a2a36"],
  [/\b(?:red|scarlet)\b/, "#b03a34"],
  [/\b(?:pink|rose)\b/, "#d88aa4"],
  [/\b(?:lilac|mauve|(?:pale|light) (?:purple|violet)|lavender)\b/, "#a890c4"],
  [/\b(?:purple|violet|plum)\b/, "#6c4a8a"],
  [/\b(?:orange|rust)\b/, "#c46a34"],
  [/\b(?:bright|lemon|canary) yellow\b/, "#e6c238"],
  [/\b(?:yellow|mustard|gold|golden)\b/, "#d0a040"],
  [/\b(?:tan|beige|camel|khaki|sand)\b/, "#b49a70"],
  [/\b(?:bronze|brass|copper)\b/, "#a87a40"],
  [/\b(?:brown|leather|chestnut)\b/, "#6a4a34"],
  [/\b(?:charcoal|dark gr[ae]y)\b/, "#44444c"],
  [/\b(?:gr[ae]y|silver)\b/, "#8a8a90"],
  [/\b(?:white|cream|ivory)\b/, "#e6e2d8"],
  [/\b(?:black|dark)\b/, "#2a2a30"],
];
const FUR: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:red|russet|ginger|rust\w*|copper|orange)\b/, "#b4603a"],
  [/\b(?:gr[ae]y|silver)\b/, "#8a8486"],
  [/\b(?:black|dark)\b/, "#3a3638"],
  [/\b(?:white|snowy|cream)\b/, "#e8e2d8"],
  [/\b(?:gold(?:en)?|sandy|tan|fawn)\b/, "#c8904a"],
  [/\b(?:brown|chestnut)\b/, "#7a5238"],
];
const HAIR: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:silver(?:y)?|ice|icy|pale|light)[ -]blue\b/, "#9fb4d0"],
  [/\b(?:strawberry[ -]blond\w*|ginger|copper|auburn|red|orange)\b/, "#a5522c"],
  [/\b(?:platinum|white|snowy)\b/, "#e8e4da"],
  [/\b(?:iron|dark|steel|slate)[ -]gr[ae]y\b/, "#76767c"],
  [/\b(?:gr[ae]y|silver|gr[ae]ying|salt[ -]and[ -]pepper|steel)\b/, "#a8a4a4"],
  [/\b(?:platinum|ash|white|pale)[- ]{1,2}blond\w*|\bplatinum\b/, "#e6d8b4"],
  [/\b(?:blond\w*|gold(?:en)?|honey|sandy|flaxen|straw)\b/, "#d8b060"],
  [/\b(?:light brown|mousy|chestnut|caramel)\b/, "#7e4e2e"],
  [/\b(?:brown|brunette|chocolate)\b/, "#5a3a28"],
  [/\b(?:black|raven|jet|ebony|dark)\b/, "#2c2630"],
  [/\bpink\b/, "#d8709a"],
  [/\b(?:purple|violet)\b/, "#6a4ac0"],
  [/\bblue\b/, "#3a62b0"],
  [/\b(?:teal|turquoise|cyan|aqua)\b/, "#23989c"],
  [/\bgreen\b/, "#2f9c5c"],
];
/** A streak is a dyed one: its red is a red, not a redhead's. */
const DYE: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:red|crimson|scarlet)\b/, "#c02c3a"],
  [/\b(?:orange|copper)\b/, "#e07a30"],
  [/\b(?:yellow|gold|golden|blonde?)\b/, "#e8c050"],
  [/\b(?:violet|purple|lavender)\b/, "#8a4ae0"],
  [/\b(?:magenta|pink)\b/, "#e85aa8"],
  [/\b(?:cyan|teal|turquoise)\b/, "#30b8c0"],
  ...HAIR,
];
const STREAK =
  /\b(?:streaked|shot(?: through)?|threaded|touched|going|run through) with (?:\w+ )?(?:gr[ae]y|white|silver)\b|\bstreaks? of \w+(?: \w+)? (?:hair|in (?:his|her|their))\b|\b(?:streaks?|highlights)\b(?! of (?:light|blood|grease|dirt|oil|paint|soot))|\b(?:dyed|bleached|coloured|colored) (?:tips|ends)\b/;
const EYES: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bblue\b/, "#4a86c8"],
  [/\b(?:green|jade|emerald)\b/, "#4a9a5c"],
  [/\b(?:hazel|amber|golden|gold|yellow)\b/, "#b0803a"],
  [/\b(?:gr[ae]y|silver|steel)\b/, "#8a96a4"],
  [/\b(?:brown|dark|black|chestnut)\b/, "#5a3a28"],
  [/\b(?:violet|purple)\b/, "#8058b8"],
  [/\b(?:red|crimson)\b/, "#b03038"],
];
const SKIN: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:ebony|very dark|deep brown|dark brown) (?:skin|complexion)|\bebony[- ]skinned/, "#553c32"],
  [/\b(?:dark|black) (?:skin|complexion)|\bdark[- ]skinned|\bblack (?:man|woman|guy|girl)\b/, "#6f4e3e"],
  [/\blight brown skin|\blight olive skin/, "#e3b08a"],
  [/\bbrown (?:skin|complexion)|\bbrown[- ]skinned/, "#91664c"],
  [/\bbronzed? skin/, "#b87b52"],
  [
    /\b(?:tan|tanned|olive|bronze|bronzed|sun-?tanned|copper) (?:skin|complexion)|\b(?:tan|olive|bronze)[- ]skinned/,
    "#d39a70",
  ],
  [/\b(?:pale|fair|porcelain|ivory|light) (?:skin|complexion)|\b(?:pale|fair|light)[- ]skinned/, "#f6d3b4"],
];
/** Tops first, so a "leather jacket" is a jacket before "leather" is a color; a dress brings its own skirt. */
const HABIT =
  /\b(?:in|wears?|wearing|undyed|(?:monk|nun|friar)'?s|black|brown|gr[ae]y|white|dark|plain|coarse|wool(?:en)?) (?:[\w-]+ ){0,3}habit\b(?! of\b)|\b(?:cassock|soutane|scapular)\b/;
const TOPS: ReadonlyArray<readonly [RegExp, string, string?]> = [
  [/\bhood(?:ie|ed sweatshirt)\b/, "hoodie"],
  [/\bflannel\b/, "flannel"],
  [/(?<!\bnew )\bjersey\b(?! (?:dress|skirt|city))/, "tee"],
  [/\bthree[- ]piece\b/, "threepiece"],
  [/\b(?:rain ?coat|slicker|mackintosh|oilskins?(?! cloak))\b/, "raincoat"],
  [/\btrench ?coat\b/, "trench"],
  [/\bfur coat\b/, "furcoat"],
  [/\b(?:pea ?coat|pea jacket|reefer jacket)\b/, "peacoat"],
  [/\b(?:puffer|puffy|down|quilted|padded) (?:vest|gilet)\b|\bgilet\b/, "puffervest"],
  [/\b(?:puffer|parka|down jacket)\b/, "puffer"],
  [/\b(?:bomber|leather jacket|denim jacket|varsity jacket|motorcycle jacket|biker jacket)\b/, "bomber"],
  [/\b(?:chain ?mail|hauberk)\b/, "mail"],
  [
    /\b(?:plate armou?r|full plate|(?:gr[ae]y|steel|black|white|silver|polished|heavy|dented|battered|in) plate)\b/,
    "plate",
  ],
  [/\b(?:breastplate|cuirass)\b/, "cuirass"],
  [/\bleather armou?r\b/, "leatherarmor"],
  [/\b(?:gambeson|arming (?:coat|jacket|doublet)|aketon|padded (?:coat|jack|jacket|armou?r))\b/, "gambeson"],
  [/\b(?:jumpsuit|coveralls?|overalls|(?:boiler|flight|space|pressure|vacuum|vac) ?suit)\b/, "jumpsuit"],
  [/\b(?:waistcoat)\b/, "waistcoat"],
  [/\b(?:suspenders|braces)\b/, "braces"],
  [/\b(?:turtle-?neck(?:ed)?|roll-?neck|polo-?neck|high-?neck(?:ed)?)\b/, "turtleneck"],
  [/\bcardigan\b/, "cardigan"],
  [/\b(?:sweater|jumper|pullover|sweatshirt)\b/, "sweater"],
  [/\bflapper dress\b/, "flapper", "tassel"],
  // a mourner or a governess shows no bare arms (Sonnet builder playtest, 2026-12-31: "a black mourning dress")
  [
    /\b(?:mourning|widow'?s|modest|sober|prim|severe|plain|simple|long-sleeved?|high-(?:necked|collared)|wool(?:en)?|work|house|day|church)\b(?: [\w-]+){0,2} dress\b|\b(?:mourning (?:clothes|black|weeds)|widow'?s weeds)\b/,
    "soberdress",
  ],
  // what police, soldiers and crews wear; a nurse's or a maid's is a dress of another kind
  [/(?<!\b(?:nurse'?s?|maid'?s?|school|waitress'?s?) )\buniform(?:ed)?\b/, "uniform"],
  [/\b(?:sun ?dress|summer dress)\b/, "sundress", "dressy"],
  [/\b(?:blazer|suit|sports? coat|suit jacket)\b/, "blazer"],
  [/\bdoublet\b/, "doublet"],
  [/\btunic\b/, "tunic"],
  [/\b(?:long ?coat|lab coat|overcoat|duster)\b/, "longcoat"],
  [/\bstriped (?:shirt|top|tee)\b/, "striped"],
  [/\b(?:t-?shirt|tee|tank top)\b/, "tee"],
  [/\bruqun\b/, "ruqun", "qun"],
  [/\b(?:hanfu|changshan|changpao|daopao)\b/, "robe"],
  [/\blamellar\b/, "lamellar"],
  [/\b(?:chain ?mail|mail armou?r)\b/, "mail"],
  [/\bsilks?\b/, "robe"],
  // Plain words, cut to the setting where the figure is made (folk3d/companion.js PLAIN): a wuxia jacket is no bomber.
  [/\brobes?\b(?! of office)/, "robe"],
  // what monks and nuns wear, never a "habit of ..." (Sonnet builder playtest, 2027-01-02: a novice in a merchant's coat)
  [HABIT, "robe"],
  // a desert traveller goes in flowing robes, not the fighter's mail a fantasy companion gets (Pixelforge round 14: Nadira in chain mail)
  [
    /\b(?:kaftan|caftan|thawb|thobe|djellaba|burnous|abaya|desert (?:travell?er|nomad|wanderer|robes?)|bedouin|caravan(?:eer| traveller| traveler)|keffiyeh)\b/,
    "robe",
  ],
  [
    /\b(?:long|evening|ball|floor-length|ankle-length|full-length)\b[^,.;]{0,20}\b(?:dress|gown)\b|\bgown\b/,
    "longdress",
  ],
  [/\bdress\b/, "dress"],
  [/\b(?:jacket|short coat)\b/, "jacket"],
  [/\b(?:coat|greatcoat)\b/, "coat"],
  [/\b(?:vest|jerkin)\b/, "vest"],
  [/\b(?:armou?r)\b/, "armor"],
  [/\b(?:shirt|blouse)\b/, "shirt"],
  [/\ban? (?:(?!on\b|at\b|the\b)[\w-]+ ){1,3}top\b(?! (?:hat|of|floor))/, "shirt"],
  [/\b(?:linens?|homespun)\b(?! (?:closet|sheets?|bandages?|cap|bag|sack)\b)/, "shirt"],
];
/** What is worn over something else, without sleeves and with them. */
const VESTS = /^(?:puffervest|vest|waistcoat|cardigan|peacoat)$/;
const JACKETS = /^(?:bomber|jacket|coat|longcoat|trench|puffer)$/;
const UNDER = /\b(?:t-?shirt|tee|shirt|blouse|sweater|jumper|turtle-?neck|roll-?neck|tunic|hoodie|top)\b/;
const ARMS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:jian|straight sword)\b/, "jian"],
  [/\b(?:dao|sab(?:er|re))\b/, "dao"],
  [/\bkatana\b/, "katana"],
  [/\b(?:greatsword|two-handed sword|claymore|zweihander)\b/, "greatsword"],
  [/\b(?:greataxe|battle ?axe)\b/, "greataxe"],
  [
    /\b(?:spear(?:s?(?:man|woman|maiden))?|halberd(?:ier)?|glaive|polearm|pike(?:man|woman)|(?:a|the|his|her|their|with) (?:long |iron |steel )?pike|lancer?)\b/,
    "spear",
  ],
  [/\bcrossbow(?:man|woman)?\b/, "crossbow"],
  [/\b(?:longbow|shortbow|recurve bow|hunting bow|archer|bow(?:man|woman)|bow and (?:arrows?|quiver))\b/, "bow"],
  // a tool or a toy that shoots is held as a pistol (Genesys playtest, 2026-12-29: a nail-gun man drawn with a maul)
  [
    /\b(?:nail|rivet|staple|flare|stun|dart|bolt|glue|paint ?ball|zip|ray|laser|plasma|needle) ?guns?\b|\b(?:tasers?|blasters?|sidearms?|laser pistols?)\b/,
    "pistol",
  ],
  [/\b(?:shotgun)\b/, "shotgun"],
  [/\b(?:rifle)\b/, "rifle"],
  [/\brevolver\b/, "revolver"],
  [/\b(?:pistol|handgun)\b/, "pistol"],
  [/\b(?:quarterstaff|bo staff|wooden staff|walking staff)\b/, "staff"],
  [/\b(?:(?:war|sledge)[- ]?hammer|maul)\b/, "hammer"],
  [/\bmace\b/, "mace"],
  [/\b(?:daggers?|dirks?|knife|knives)\b/, "dirk"],
  [/\b(?:baseball bat|bat(?:ter)?)\b(?!-)/, "bat"],
  [/\b(?:hatchet|axe|woodcutter|lumberjack|woodsman)\b/, "axe"],
  [/\b(?:cudgel|club|truncheon)\b/, "club"],
  [
    /\b(?:crowbar|t[iy]re iron|(?:lead|iron|steel|metal) pipe|(?:pipe|monkey) wrench|length of (?:pipe|rebar)|(?:iron|steel|brass|metal) (?:bar|rod))\b/,
    "pipe",
  ],
  [/\b(?:cleaver|rebar blade)\b/, "cleaver"],
  [/\b(?:rapier|estoc|cutlass|machete|sword(?:s?man|swoman)?|(?:long|broad|short|arming)[ -]?sword|blade)\b/, "sword"],
];
/** What says that the colours after it are of the clothes ("dresses in grey-blue and indigo"). */
const WEARS = /\b(?:wear(?:s|ing)?|dress(?:ed|es)|clad|clothed|attired|clothes|clothing|garb|outfit|attire)\b/;
const BOTTOMS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bjeans\b/, "jeans"],
  [/\bcargo (?:pants|trousers)\b/, "cargo"],
  [/\bshorts\b/, "shorts"],
  [/\bleggings\b/, "leggings"],
  [/\b(?:chinos|khakis)\b/, "chinos"],
  [/\bpleated skirt\b/, "pleats"],
  [/\bpencil skirt\b/, "pencil"],
  // cut to the setting like trousers
  [/\bskirt\b(?! of (?:\w+ )?(?:cloak|coat|robe|tent|tunic)\b)/, "skirt"],
  [/\bbreeches\b/, "breeches"],
  [/\b(?:slacks|dress pants)\b/, "slacks"],
  // cut to the setting (folk3d/companion.js); somebody out of breath pants too
  [/\btrousers\b|(?<!\b(?:he|she|they) )\bpants\b(?! (?:for|heavily|hard|from)\b)/, "trousers"],
];
const HATS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bflat ?cap\b/, "flatcap"],
  [/\b(?:baseball|ball|trucker|snapback) ?cap\b/, "ballcap"],
  [/\b(?:beanie|knit cap|wool(?:en)? hat)\b/, "beanie"],
  [/\bfedora\b/, "fedora"],
  [/\bcloche\b/, "cloche"],
  [/\bstraw hat\b/, "straw"],
  [/\b(?:wizard'?s? hat|pointed hat|witch'?s? hat)\b/, "wizardhat"],
  [/\btricorne?\b/, "tricorne"],
  [/\bcap\b/, "ballcap"],
  [/\bvisor(?:ed)?\b/, "visor"],
  // a hoodie's own hood hangs down its back, unless it is told to be up
  [
    /\bcowl\b|\bhood\b(?! (?:is )?(?:down|lowered|(?:pushed|thrown|tossed|folded) back))|\bhooded\b(?! (?:[\w-]+ )?(?:sweatshirt|sweater|jumper|jacket|top|parka|anorak|rain ?coat))/,
    "hood",
  ],
  // a ruler's crown, or a thin band of it (never the crown of somebody's head)
  [/\b(?:crown|diadem)\b(?! of (?:his|her|their|the|its) (?:head|skull))/, "crown"],
  [/\b(?:circlet|tiara|coronet)\b/, "circlet"],
  // cut to the setting too
  [/\b(?:gr[ae]y|black|brown|white|green|blue|red|felt|wide-brimmed|old|battered) hats?\b/, "hat"],
  [/\bkettle (?:hat|helm(?:et)?)\b/, "kettle"],
];
/** Somebody's dreadlocks, not what they dread. */
const DREADS =
  /\bdread ?locks\b|\blocs\b|(?<!\b(?:he|she|they|who|and|but|still|that) )\bdreads\b(?! (?:[\w']+ing|the|an?|his|her|their|what|to|every)\b)/;
const HAIRSTYLES: ReadonlyArray<readonly [RegExp, string, string?]> = [
  // [words, style, the style on a man when it is another]
  [/\bbalding\b|\breceding (?:hair|hairline)\b|\bbald (?:spot|patch|crown)\b/, "bald"],
  [
    /\b(?:bald|shave[dn] (?:head|scalp|pate|skull)|(?:head|scalp) (?:is )?(?:clean-)?shave[dn]|(?:clean-)?shave[dn]-headed|nosferatu|(?<!clean-|clean )shaven|hairless)\b(?! (?:face|chin|jaw|cheeks))/,
    "none", // a bare head; "bald" keeps the ring of hair
  ],
  [/\b(?:cropped|shorn) head\b/, "crop"],
  [/\b(?:buzz ?cut|buzzed|crew ?cut)\b/, "buzz"],
  [/\bmohawk(?:ed)?\b/, "mohawk"],
  [/\bundercut\b|\b(?:shave[dn]|faded|buzzed) sides\b|\bsides (?:are )?(?:shave[dn]|faded|buzzed)\b/, "undercut"],
  [/\bafro\b/, "afro"],
  [/\bshort(?:[ ,]+[\w-]+){0,2} (?:dread ?locks|dreads|locs)\b/, "shortlocs"],
  [
    /\blong(?:[ ,]+[\w-]+){0,2} (?:dread ?locks|dreads|locs)\b|\b(?:dread ?locks|dreads|locs)\b[^,]{0,24}\b(?:waist|hips?|back|elbows?|chest)\b/,
    "longlocs",
  ],
  [DREADS, "locs"],
  [/\bcornrows\b/, "cornrows"],
  [/\bbox braids\b/, "boxbraids"],
  [/\b(?:pigtails|twin ?tails)\b/, "twintails"],
  [/\bhair\b[^,.;]{0,16}\b(?:tied|gathered|drawn|pulled|bound|worn) (?:up )?high\b/, "highpony"],
  [/\bhigh pony ?tail\b/, "highpony"],
  [/\blow pony ?tail\b/, "tied"],
  [/\bpony ?tail\b/, "pony"],
  [/\btop ?knot\b/, "topknot"],
  [/\bmessy bun\b/, "messybun"],
  [/\bman ?bun\b/, "manbun"],
  [/\blow bun\b|\bchignon\b/, "lowbun", "manbun"],
  [/\b(?:high|top) bun\b/, "topbun", "topknot"],
  [/\bbun\b|\bhair (?:is )?(?:pinned|piled|wound) (?:up|high)\b/, "bun", "manbun"],
  [/\bbraids\b/, "braids", "underbraids"],
  [/\b(?:braid|braided|plaits?|plaited)\b/, "plait"],
  [
    /\blong\b.*\b(?:finger|marcel)[- ]?wave[sd]?\b|\b(?:finger|marcel)[- ]?waves (?:past|below|down)\b/,
    "wavy",
    "waves",
  ],
  [/\b(?:finger|marcel)[- ]?(?:waves?|waved)\b/, "marcel"],
  [/\b(?:lob|long bob)\b/, "lob"],
  [/\bbob(?:bed)?\b/, "bob"],
  [/\b(?:quiff|pompadour)\b/, "quiff"],
  [/\b(?:swept|combed|brushed)[- ]back\b/, "sweptback"],
  [/\b(?:slicked|slick)\b|\bhair (?:is )?(?:brushed|combed|swept) back\b/, "slick"],
  [/\b(?:short|cropped|tight|tightly)(?: [\w-]+)? (?:curly|curled|curls)\b|\bcoil(?:y|s|ed)\b/, "curls", "coily"],
  [/\b(?:curly|curls|ringlets)\b/, "curls"],
  [/\bwavy\b/, "wavy", "waves"],
  [/\b(?:short|cropped|close-cut)\b/, "bob", "crop"],
  [/\b(?:messy|tousled|unruly|shaggy|scruffy|mop)\b/, "shag", "tousled"],
  [/\b(?:long|flowing|waist-length|shoulder-length)\b/, "long", "tied"],
];
const CLOAK = /\b(?:cloak|cape|mantle)\b/;
const WRAP = /\bshawl\b/;
const EXTRAS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:glasses|spectacles)\b/, "glasses"],
  [/\b(?:eye ?patch|patch over (?:one|an|his|her|their|the) (?:left |right )?eye)\b/, "eyepatch"],
  [/\bscarf\b/, "scarf"],
  [/\bbow[- ]?tie\b/, "bowtie"],
  [/\bpearls?\b(?! (?:grip|handle|button|teeth))/, "pearls"],
  [/\bback ?pack\b/, "backpack"],
  [/\b(?:satchel|messenger bag)\b/, "satchel"],
  [/\bheadphones\b/, "headphones"],
  [/\b(?:first[- ]aid|medical|medic|doctor.?s) (?:kit|bag|box)\b/, "medkit"],
  [/\b(?:briefcase|attache case)\b/, "briefcase"],
  [CLOAK, "cloak"],
  [WRAP, "wrap"],
  [/\b(?:leather|work|smith's|blacksmith's|carpenter's|butcher's) (?:[\w-]+ )?apron\b/, "workapron"],
  [/\bapron\b/, "apron"],
  [/\bshoulder (?:panels?|stripes?|patches|pads?|yoke)\b/, "shoulders"],
];
const MARKS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bscar(?:red|s)?\b[^,.;]{0,24}\b(?:eye|brow)/, "scareye"],
  [/\bscar(?:red|s)?\b[^,.;]{0,24}\b(?:lips?|mouth|chin|jaw)\b/, "scarlip"],
  [/\bscar(?:red|s)?\b[^,.;]{0,24}\bnose\b/, "scarnose"],
  [/\bscar(?:red|s)?\b(?! (?:hands?|arms?|knuckles|back|leg|coat))/, "scarcheek"],
  [/\bfreckle[ds]?\b/, "freckles"],
  [/\bstubbl[ey]\b|\bunshaven\b/, "stubble"],
];
/** People of everyday work, who go in the clothes of the town with no staff or sword in hand... */
const TRADE =
  /\b(?:farmer|trader|crafter|healer|labou?rer|weaver|woodcutter|baker|cook|miller|tailor|seamstress|carpenter|mason|potter|fisher(?:man|woman)?|shepherd|innkeeper|barkeep|clerk|scribe|porter|carter|dockhand|docker|gardener|herder|brewer|butcher|cobbler|laundress|maid|servant|peddler|merchant|shopkeeper|grocer|teacher|midwife|miner|smith|blacksmith|mechanic|engineer|stoker|navvy|digger|driver|waiter|waitress|\w+wife|nurse|secretary|musician|singer)\b/;
const THUG = /\b(?:is an?|^an?) (?:[\w'-]+ ){0,3}(?:thug|bruiser|enforcer|ruffian|goon|henchman|cutthroat)\b/;
/** ...unless they are more than that. */
const ARMED =
  /\b(?:guard|soldier|knight|mercenary|fighter|warrior|hunter|ranger|mage|wizard|sorcer\w+|witch|priest\w*|assassin|sellsword|adventurer)\b/;
const NOT_THEIRS = /\b(?:no|not|never|without|lacks?|used to|hates?|dislikes?)\b/;

/** "A thin young man with a beard": who the first words about somebody say they are. */
const MALE = "man|boy|male|gentleman|fellow|lad|youth|widower";
const WHO = new RegExp(
  `(?:^|[.:;,]\\s*|\\b)an?\\s(?:[\\w'-]+,?\\s){0,5}?(?:(${MALE})|(woman|girl|female|lady|lass|maiden|widow))\\b(?!['’]s)`,
);

/** Things worn beside the clothes proper, with the words about them: "a green hood" doesn't make the shirt green. */
const NOT_CLOTHES =
  /\b(?:(?!(?:and|with|over|under|an?|the|his|her|their)\b)[\w-]+ ){0,3}(?:hood|hat|cap|sash|belt|boots|gloves|scarf)\b(?: of(?: [\w-]+){1,2})?/g;

const count = (text: string, words: RegExp) => text.match(words)?.length ?? 0;
/** The color told last before `noun` (or, for hair and eyes, close after it), within its own clause. */
function coloured(clauses: readonly string[], noun: RegExp, colors: ReadonlyArray<readonly [RegExp, string]>) {
  for (const clause of clauses) {
    const at = clause.match(noun);
    if (!at) continue;
    const before = clause
      .slice(0, at.index)
      .split(/\b(?:and|over|under|with|a|an|her|his|their|the)\b/)
      .at(-1)!;
    // "a hood of green wool"
    const after = clause.slice(at.index! + at[0].length).match(/^ (?:of|dyed) (?:[\w-]+ ?){1,3}/)?.[0] ?? "";
    const whole = `${before} ${at[0]}${after}`;
    // a "bright red leather jacket" is red: leather is brown, and denim blue, only where no colour is told
    const near = colors.some(([words]) => words.test(whole.replace(/\b(?:leather|denim)\b/g, " ")))
      ? whole.replace(/\b(?:leather|denim)\b/g, (word) => " ".repeat(word.length))
      : whole;
    let best: [number, string] | null = null;
    for (const [words, color] of colors) {
      const found = [...near.matchAll(new RegExp(words, "g"))].at(-1);
      // the word nearest the noun wins; of two that end together, the first and more exact ("dark blue")
      if (found && (!best || found.index + found[0].length > best[0])) best = [found.index + found[0].length, color];
    }
    if (best) return best[1];
  }
  return undefined;
}

/** The look a description tells. `about` is the card's appearance, or its description when it has none. `fem`: known from
 *  elsewhere to be a woman's or a man's look, which the words alone may not say ("short dark hair"). */
export function figureLook(about: string | null | undefined, fem?: boolean): FigureLook {
  const text = (about ?? "")
    .slice(0, 4000)
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\*+|_+/g, " ");
  if (!text.trim()) return {};
  const clauses = text
    .split(/[,;:.!?\n()]+/)
    // "in pearls, who keeps a cigarette she never lights": what comes before the part with the "never" still counts
    .map((clause) => {
      const not = clause.search(NOT_THEIRS);
      if (not < 0) return clause;
      return /^(.*)\b(?:and|but|who|which|that)\b/.exec(clause.slice(0, not))?.[1] ?? "";
    })
    .filter((clause) => clause.trim());
  // Only a word that stands by itself ("Dwarf, middle-aged, stocky"): a vampire hunter is no vampire.
  const race = clauses.flatMap((clause) => (/^\s*[\w-]+\s*$/.test(clause) ? worldFigurePeoples(clause) : []))[0];
  const animal = race
    ? undefined
    : (clauses
        .map((clause) =>
          /^\s*(?:[\w'-]+\s+){0,2}[\w-]+\s*$/.test(clause) && !worldAnimalDoing(clause)
            ? worldAnimalFigure(clause)
            : undefined,
        )
        .find(Boolean) ?? worldAnimalTold(text));
  const said = clauses.join(" , ");
  const furColor =
    animal &&
    FUR.find(([words]) => new RegExp(`${words.source}[ -](?:[\\w-]+ )?(?:${animal}|fur(?:red)?)\\b`).test(text))?.[1];
  const look: FigureLook = {
    ...(race ? { race } : {}),
    ...(animal ? { race: "animalfolk", animal } : {}),
    ...(furColor ? { furColor } : {}),
  };
  const she = count(
    text,
    /\b(?:she|her|hers|herself|woman|girl|female|lady|widow|mother|daughter|sister|barmaid|waitress|hostess|[a-z]+woman)\b/g,
  );
  const he = count(
    text,
    /\b(?:he|him|his|himself|man|boy|male|gentleman|father|son|brother|waiter|(?:bar|door|boat|crafts|fire|fisher|guards|hench|horse|mail|noble|police|post|sales|swords|trades|watch|woods|work)man)\b/g,
  );
  // the plain word first, unless all that follows speaks of them otherwise ("in love with a man")
  const who = WHO.exec(text);
  // ...and it settles it where it opens the words about them: "A big man in his sixties. She took him in when..."
  const opens =
    who &&
    !/[.!?]|\b(?:with|of|for|to|by|from|like|loves?|against|he|she|his|her|him|father|mother|brother|sister|husband|wife|son|daughter)\b/.test(
      text.slice(0, who.index + 1),
    );
  if (fem !== undefined) look.fem = fem;
  else if (who && (opens || (who[1] ? she <= he * 2 : he <= she * 2))) look.fem = !who[1];
  else if (she > he * 2) look.fem = true;
  else if (he > she * 2) look.fem = false;
  const age = Number(
    said
      .match(
        /\b(\d{1,3})(?:[ -]years?[ -]old|\s*(?:yo|y\/o)\b)|\bage\s+(\d{1,3})\b|\b(?:man|woman|male|female)\s*,\s*(\d{2})(?=\s*[,.;)]|$)/,
      )
      ?.slice(1)
      .find(Boolean),
  );
  // somebody in their teens has neither a beard nor an old head of hair
  if (
    age
      ? age >= 13 && age < 20
      : /\b(?:teenage[dr]?|(?:young|thin|lanky|skinny) (?:boy|girl|lad|lass)|adolescent|youth)\b/.test(said)
  )
    look.young = true;
  if (age ? age < 13 : /\b(?:little|young) (?:child|boy|girl)\b|\bchild of\b/.test(said)) look.kid = true;
  if (
    age && (age < 45 || age >= 58)
      ? age >= 58
      : // (between them the words may still say it: "59 years old, aged by illness")
        /\b(?:elderly|old (?:man|woman)|old (?:[\w'-]+ )?(?:master|joiner|smith|miller|teacher|carpenter|mason|ferryman|merchant|trader|weaver|baker|cook|innkeeper|guard|servant|fisherman|hunter|butler)|(?<!middle-)aged|white-haired|grizzled|(?:an|the) old(?:er)? (?:lady|gentleman|scholar|monk|nun|priest|master|soldier|sailor|widow|widower|healer|farmer|fisherman|crone|hermit)|(?:sixties|seventies|eighties|nineties)|(?:sixty|seventy|eighty|ninety)(?:-\w+)?(?! (?:miles|gold|coins?|paces|feet|yards|silver|copper|steps)))\b/.test(
          said,
        ) || /^\s*old\b/.test(text)
  )
    look.old = true;
  // told to be younger, nobody has the lined face of an old one of their kind
  else if (age && age < 50) look.old = false;
  if (age && age >= 45 && !look.old) look.mature = true;
  if (
    /\b(?:huge|enormous|gigantic|giant of a|massive|hulking|mountain of a)\b(?! (?:[\w-]+ )?(?:sword|axe|eyes|hat|smile|tail|ears?|paws?|teeth|beard|mustache|moustache|horns|antlers|hands|nose|scarf|pack|backpack|bag))/.test(
      said,
    )
  )
    look.build = "huge";
  else if (
    /\bbig[ ,]+(?:[\w'-]+[ ,]+){0,3}(?:man|woman|fellow|lad|smith|blacksmith|farmer|soldier|guard|warrior|bruiser|thug)\b/.test(
      said,
    ) ||
    /\b(?:burly|broad-shouldered|barrel-chested|(?:thick|bull)[- ]neck(?:ed)?|thick neck|bulky|muscular|muscled|brawny|athletic|well-built)\b/.test(
      said,
    )
  )
    look.build = "strong";
  else if (
    /^\s*(?:(?:an? )?(?:man|woman|person|male|female)\s*,\s*)?(?:(?:[^,]*years old|\d{2})\s*,\s*)?(?:very )?heavy\s*(?:,|$|with\b|and\b|in\b)/.test(
      said,
    ) ||
    /\b(?:heavyset|heavy-set|(?:is|a) (?:very )?heavy (?:man|woman|person|fellow)|stocky|squat|short and square|plump|fat|stout|chubby|portly|overweight|round-bellied|broad(?:[ ,]+[\w-]+)? (?:man|woman|person|fellow|figure|widow|widower))\b/.test(
      said,
    )
  )
    look.build = "wide";
  else if (/\b(?:curvy|curvaceous|voluptuous|hourglass (?:figure|shape)|full-figured)\b/.test(said))
    look.build = "curvy";
  else if (/\b(?:slim|slender|slight|lean|gaunt|thin|skinny|wiry|lanky|petite|willowy)\b/.test(said))
    look.build = "slim";
  if (/\b(?:lanky|towering|tall(?! (?:[\w-]+ ){0,2}(?:boots|hat|staff|mohawk|collar|shield)\b))\b/.test(said))
    look.height = "tall";
  else if (
    /\b(?:small(?:[ ,]+[\w-]+){0,2} (?:man|woman|person|fellow)|short(?:,? (?!hair\b)[\w-]+){0,2} (?:man|woman|person|stature|fellow|figure)|petite|diminutive|short and (?:slim|slight|square|stocky|stout|round|wiry|broad|plump|thin|sturdy|heavyset|muscular|skinny))\b|(?:^|,)\s*short\s*(?:,|$)/.test(
      said,
    )
  )
    look.height = "short";
  // "Small Saboteur": no taller than the thugs beside them
  else if (
    /^\s*(?:(?:an?|the) )?(?:small|little|tiny)\b(?! (?:scar|beard|hat|knife|bag|pack|braid|bun))|\b(?:tiny|knee-high) (?:[\w-]+ )?(?:man|woman|person|fellow|figure|creature)\b|\bsmall (?:figure|creature)\b/.test(
      text,
    )
  )
    look.height = "small";

  const hairClauses = clauses.filter(
    (clause) =>
      /\b(?:hair|haired|bald\w*|nosferatu|braids?|plaits?|curls|pony ?tail|bun|bob|afro|mohawk(?:ed)?|buzz ?cut|undercut|(?<!clean-|clean )shave[dn](?! (?:face|chin|jaw|cheeks))|topknot|(?:cropped|shorn) head|(?:finger|marcel)[- ]?wave[sd]?|blonde?|brunette|redhead)\b/.test(
        clause,
      ) || DREADS.test(clause),
  );
  // "Hair: jet black, short and slicked back, with a ginger moustache.": all of it but the beard is about the hair
  const listed = (/\bhair(?: colou?r| style)?:([^.\n]+)/.exec(text)?.[1] ?? "")
    .split(/[,;]/)
    .filter(
      (clause) =>
        clause.trim() && !NOT_THEIRS.test(clause) && !/\b(?:beard|goatee|m(?:o)?ustach|face|shaved chin)/.test(clause),
    );
  for (const clause of listed) if (!hairClauses.some((each) => each.includes(clause.trim()))) hairClauses.push(clause);
  if (hairClauses.length) {
    const at = hairClauses.join(" , ");
    const style = HAIRSTYLES.find(([words]) => words.test(at));
    if (style) look.hair = look.fem === false && style[2] ? style[2] : style[1];
    // "a flat cap over short grey hair": the hair's own words, not the cap's
    // "a grey-streaked topknot": dark hair with grey in it, on somebody who is not old
    const streaked =
      !look.old &&
      /\b(?:gr[ae]y|silver|white)[ -](?:streaked|flecked|threaded|touched)\b|\b(?:streak(?:s|ed)?|flecks|flecked|threads|shot|touch(?:es)?) (?:of|with) (?:gr[ae]y|silver|white)\b/;
    const greying = streaked && streaked.test(at);
    if (greying) look.hairStreak = "#a8a4a4";
    look.hairColor = /\bredhead/.test(at)
      ? "#a5522c"
      : (coloured(
          greying && streaked ? hairClauses.map((clause) => clause.replace(streaked, " ")) : hairClauses,
          /\bhair(?:ed)?\b|\bbraids?\b|\bplaits?\b|\bcurls\b|\bpony ?tail\b|\bbun\b|\bbob\b|\bafro\b|\blocs\b|\bmohawk(?:ed)?\b|\bundercut\b|\bbuzz ?cut\b|\btopknot\b|\bblonde?\b|\bbrunette\b|(?<=\bsides\b.*)\btop\b/,
          HAIR,
        ) ??
        HAIR.find(([words]) => words.test(listed.join(" , ")))?.[1] ??
        (greying ? "#3a3438" : undefined));
  }
  look.hairStreak = coloured(clauses, STREAK, DYE) ?? look.hairStreak;
  look.eyes = coloured(clauses, /\beyes?\b|\beyed\b/, EYES);
  look.skin = SKIN.find(([words]) => words.test(said))?.[1];
  const beard = [
    [/\b(?:long|flowing|braided) (?:[\w-]+ ){0,2}beard\b|\bbeard\b[^,.;]{0,20}\bbraid/, "long"],
    [/\bgoatee\b/, "goatee"],
    [/\b(?:mustache|moustache|mustachio)(?:s|d|ed)?\b/, "tache"],
    [/\b(?:beard(?:ed)?|whiskered)\b/, "full"],
  ] as const;
  if (look.fem !== true) look.beard = beard.find(([words]) => words.test(said))?.[1];
  if (look.beard && fem === undefined) look.fem = false;
  if (look.beard) {
    look.hairColor ??= coloured(clauses, /\bbeard(?:ed)?\b|\b(?:mustache|moustache)\b/, HAIR);
  }
  look.mark = MARKS.find(([words]) => words.test(said))?.[1];

  // of "a field vest over a hoodie" the vest is what is seen
  const outer = clauses.map((clause) => clause.replace(/\bover (?:an?|the|his|her|their)\b.*$/, "")).join(" , ");
  let top = TOPS.find(([words]) => words.test(outer)) ?? TOPS.find(([words]) => words.test(said));
  // a man's gown is a clerk's or a scholar's robe (Sonnet builder playtest, 2027-01-01: a palace clerk in a white dress)
  if (top?.[1] === "longdress" && look.fem === false && /\bgown\b/.test(said))
    top = TOPS.find(([, part]) => part === "robe") ?? top;
  // a coat with a dress is worn over it, and the dress is what shows below
  const dressed = top && /dress|flapper|gown/.test(top[1]) ? top : undefined;
  // ...and so is a jacket told beside a hoodie
  const jacket =
    top &&
    /^(?:hoodie|flannel|sweater|turtleneck|cardigan|waistcoat|braces|tee|striped)$/.test(top[1]) &&
    TOPS.find(
      ([words, part]) =>
        /^(?:bomber|jacket|coat|longcoat|trench|peacoat|puffer|puffervest|raincoat)$/.test(part) && words.test(outer),
    );
  const under = jacket ? top : undefined;
  if (jacket) top = jacket;
  if (dressed)
    top =
      TOPS.find(
        ([words, part]) => /^(?:coat|longcoat|trench|furcoat|raincoat|jacket)$/.test(part) && words.test(said),
      ) ?? top;
  if (top) {
    look.top = top[1];
    look.topColor = coloured(clauses, top[0], CLOTH);
    // an order's own cloth, where no color is told
    if (top[0] === HABIT) {
      const nun = look.fem === true;
      const undyed = /\bundyed\b/.test(said);
      look.topColor ??= undyed ? "#b9ab92" : nun || /\b(?:cassock|soutane)\b/.test(said) ? "#2a2a30" : "#5c4632";
      look.trimColor = look.topColor;
      look.frontColor = nun ? "#d8d2c4" : look.topColor;
      look.belt ??= "sash";
      look.beltColor ??= "#8a7650";
      // a nun's veil, and a monk's ring of hair
      if (nun) {
        look.hat ??= "hood";
        look.hatColor ??= "#2a2a30";
      } else if (!look.young && /\b(?:monk|friar|abbot|prior|habit)\b/.test(said)) look.hair ??= "bald";
    }
    // "pale azure and white robes": the first color is the cloth's and the second its edges' ("a silver bun and a lilac
    // dress" has one color)
    const pair = clauses
      .map((clause) => clause.slice(0, clause.search(top![0])).match(/((?:[\w-]+ )?[\w-]+) and ((?:[\w-]+ )?[\w-]+) $/))
      .find(Boolean);
    const [first, second] = [1, 2].map(
      (i) => CLOTH.find(([words]) => pair && new RegExp(`(?:${words.source})$`).test(pair[i]!))?.[1],
    );
    if (first && second) {
      look.topColor = first;
      look.trimColor = second;
    }
    if (VESTS.test(top[1]) || JACKETS.test(top[1])) look.underColor = coloured(clauses, under?.[0] ?? UNDER, CLOTH);
    // steel stays steel: the colour is of what is worn below it
    if (top[1] === "cuirass")
      look.topColor = coloured(
        clauses,
        /\b(?:gambeson|arming (?:coat|jacket)|padding|padded|surcoat|tunic|shirt)\b/,
        CLOTH,
      );
    if (top[2]) look.bottom = top[2];
    if (top[1] === "soberdress" && /\b(?:mourning|widow'?s)\b/.test(said)) look.topColor ??= "#2a2a30";
    // a dress of nobody's told cut: a woman past forty wears one with sleeves
    if (top[1] === "dress" && age && age >= 40) look.top = "soberdress";
    if (top[1] === "uniform") {
      const police = /\b(?:police|constable|sheriff|patrol|naval|navy)\b/.test(said);
      if (police) look.topColor ??= "#2c3a5e";
      look.bottomColor = look.topColor;
    }
    // a suit is one cloth
    if (/\bsuit\b/.test(said) && /^(?:suit|blazer|threepiece|waistcoat)$/.test(top[1]))
      look.bottomColor = look.topColor;
    if (dressed && dressed !== top) {
      look.bottom = "underdress";
      look.bottomColor = coloured(clauses, dressed[0], CLOTH);
    }
  }
  // trousers under a robe don't show
  const bottom =
    look.bottom || (look.top === "robe" && /\btrousers|\bbreeches|\bleggings/.test(said))
      ? undefined
      : BOTTOMS.find(([words]) => words.test(said));
  if (bottom) {
    look.bottom = bottom[1];
    look.bottomColor =
      coloured(clauses, bottom[0], CLOTH) ?? look.bottomColor ?? (bottom[1] === "jeans" ? "#40557c" : undefined);
  }
  // the colours of clothes nobody named, or of the ones named without a colour: the first on top, the next below
  if (!look.topColor) {
    const worn = clauses
      .map((clause) => clause.slice(clause.match(WEARS)?.index ?? clause.length))
      .find(Boolean)
      ?.replace(NOT_CLOTHES, "");
    const colors = CLOTH.flatMap(([words, color]) => {
      const found = worn?.match(words);
      return found ? [[found.index!, color, found[0].length] as const] : [];
    }).sort((a, b) => a[0] - b[0] || b[2] - a[2]);
    // of "grey-blue" only the whole, not its "blue"
    const apart = colors.filter(([at], i) => !colors.slice(0, i).some(([from, , length]) => at < from + length));
    look.topColor = apart[0]?.[1];
    if (!look.bottomColor && apart[1]) look.bottomColor = apart[1][1];
  }
  look.trimColor =
    coloured(
      clauses,
      /\b(?:piping|trim|(?:shoulder|side|chest|sleeve) (?:panels?|stripes?|patches)|panels|stripes|accents)\b/,
      CLOTH,
    ) ?? look.trimColor;
  const sash = /\b(?:sash|cummerbund|baldric)\b/;
  if (sash.test(said)) {
    look.beltColor = coloured(clauses, sash, CLOTH);
    look.belt = /\bbaldric\b|\bsash (?:[\w-]+ ){0,2}(?:across|over)\b/.test(said) ? "chestsash" : "sash";
  } else {
    look.beltColor = coloured(clauses, /\bbelt\b/, CLOTH) ?? look.beltColor;
    if (look.beltColor) look.belt = "belt";
  }
  look.frontColor =
    coloured(clauses, /\b(?:tabard|stole|scarf|(?:bow[- ]?|neck)?tie)\b(?! (?:back|up|down))/, CLOTH) ??
    look.frontColor;
  look.shoeColor = coloured(clauses, /\b(?:boots|sandals|shoes|sneakers|trainers)\b/, CLOTH);
  const hat = HATS.find(([words]) => words.test(said));
  if (hat) {
    look.hat = hat[1];
    look.hatColor = coloured(clauses, hat[0], CLOTH);
    // (a crown is gold unless told silver or iron)
    if (/^(?:crown|circlet)$/.test(hat[1]))
      look.hatColor =
        /\b(?:silver|silvered|platinum|iron|steel)\b[^,.;]{0,12}\b(?:crown|diadem|circlet|tiara|coronet)\b/.test(said)
          ? "#c8ccd4"
          : "#d8b050";
  }
  // the cap that goes with it
  else if (look.top === "uniform" && !/\b(?:bare-?headed|hatless|no (?:hat|cap))\b/.test(text)) {
    look.hat = "peaked";
    look.hatColor = look.topColor;
  }
  look.cloakColor = coloured(clauses, CLOAK, CLOTH);
  // a shawl is worn over the other clothes, unless it is all that was told
  if (look.top !== "shawl") look.wrapColor = coloured(clauses, WRAP, CLOTH);
  const extras = EXTRAS.filter(
    ([words, part]) => words.test(said) && part !== look.top && !(part === "wrap" && look.top === "shawl"),
  ).map(([, part]) => part);
  if (look.underColor && JACKETS.test(look.top ?? "") && !dressed)
    extras.push(/coat|trench/.test(look.top!) ? "shirtfront" : "undershirt");
  if (extras.includes("workapron")) extras.splice(extras.indexOf("apron"), 1);
  look.apronColor = coloured(clauses, /\bapron\b/, CLOTH);
  if (extras.length) look.extras = extras;
  look.arm = ARMS.find(([words]) => words.test(said))?.[1];
  // somebody told with a spear or a bow is more than their trade; a smith's hammer or a cook's knife is part of it
  const trade = !look.arm || /^(?:axe|hammer|dirk|club|pipe|staff)$/.test(look.arm);
  if (
    trade &&
    (TRADE.test(said) || /\bapron\b/.test(said)) &&
    !ARMED.test(said) &&
    !/^(?:plate|cuirass|mail|armor|leatherarmor|lamellar)$/.test(look.top ?? "")
  )
    look.folk = true;
  if (/(?<!\b(?:the|of an?|to an?|by an?|for an?) (?:village |local |town )?)\b(?:black)?smith\b(?! ?['’]s)/.test(said))
    look.smith = true;
  // hired muscle goes in leather, not in a gown or a good coat
  if (THUG.test(said)) {
    if (!look.top) Object.assign(look, { top: "vest", topColor: look.topColor ?? "#5a4030" });
    look.build ??= "strong";
  }
  return Object.fromEntries(Object.entries(look).filter(([, value]) => value !== undefined)) as FigureLook;
}

/** What the kinds of Classic weapon look like when their own name says nothing (shared marinara-items.ts). */
const ARM_OF_KIND: Readonly<Record<string, string>> = {
  longblade: "sword",
  greatblade: "greatsword",
  rapier: "sword",
  knife: "dirk",
  stiletto: "dirk",
  spear: "spear",
  pike: "spear",
  mace: "mace",
  maul: "hammer",
  staff: "staff",
  bow: "bow",
  greatbow: "crossbow",
};
/** Where nobody walks about with a pole: a staff or a spear there is a cane or a hook, and stays out of the picture. */
const NO_POLES = new Set(["modern_day", "the_1920s"]);

/** The looks told of somebody of a religious order, in its habit where no clothes are told. */
export function withHabit(role: string | undefined, look: string): string {
  if (!/\b(?:monk|nun|friar|abbot|abbess|prior|prioress|novice)\b/i.test(role ?? "")) return look;
  const said = look.toLowerCase();
  return TOPS.some(([words]) => words.test(said)) ? look : `${look.replace(/[.\s]+$/, "")}, in a monastic habit`;
}

/** Whether a thing by this name is a weapon a figure can hold. */
export const isDrawnWeapon = (name: string) =>
  ARMS.some(([words]) => words.test(name.toLowerCase())) || /\bbow$/iu.test(name);

/** The look with the figure a world's maker chose for somebody ("human", a people or an animal), whatever the words say. */
export function withFigure(look: FigureLook, figure: string | undefined, beast?: string): FigureLook {
  // (one chosen by hand: "beast:dog")
  if (worldBeastFigure(figure)) return withFigure(look, undefined, worldBeastFigure(figure));
  if (!figure && beast && Object.hasOwn(PLAIN_BEASTS, beast)) {
    const { race: _race, animal: _animal, arm: _arm, ...rest } = look;
    return { ...rest, beast };
  }
  if (!figure) return look;
  const { race: _race, animal: _animal, ...rest } = look;
  if (figure === "human") return rest;
  return WORLD_ANIMAL_FIGURES.includes(figure)
    ? { ...rest, race: "animalfolk", animal: figure }
    : { ...rest, race: figure };
}

/** Somebody of a world of animals nobody called one: an animal of theirs, the same for the same name. */
export function withAnimal(look: FigureLook, name: string, animals: readonly string[] | undefined): FigureLook {
  if (!animals?.length || look.race || look.beast || look.none) return look;
  let h = 7;
  for (const c of name.trim().toLowerCase()) h = (Math.imul(h, 31) + c.codePointAt(0)!) >>> 0;
  return { ...look, race: "animalfolk", animal: animals[h % animals.length]! };
}

/** The weapon somebody has equipped, as their figure holds it; undefined when it has no picture. */
function armOf(weapon: EquippedWeapon | undefined, kit: string | null | undefined): string | undefined {
  if (!weapon) return undefined;
  const name = weapon.name.toLowerCase();
  // (a list's plain "Bow"; in a description that word is as often a greeting)
  const arm =
    ARMS.find(([words]) => words.test(name))?.[1] ??
    (/\bbow\b(?! tie)/u.test(name) ? "bow" : ARM_OF_KIND[weapon.kind ?? ""]);
  return (arm === "staff" || arm === "spear") && NO_POLES.has(kit ?? "") ? undefined : arm;
}

/** The look as a query value, short and the same for the same words; "" when nothing was told. What they have equipped
 *  goes before the weapon their card speaks of. */
export function figureLookQuery(
  about: string | FigureLook | null | undefined,
  weapon?: EquippedWeapon,
  kit?: string | null,
): string {
  const told = typeof about === "object" && about ? about : figureLook(about);
  // a smith's hammer comes before whatever lies in the bag or comes with the class
  const arm = weapon?.spare && told.smith && !told.arm ? "hammer" : armOf(weapon, kit);
  const look = { ...told, ...(arm && !(weapon?.spare && told.arm) ? { arm } : {}) };
  if (NO_POLES.has(kit ?? "") && (look.arm === "staff" || look.arm === "spear")) delete look.arm;
  if (unarmedWorld()) {
    delete look.arm;
    look.unarmed = true;
  }
  return Object.keys(look).length ? JSON.stringify(look) : "";
}
