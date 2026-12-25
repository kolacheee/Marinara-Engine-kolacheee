import { UNDERGROUND_STYLES } from "@marinara-engine/shared";
import type { FigureLook } from "./figure-look";

/** What people wear in one place underground: women's and men's clothes, and what goes over them. */
interface Wardrobe {
  /** [top, what goes below it] */
  fem: ReadonlyArray<readonly [string, string?]>;
  masc: ReadonlyArray<readonly [string, string?]>;
  /** One in so many wears one of these hats, or carries one of these. */
  hats?: readonly string[];
  hatted?: number;
  extras?: readonly string[];
  /** Every one of them wears it. */
  all?: readonly string[];
  /** Whoever keeps watch or fights: what they wear, on the head, and the weapon. */
  guard: readonly [top: string, bottom: string | undefined, hat: string | undefined, arm: string];
  /** Whoever leads them. */
  head: readonly [top: string, bottom: string | undefined, extra?: string];
}

const HOLD: Wardrobe = {
  fem: [["bodice", "skirt"], ["tunic", "trousers"], ["gambeson", "trousers"], ["gown"]],
  masc: [
    ["tunic", "trousers"],
    ["jerkin", "breeches"],
    ["gambeson", "trousers"],
  ],
  extras: ["belt", "satchel"],
  guard: ["mail", "boots", "kettle", "axe"],
  head: ["doublet", "trousers", "cloak"],
};
const POOR: Wardrobe = {
  fem: [
    ["shawl", "hem"],
    ["patchcoat", "ragskirt"],
    ["layered", "ragskirt"],
    ["tunic", "wrapped"],
  ],
  masc: [
    ["ragvest", "ripped"],
    ["patchcoat", "loose"],
    ["layered", "wrapped"],
  ],
  hats: ["ragwrap", "kerchief", "hood"],
  hatted: 3,
  extras: ["wrap", "satchel", "scarf"],
  guard: ["leatherarmor", "trousers", "hood", "club"],
  head: ["coat", "trousers", "wrap"],
};
const SUITS: Wardrobe = {
  fem: [["jumpsuit"]],
  masc: [["jumpsuit"]],
  extras: ["belt", "satchel", "glasses"],
  guard: ["riot", "cargo", "riothelm", "rifle"],
  head: ["jumpsuit", undefined, "belt"],
};
const CITY: Wardrobe = {
  fem: [["bodice", "skirt"], ["gown"], ["tunic", "hem"]],
  masc: [
    ["vest", "trousers"],
    ["tunic", "breeches"],
    ["coat", "trousers"],
  ],
  extras: ["satchel", "belt", "scarf"],
  guard: ["leatherarmor", "trousers", "hood", "spear"],
  head: ["coat", "trousers", "sash"],
};
const DARK: Wardrobe = {
  fem: [["tunicdress"], ["bodysuit", "robeskirt"], ["bodice", "trousers"]],
  masc: [
    ["longcoat", "leggings"],
    ["doublet", "leggings"],
    ["jerkin", "leggings"],
  ],
  extras: ["cloak", "sash", "belt"],
  guard: ["leatherarmor", "leggings", "hood", "spear"],
  head: ["vestments", "robes", "sash"],
};
const MODERN: Wardrobe = {
  fem: [
    ["hoodie", "jeans"],
    ["puffer", "cargo"],
    ["sweater", "jeans"],
    ["cardigan", "midi"],
  ],
  masc: [
    ["hoodie", "cargo"],
    ["flannel", "jeans"],
    ["peacoat", "jeans"],
    ["puffervest", "cargo"],
  ],
  hats: ["beanie"],
  hatted: 3,
  extras: ["backpack", "scarf"],
  guard: ["bomber", "cargo", "beanie", "bat"],
  head: ["peacoat", "jeans", "scarf"],
};

/** Who lives in a place of each style and how they dress; what a style leaves out comes from its people below. */
const STYLES: Readonly<Record<string, { race?: string; wear?: Partial<Wardrobe>; from?: Wardrobe }>> = {
  dwarf_forge: { wear: { all: ["workapron"], extras: ["belt"], guard: ["cuirass", "boots", "kettle", "hammer"] } },
  dwarf_mine: { wear: { hats: ["leathercap", "cap"], hatted: 2, guard: ["gambeson", "boots", "kettle", "axe"] } },
  dwarf_king: {
    wear: {
      fem: [["gown"], ["bodice", "gown"], ["redingote", "skirt"]],
      masc: [
        ["doublet", "breeches"],
        ["redingote", "breeches"],
      ],
      guard: ["plate", "greaves", "hornhelm", "greataxe"],
      head: ["vestments", "robes", "cloak"],
    },
  },
  dwarf_ice: {
    wear: { all: ["pelt"], hats: ["coif", "hood"], hatted: 2, guard: ["mail", "boots", "hornhelm", "spear"] },
  },
  dwarf_fallen: { from: POOR, wear: { guard: ["scraparmor", "trousers", "kettle", "axe"] } },
  dwarf_grey: {
    race: "greydwarf",
    wear: {
      fem: [
        ["jerkin", "trousers"],
        ["tunic", "trousers"],
      ],
      masc: [
        ["jerkin", "trousers"],
        ["leatherarmor", "trousers"],
      ],
      guard: ["plate", "greaves", "greathelm", "hammer"],
    },
  },
  road_dwarf: { from: POOR, wear: { all: ["pelt"], extras: ["backpack"], guard: ["mail", "boots", "helm", "spear"] } },
  drow_spider: { wear: { head: ["gown", undefined, "cloak"] } },
  drow_lake: {
    wear: {
      fem: [
        ["shortjacket", "loose"],
        ["tunic", "leggings"],
      ],
      masc: [
        ["shortjacket", "loose"],
        ["vest", "loose"],
      ],
      extras: ["sash", "satchel"],
      guard: ["lamellar", "loose", undefined, "spear"],
    },
  },
  drow_fungus: {
    wear: {
      fem: [
        ["poncho", "leggings"],
        ["shawl", "hem"],
      ],
      masc: [
        ["poncho", "leggings"],
        ["layered", "wrapped"],
      ],
      hats: ["straw", "hood"],
      hatted: 2,
      guard: ["leatherarmor", "leggings", "hood", "bow"],
    },
  },
  drow_terrace: {
    wear: {
      fem: [["vestments", "robes"], ["tunicdress"], ["gown"]],
      masc: [
        ["vestments", "robes"],
        ["redingote", "leggings"],
      ],
      guard: ["cuirass", "leggings", "helm", "spear"],
    },
  },
  drow_exile: { from: POOR, wear: { guard: ["leatherarmor", "leggings", "facecloth", "scimitar"] } },
  gnome_gem: {
    wear: { hats: ["gogglesup"], hatted: 2, extras: ["satchel", "glasses"], head: ["coat", "trousers", "glasses"] },
  },
  gnome_clock: {
    wear: {
      fem: [["waistcoat", "midi"], ["jumpsuit"]],
      masc: [["waistcoat", "trousers"], ["braces", "trousers"], ["jumpsuit"]],
      hats: ["gogglesup"],
      hatted: 2,
      extras: ["glasses", "workapron"],
      guard: ["riot", "cargo", "gogglesup", "crossbow"],
      head: ["threepiece", "slacks", "glasses"],
    },
  },
  goblin_scrap: { from: POOR, wear: { guard: ["scraparmor", "ripped", "scraphelm", "cleaver"] } },
  kobold_dragon: {
    race: "kobold",
    from: POOR,
    wear: {
      fem: [
        ["poncho", "wrapped"],
        ["ragvest", "wrapped"],
      ],
      masc: [
        ["poncho", "wrapped"],
        ["ragvest", "wrapped"],
      ],
      hats: [],
      extras: ["sash", "belt"],
      guard: ["scraparmor", "wrapped", undefined, "spear"],
      head: ["vestments", "robes", "sash"],
    },
  },
  rat_market: {
    race: "mousefolk",
    from: POOR,
    wear: {
      fem: [
        ["patchcoat", "ragskirt"],
        ["vest", "hem"],
      ],
    },
  },
  rat_burrow: { race: "mousefolk", from: CITY, wear: { extras: ["apron", "scarf", "satchel"] } },
  fungus_spore: { race: "fungal", wear: { head: ["vestments", "robes", "sash"] } },
  fungus_rot: { race: "fungal", from: POOR },
  human_shanty: { from: POOR },
  human_street: { from: CITY },
  human_subway: { from: MODERN },
  human_mine: {
    from: SUITS,
    wear: { hats: ["visor"], hatted: 2, extras: ["hivis", "belt"], guard: ["riot", "cargo", "riothelm", "baton"] },
  },
  human_machine: {
    from: SUITS,
    wear: {
      fem: [["jumpsuit"], ["tee", "cargo"], ["fieldvest", "cargo"]],
      masc: [["jumpsuit"], ["tee", "cargo"], ["fieldvest", "cargo"]],
      hats: ["gogglesup", "beanie"],
      hatted: 2,
      extras: ["workapron", "belt", "scarf"],
      guard: ["fieldvest", "cargo", "beanie", "pipe"],
    },
  },
  vampire_court: {
    race: "vampire",
    wear: {
      fem: [["gown"], ["redingote", "skirt"]],
      masc: [
        ["redingote", "breeches"],
        ["doublet", "breeches"],
      ],
      extras: ["cloak"],
      guard: ["cuirass", "breeches", undefined, "sword"],
      head: ["redingote", "breeches", "cloak"],
    },
  },
  vampire_watch: { from: MODERN, wear: { hats: ["headset", "hood"], hatted: 2, extras: ["glasses", "satchel"] } },
  vampire_bone: { from: POOR, wear: { all: ["skullbelt"], hats: ["cowl", "hood"], hatted: 2 } },
  thieves_den: {
    wear: {
      hats: ["hood", "tricorne", "facecloth"],
      hatted: 2,
      extras: ["bandana", "cloak", "belt"],
      guard: ["leatherarmor", "trousers", "hood", "dirk"],
      head: ["redingote", "breeches", "cloak"],
    },
  },
  bunker_family: { wear: { head: ["cardigan", "slacks", "glasses"] } },
  bunker_military: {
    wear: {
      fem: [
        ["uniform", "cargo"],
        ["tee", "cargo"],
      ],
      masc: [
        ["uniform", "cargo"],
        ["tee", "cargo"],
      ],
      hats: ["ballcap", "peaked"],
      hatted: 2,
      extras: ["holster"],
      head: ["uniform", "slacks", "holster"],
    },
  },
  bunker_silo: { wear: { hats: ["gogglesup", "ballcap"], hatted: 3, guard: ["riot", "cargo", "gasmask", "baton"] } },
  bunker_cult: {
    wear: {
      fem: [["vestments", "robes"]],
      masc: [["vestments", "robes"]],
      hats: ["hood"],
      hatted: 1,
      extras: ["sashrope"],
      guard: ["vestments", "robes", "skullmask", "cleaver"],
      head: ["vestments", "robes", "cloak"],
    },
  },
  bunker_raider: {
    wear: {
      fem: [
        ["ragvest", "ripped"],
        ["cropjacket", "ripped"],
      ],
      masc: [
        ["ragvest", "ripped"],
        ["scraparmor", "cargo"],
      ],
      hats: ["gasmask", "skullmask", "headband"],
      hatted: 2,
      extras: ["harness", "pauldrons", "bandana"],
      guard: ["scraparmor", "cargo", "scraphelm", "scrapgun"],
      head: ["scraparmor", "cargo", "pelt"],
    },
  },
  bunker_research: {
    wear: {
      fem: [["longcoat", "slacks"], ["turtleneck", "slacks"], ["jumpsuit"]],
      masc: [["longcoat", "slacks"], ["turtleneck", "slacks"], ["jumpsuit"]],
      extras: ["glasses", "satchel"],
      head: ["longcoat", "slacks", "glasses"],
    },
  },
  bunker_colony: { wear: { hats: ["headset"], hatted: 3, guard: ["marine", "armorlegs", "marinehelm", "blaster"] } },
  water_reef: {
    race: "aquatic",
    wear: {
      fem: [["poncho", "wrapped"], ["tunicdress"]],
      masc: [
        ["barechest", "wrapped"],
        ["poncho", "wrapped"],
      ],
      extras: ["pearls", "sash"],
      guard: ["lamellar", "wrapped", undefined, "spear"],
      head: ["vestments", "robes", "pearls"],
    },
  },
};
const PEOPLE: Readonly<Record<string, readonly [string | undefined, Wardrobe]>> = {
  dwarf: ["dwarf", HOLD],
  drow: ["drow", DARK],
  gnome: ["gnome", CITY],
  goblin: ["goblin", POOR],
  rat: ["mousefolk", POOR],
  fungus: ["fungal", CITY],
  vampire: ["nosferatu", DARK],
  bunker: [undefined, SUITS],
  water: ["aquatic", CITY],
  human: [undefined, CITY],
};

const hex = (color: number) => `#${color.toString(16).padStart(6, "0")}`;
/** A little lighter or darker, so that a hall of people in one city's colours isn't in uniform. */
const shade = (color: number, by: number) =>
  hex(
    [16, 8, 0].reduce(
      (sum, bits) => sum + (Math.max(0, Math.min(255, Math.round(((color >> bits) & 255) * by))) << bits),
      0,
    ),
  );
const UNIFORMS = /^(?:bunker_(?:family|military|silo|cult|colony)|human_mine)$/u;
const GREY = [0x6a5a48, 0x54483a, 0x5c5c64, 0x4a4450] as const;

/** What somebody who lives in a place of this style looks like by their people, their work and their name: the city's
 *  own colours and clothes, so that two cities of one people are told apart by who walks in them as well. What the
 *  story or their card tells goes over it. */
export function belowLook(styleId: string | undefined, role: string, name: string, fem?: boolean): FigureLook {
  const style = UNDERGROUND_STYLES.find((each) => each.id === styleId);
  if (!style) return {};
  const [race, theirs] = PEOPLE[style.people] ?? PEOPLE.human!;
  const own = STYLES[style.id];
  const wear: Wardrobe = { ...(own?.from ?? theirs), ...own?.wear };
  let seed = 2166136261;
  for (const letter of name) seed = Math.imul(seed ^ letter.codePointAt(0)!, 16777619) >>> 0;
  const roll = (n: number, turn: number) => ((seed >>> turn) ^ (seed >>> 21)) % Math.max(1, n);
  const guards = /\b(?:guard|lookout|watcher|soldier|sentry|warden|enforcer)\b/u.test(role);
  const leads =
    /\b(?:elder|eldest|mother|thane|speaker|master(?! smith)|head|foreman|boss|organi[sz]er|king|queen|matron|overseer|captain|director|chief|mayor)\b/u.test(
      role,
    );
  const look: FigureLook = { folk: true, ...((own?.race ?? race) ? { race: own?.race ?? race } : {}) };
  const extras = new Set<string>(wear.all ?? []);
  if (guards) {
    [look.top, look.bottom, look.hat, look.arm] = wear.guard;
  } else {
    const [top, bottom] = leads
      ? wear.head
      : (fem ? wear.fem : wear.masc)[roll((fem ? wear.fem : wear.masc).length, 3)]!;
    look.top = top;
    look.bottom = bottom;
    if (leads && wear.head[2]) extras.add(wear.head[2]);
    else if (wear.extras?.length && roll(2, 9)) extras.add(wear.extras[roll(wear.extras.length, 11)]!);
    if (wear.hats?.length && !leads && !roll(wear.hatted ?? 3, 14)) look.hat = wear.hats[roll(wear.hats.length, 16)];
    if (/\b(?:cook|barkeep|innkeeper|alehouse|brewer|tavern|canteen|baker)\b/u.test(role)) extras.add("apron");
    if (/\b(?:smith|mechanic|engineer|forge)\b/u.test(role)) extras.add("workapron");
    if (extras.has("workapron")) extras.delete("apron");
    // (a bib under a poncho or a shawl sticks out at the neck)
    if (look.top === "poncho" || extras.has("wrap")) extras.delete("workapron");
  }
  const by = UNIFORMS.test(style.id) ? 1 : 0.86 + roll(5, 6) * 0.09;
  const plain = style.wealth === "poor" ? GREY[roll(GREY.length, 12)]! : style.cloth2;
  // the colours of the city on most, the second one the other way round on some
  const swapped = !UNIFORMS.test(style.id) && !guards && !leads && roll(3, 18) === 0;
  look.topColor = shade(swapped ? plain : style.cloth, by);
  // (soldiers are in one colour from head to foot)
  look.bottomColor = shade(swapped || style.id === "bunker_military" ? style.cloth : plain, 0.85);
  look.trimColor = hex(style.trim);
  if (look.top === "vestments") look.frontColor = shade(style.cloth2, 1.25); // the stole down the front
  if (extras.has("cloak")) look.cloakColor = shade(style.cloth2, 0.9);
  if (extras.has("wrap")) look.wrapColor = shade(plain, 1.1);
  if (extras.has("sash")) {
    extras.delete("sash");
    look.belt = "sash";
    look.beltColor = shade(style.cloth2, 1.15);
  }
  if (look.hat) look.hatColor = shade(swapped ? style.cloth : style.cloth2, 1);
  if (extras.size) look.extras = [...extras].slice(0, 3);
  return Object.fromEntries(Object.entries(look).filter(([, value]) => value !== undefined)) as FigureLook;
}
