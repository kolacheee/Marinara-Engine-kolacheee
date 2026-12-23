// What a card says somebody looks like, as the parts their 3D figure is made of (lib/hd2d/folk3d). A party member whose
// card has no sprite was a stranger in the setting's clothes: a medic in a grey hoodie walked about in a black suit
// (Sonnet modern playtest, 2026-12-23). Only what the words say plainly is read; the rest stays made from the name.

export interface FigureLook {
  /** Somebody of the town, in its everyday clothes, rather than an adventurer. */
  folk?: boolean;
  fem?: boolean;
  kid?: boolean;
  old?: boolean;
  build?: "wide" | "slim";
  height?: "tall" | "short";
  hair?: string;
  hairColor?: string;
  beard?: string;
  top?: string;
  topColor?: string;
  bottom?: string;
  bottomColor?: string;
  hat?: string;
  hatColor?: string;
  extras?: string[];
  skin?: string;
  eyes?: string;
}

const CLOTH: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:navy|dark blue|midnight blue)\b/, "#2c3a5e"],
  [/\b(?:light blue|sky blue|pale blue|powder blue)\b/, "#8ab0d0"],
  [/\b(?:blue|denim|sapphire|cobalt)\b/, "#40618f"],
  [/\b(?:teal|turquoise|cyan)\b/, "#2f7a80"],
  [/\b(?:dark green|forest green|emerald|olive)\b/, "#3f5a3c"],
  [/\b(?:green|sage|khaki green)\b/, "#5a8458"],
  [/\b(?:burgundy|maroon|wine|dark red|crimson)\b/, "#7a2a36"],
  [/\b(?:red|scarlet)\b/, "#b03a34"],
  [/\b(?:pink|rose)\b/, "#d88aa4"],
  [/\b(?:purple|violet|lavender|plum)\b/, "#6c4a8a"],
  [/\b(?:orange|rust)\b/, "#c46a34"],
  [/\b(?:yellow|mustard|gold|golden)\b/, "#d0a040"],
  [/\b(?:tan|beige|camel|khaki|sand)\b/, "#b49a70"],
  [/\b(?:brown|leather|chestnut)\b/, "#6a4a34"],
  [/\b(?:charcoal|dark gr[ae]y)\b/, "#44444c"],
  [/\b(?:gr[ae]y|silver)\b/, "#8a8a90"],
  [/\b(?:white|cream|ivory)\b/, "#e6e2d8"],
  [/\b(?:black|dark)\b/, "#2a2a30"],
];
const HAIR: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:strawberry[ -]blond\w*|ginger|copper|auburn|red|orange)\b/, "#a5522c"],
  [/\b(?:platinum|white|snowy)\b/, "#e8e4da"],
  [/\b(?:gr[ae]y|silver|gr[ae]ying|salt[ -]and[ -]pepper|steel)\b/, "#a8a4a4"],
  [/\b(?:blond\w*|golden|honey|sandy|flaxen|straw)\b/, "#d8b060"],
  [/\b(?:light brown|mousy|chestnut|caramel)\b/, "#7e4e2e"],
  [/\b(?:brown|brunette|chocolate)\b/, "#5a3a28"],
  [/\b(?:black|raven|jet|ebony|dark)\b/, "#2c2630"],
  [/\bpink\b/, "#d8709a"],
  [/\b(?:purple|violet)\b/, "#6a4ac0"],
  [/\bblue\b/, "#3a62b0"],
  [/\b(?:green|teal)\b/, "#2f9c74"],
];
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
  [/\bbrown (?:skin|complexion)|\bbrown[- ]skinned/, "#91664c"],
  [
    /\b(?:tan|tanned|olive|bronze|bronzed|sun-?tanned|copper) (?:skin|complexion)|\b(?:tan|olive|bronze)[- ]skinned/,
    "#d39a70",
  ],
  [/\b(?:pale|fair|porcelain|ivory|light) (?:skin|complexion)|\b(?:pale|fair|light)[- ]skinned/, "#f6d3b4"],
];
/** Tops first, so a "leather jacket" is a jacket before "leather" is a color; a dress brings its own skirt. */
const TOPS: ReadonlyArray<readonly [RegExp, string, string?]> = [
  [/\bhood(?:ie|ed sweatshirt)\b/, "hoodie"],
  [/\bflannel\b/, "flannel"],
  [/\bthree[- ]piece\b/, "threepiece"],
  [/\btrench ?coat\b/, "trench"],
  [/\bfur coat\b/, "furcoat"],
  [/\b(?:puffer|parka|down jacket)\b/, "puffer"],
  [/\b(?:bomber|leather jacket|denim jacket|varsity jacket|motorcycle jacket|biker jacket)\b/, "bomber"],
  [/\b(?:chain ?mail|hauberk)\b/, "mail"],
  [/\b(?:plate armou?r|full plate|breastplate)\b/, "plate"],
  [/\bleather armou?r\b/, "leatherarmor"],
  [/\b(?:jumpsuit|coveralls?|overalls|boiler suit)\b/, "jumpsuit"],
  [/\b(?:waistcoat)\b/, "waistcoat"],
  [/\b(?:suspenders|braces)\b/, "braces"],
  [/\b(?:sweater|jumper|cardigan|pullover|turtleneck)\b/, "sweater"],
  [/\bflapper dress\b/, "flapper", "tassel"],
  [/\b(?:sun ?dress|summer dress)\b/, "sundress", "dressy"],
  [/\b(?:blazer|suit|sports? coat|suit jacket)\b/, "blazer"],
  [/\bdoublet\b/, "doublet"],
  [/\btunic\b/, "tunic"],
  [/\b(?:long ?coat|lab coat|overcoat|duster)\b/, "longcoat"],
  [/\bstriped (?:shirt|top|tee)\b/, "striped"],
  [/\b(?:t-?shirt|tee|tank top)\b/, "tee"],
];
const BOTTOMS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bjeans\b/, "jeans"],
  [/\bcargo (?:pants|trousers)\b/, "cargo"],
  [/\bshorts\b/, "shorts"],
  [/\bleggings\b/, "leggings"],
  [/\b(?:chinos|khakis)\b/, "chinos"],
  [/\bpleated skirt\b/, "pleats"],
  [/\bpencil skirt\b/, "pencil"],
  [/\bbreeches\b/, "breeches"],
  [/\b(?:slacks|dress pants)\b/, "slacks"],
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
];
const HAIRSTYLES: ReadonlyArray<readonly [RegExp, string, string?]> = [
  // [words, style, the style on a man when it is another]
  [/\b(?:bald(?:ing)?|shaved head|shaven head|hairless)\b/, "bald"],
  [/\b(?:buzz ?cut|buzzed|crew ?cut)\b/, "buzz"],
  [/\bmohawk\b/, "mohawk"],
  [/\bundercut\b/, "undercut"],
  [/\bafro\b/, "afro"],
  [/\b(?:dread ?locks|dreads|locs)\b/, "locs"],
  [/\bcornrows\b/, "cornrows"],
  [/\bbox braids\b/, "boxbraids"],
  [/\b(?:pigtails|twin ?tails)\b/, "twintails"],
  [/\bpony ?tail\b/, "pony"],
  [/\btop ?knot\b/, "topknot"],
  [/\bmessy bun\b/, "messybun"],
  [/\bbun\b/, "bun"],
  [/\b(?:braids?|braided|plaits?|plaited)\b/, "plait"],
  [/\bfinger waves\b/, "marcel"],
  [/\bbob(?:bed)?\b/, "bob"],
  [/\b(?:slicked|slick)\b/, "slick"],
  [/\b(?:curly|curls|ringlets)\b/, "curls"],
  [/\bwavy\b/, "wavy", "waves"],
  [/\b(?:short|cropped|close-cut)\b/, "bob", "crop"],
  [/\b(?:messy|tousled|unruly|shaggy|scruffy)\b/, "tied", "tousled"],
  [/\b(?:long|flowing|waist-length|shoulder-length)\b/, "long", "tied"],
];
const EXTRAS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\b(?:glasses|spectacles)\b/, "glasses"],
  [/\bscarf\b/, "scarf"],
  [/\bback ?pack\b/, "backpack"],
  [/\b(?:satchel|messenger bag)\b/, "satchel"],
  [/\bheadphones\b/, "headphones"],
  [/\b(?:cloak|cape)\b/, "cloak"],
  [/\bapron\b/, "apron"],
];
const NOT_THEIRS = /\b(?:no|not|never|without|lacks?|used to|hates?|dislikes?)\b/;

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
    const near = `${before} ${at[0]}`;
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

/** The look a description tells. `about` is the card's appearance, or its description when it has none. */
export function figureLook(about: string | null | undefined): FigureLook {
  const text = (about ?? "")
    .slice(0, 4000)
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\*+|_+/g, " ");
  if (!text.trim()) return {};
  const clauses = text.split(/[,;:.!?\n()]+/).filter((clause) => clause.trim() && !NOT_THEIRS.test(clause));
  const said = clauses.join(" , ");
  const look: FigureLook = {};
  const she = count(text, /\b(?:she|her|hers|herself|woman|girl|female|lady|mother|daughter|sister)\b/g);
  const he = count(text, /\b(?:he|him|his|himself|man|boy|male|gentleman|father|son|brother)\b/g);
  if (she > he * 2) look.fem = true;
  else if (he > she * 2) look.fem = false;
  const age = Number(
    said
      .match(/\b(\d{1,3})(?:[ -]years?[ -]old|\s*(?:yo|y\/o)\b)|\bage\s+(\d{1,3})\b/)
      ?.slice(1)
      .find(Boolean),
  );
  if (age ? age < 13 : /\b(?:little|young) (?:child|boy|girl)\b|\bchild of\b/.test(said)) look.kid = true;
  if (
    age
      ? age >= 60
      : /\b(?:elderly|old (?:man|woman)|aged|white-haired|grizzled|(?:sixties|seventies|eighties))\b/.test(said) ||
        /^\s*old\b/.test(text)
  )
    look.old = true;
  if (
    /\b(?:heavyset|heavy-set|stocky|burly|broad-shouldered|barrel-chested|plump|fat|stout|bulky|muscular)\b/.test(said)
  )
    look.build = "wide";
  else if (/\b(?:slim|slender|lean|thin|skinny|wiry|lanky|petite|willowy)\b/.test(said)) look.build = "slim";
  if (/\b(?:tall|lanky|towering)\b/.test(said)) look.height = "tall";
  else if (/\b(?:short (?:man|woman|person|stature)|petite|diminutive)\b/.test(said)) look.height = "short";

  const hairClauses = clauses.filter((clause) =>
    /\b(?:hair|haired|bald\w*|braids?|curls|locs|dreads?|pony ?tail|bun|bob|afro|mohawk|buzz ?cut|undercut|shaved head|finger waves|blonde?|brunette|redhead)\b/.test(
      clause,
    ),
  );
  if (hairClauses.length) {
    const at = hairClauses.join(" , ");
    const style = HAIRSTYLES.find(([words]) => words.test(at));
    if (style) look.hair = look.fem === false && style[2] ? style[2] : style[1];
    // "a flat cap over short grey hair": the hair's own words, not the cap's
    look.hairColor = /\bredhead/.test(at)
      ? "#a5522c"
      : (coloured(
          hairClauses,
          /\bhair(?:ed)?\b|\bbraids?\b|\bcurls\b|\bpony ?tail\b|\bbun\b|\bbob\b|\bafro\b|\blocs\b|\bblonde?\b|\bbrunette\b/,
          HAIR,
        ) ?? undefined);
  }
  look.eyes = coloured(clauses, /\beyes?\b|\beyed\b/, EYES);
  look.skin = SKIN.find(([words]) => words.test(said))?.[1];
  const beard = [
    [/\b(?:long|flowing|braided) (?:\w+ )?beard\b/, "long"],
    [/\bgoatee\b/, "goatee"],
    [/\b(?:mustache|moustache)\b/, "tache"],
    [/\bbeard(?:ed)?\b/, "full"],
  ] as const;
  if (look.fem !== true) look.beard = beard.find(([words]) => words.test(said))?.[1];

  const top = TOPS.find(([words]) => words.test(said));
  if (top) {
    look.top = top[1];
    look.topColor = coloured(clauses, top[0], CLOTH);
    if (top[2]) look.bottom = top[2];
  }
  const bottom = look.bottom ? undefined : BOTTOMS.find(([words]) => words.test(said));
  if (bottom) {
    look.bottom = bottom[1];
    look.bottomColor = coloured(clauses, bottom[0], CLOTH) ?? (bottom[1] === "jeans" ? "#40557c" : undefined);
  }
  const hat = HATS.find(([words]) => words.test(said));
  if (hat) {
    look.hat = hat[1];
    look.hatColor = coloured(clauses, hat[0], CLOTH);
  }
  const extras = EXTRAS.filter(([words]) => words.test(said)).map(([, part]) => part);
  if (extras.length) look.extras = extras;
  return Object.fromEntries(Object.entries(look).filter(([, value]) => value !== undefined)) as FigureLook;
}

/** The look as a query value, short and the same for the same words; "" when nothing was told. */
export function figureLookQuery(about: string | null | undefined): string {
  const look = figureLook(about);
  return Object.keys(look).length ? JSON.stringify(look) : "";
}
