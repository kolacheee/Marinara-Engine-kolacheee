// ──────────────────────────────────────────────
// Musical instruments as goods (fork, the owner 2027-01-02): what the shops of each setting sell, what each is made of,
// and which instrument a thing in somebody's bag is. The figures and the sound of them are the client's
// (lib/hd2d/folk3d/instruments.js, band-sound.js); the keys are the same.
// ──────────────────────────────────────────────
import { worldKitArtFamily, worldKitVariant } from "./art-family.js";
import type { WorldRecipe } from "./gather.js";
import { worldKitMeal } from "./tools.js";

const NAMES: Record<string, string> = {
  bagpipes: "Bagpipes",
  drum: "Drum",
  dulcimer: "Dulcimer",
  flute: "Flute",
  lute: "Lute",
  lyre: "Lyre",
  horn: "Horn",
  panflute: "Pan flute",
  shawm: "Shawm",
  viol: "Viol",
  fiddle: "Fiddle",
  harp: "Lap harp",
  hurdygurdy: "Hurdy-gurdy",
  tambourine: "Tambourine",
  framedrum: "Frame drum",
  recorder: "Recorder",
  tinwhistle: "Tin whistle",
  psaltery: "Psaltery",
  tagelharpa: "Tagelharpa",
  lur: "Lur",
  erhu: "Erhu",
  pipa: "Pipa",
  ruan: "Ruan (moon lute)",
  guqin: "Guqin",
  guzheng: "Guzheng",
  dizi: "Dizi",
  xiao: "Xiao",
  suona: "Suona",
  sheng: "Sheng",
  yangqin: "Yangqin",
  tanggu: "Tanggu drum",
  gong: "Gong",
  gayageum: "Gayageum",
  geomungo: "Geomungo",
  haegeum: "Haegeum",
  daegeum: "Daegeum",
  piri: "Piri",
  taepyeongso: "Taepyeongso",
  janggu: "Janggu",
  buk: "Buk",
  kkwaenggwari: "Kkwaenggwari (small gong)",
  shamisen: "Shamisen",
  biwa: "Biwa",
  koto: "Koto",
  shakuhachi: "Shakuhachi",
  shinobue: "Shinobue",
  kokyu: "Kokyu",
  taiko: "Taiko",
  tsuzumi: "Shoulder drum (tsuzumi)",
  oud: "Oud",
  ney: "Ney",
  darbuka: "Darbuka",
  riq: "Riq",
  qanun: "Qanun",
  rebab: "Rebab",
  zurna: "Zurna",
  violin: "Violin",
  cello: "Cello",
  guitar: "Guitar",
  ukulele: "Ukulele",
  mandolin: "Mandolin",
  banjo: "Banjo",
  doublebass: "Double bass",
  trumpet: "Trumpet",
  cornet: "Cornet",
  bugle: "Bugle",
  trombone: "Trombone",
  saxophone: "Saxophone",
  clarinet: "Clarinet",
  concertflute: "Concert flute",
  concertina: "Concertina",
  accordion: "Accordion",
  harmonica: "Harmonica",
  washboard: "Washboard",
  barrelorgan: "Barrel organ",
  drumkit: "Drum kit",
  buckets: "Bucket drums",
  handdrum: "Hand drum",
  grandpiano: "Piano",
  djdeck: "DJ decks",
  electricguitar: "Electric guitar",
  electricbass: "Bass guitar",
  keyboard: "Keyboard",
  keytar: "Keytar",
  neonguitar: "Neon guitar",
  padrig: "Electronic drum pads",
  microphone: "Microphone",
  theremin: "Theremin",
  greatharp: "Harp",
  lightharp: "Light harp",
  steelpan: "Handpan",
  crystalflute: "Crystal flute",
  canguitar: "Oil-can guitar",
  junkfiddle: "Tin fiddle",
  pipeflute: "Pipe flute",
};
/** What each instrument is called. */
export const WORLD_INSTRUMENT_NAMES: Readonly<Record<string, string>> = Object.freeze(NAMES);

/** An instrument as a thing in a shop or a bag: its name without the note in brackets. */
export const worldInstrumentItem = (key: string): string => (NAMES[key] ?? key).replace(/ \(.*\)$/u, "");

type Build =
  "strings" | "zither" | "drum" | "pipe" | "brass" | "horn" | "tin" | "bellows" | "gong" | "electric" | "junk";
/** How each is built, and its price in days of one member's food. Those too large to carry about are not sold. */
const MAKE: Readonly<Record<string, readonly [Build, number]>> = {
  bagpipes: ["bellows", 22],
  drum: ["drum", 8],
  dulcimer: ["zither", 20],
  flute: ["pipe", 6],
  lute: ["strings", 24],
  lyre: ["strings", 20],
  horn: ["horn", 6],
  panflute: ["pipe", 8],
  shawm: ["pipe", 8],
  viol: ["strings", 26],
  fiddle: ["strings", 18],
  harp: ["strings", 28],
  hurdygurdy: ["bellows", 26],
  tambourine: ["drum", 5],
  framedrum: ["drum", 5],
  recorder: ["pipe", 5],
  tinwhistle: ["tin", 3],
  psaltery: ["zither", 18],
  tagelharpa: ["strings", 18],
  lur: ["pipe", 14],
  erhu: ["strings", 14],
  pipa: ["strings", 24],
  ruan: ["strings", 20],
  guqin: ["zither", 32],
  guzheng: ["zither", 34],
  dizi: ["pipe", 5],
  xiao: ["pipe", 6],
  suona: ["pipe", 10],
  sheng: ["pipe", 18],
  yangqin: ["zither", 26],
  tanggu: ["drum", 14],
  gong: ["gong", 14],
  gayageum: ["zither", 32],
  geomungo: ["zither", 32],
  haegeum: ["strings", 14],
  daegeum: ["pipe", 8],
  piri: ["pipe", 4],
  taepyeongso: ["pipe", 10],
  janggu: ["drum", 12],
  buk: ["drum", 9],
  kkwaenggwari: ["gong", 8],
  shamisen: ["strings", 22],
  biwa: ["strings", 26],
  koto: ["zither", 32],
  shakuhachi: ["pipe", 8],
  shinobue: ["pipe", 5],
  kokyu: ["strings", 20],
  taiko: ["drum", 20],
  tsuzumi: ["drum", 12],
  oud: ["strings", 24],
  ney: ["pipe", 5],
  darbuka: ["drum", 7],
  riq: ["drum", 6],
  qanun: ["zither", 28],
  rebab: ["strings", 14],
  zurna: ["pipe", 8],
  violin: ["strings", 28],
  cello: ["strings", 46],
  guitar: ["strings", 20],
  ukulele: ["strings", 12],
  mandolin: ["strings", 20],
  banjo: ["strings", 20],
  doublebass: ["strings", 54],
  trumpet: ["brass", 24],
  cornet: ["brass", 22],
  bugle: ["brass", 14],
  trombone: ["brass", 28],
  saxophone: ["brass", 38],
  clarinet: ["pipe", 20],
  concertflute: ["tin", 20],
  concertina: ["bellows", 22],
  accordion: ["bellows", 34],
  harmonica: ["tin", 4],
  washboard: ["tin", 4],
  drumkit: ["drum", 48],
  buckets: ["junk", 4],
  handdrum: ["drum", 8],
  electricguitar: ["electric", 36],
  electricbass: ["electric", 36],
  keyboard: ["electric", 32],
  keytar: ["electric", 36],
  neonguitar: ["electric", 40],
  padrig: ["electric", 32],
  microphone: ["electric", 14],
  theremin: ["electric", 28],
  greatharp: ["strings", 60],
  lightharp: ["electric", 46],
  steelpan: ["gong", 24],
  crystalflute: ["tin", 16],
  canguitar: ["junk", 12],
  junkfiddle: ["junk", 10],
  pipeflute: ["junk", 5],
};

/** What is sold in each setting: what its own musicians play. */
const SOLD: Readonly<Record<string, string>> = {
  fantasy:
    "drum tambourine framedrum flute recorder horn panflute shawm fiddle lute lyre viol psaltery dulcimer harp hurdygurdy bagpipes greatharp",
  wuxia: "dizi xiao erhu suona ruan pipa gong tanggu sheng yangqin guqin guzheng",
  modern:
    "harmonica tambourine ukulele recorder guitar handdrum violin mandolin banjo microphone keyboard electricguitar electricbass clarinet concertflute trumpet trombone saxophone accordion cello doublebass drumkit",
  jazz_age:
    "harmonica tinwhistle tambourine ukulele washboard guitar banjo violin mandolin bugle cornet clarinet trumpet concertflute trombone accordion saxophone cello doublebass drumkit",
  wasteland:
    "buckets pipeflute harmonica washboard junkfiddle canguitar handdrum tambourine recorder guitar ukulele banjo violin mandolin trumpet accordion saxophone drumkit doublebass electricguitar",
  scifi:
    "handdrum harmonica guitar violin crystalflute steelpan theremin keyboard electricguitar electricbass saxophone padrig microphone lightharp keytar",
  cyberpunk:
    "harmonica handdrum guitar violin microphone trumpet keyboard electricguitar electricbass saxophone padrig keytar neonguitar drumkit",
  western:
    "harmonica tinwhistle washboard handdrum fiddle guitar banjo mandolin bugle concertina cornet accordion violin doublebass",
  victorian:
    "tinwhistle tambourine recorder bugle violin concertina cornet clarinet concertflute mandolin banjo guitar trombone accordion cello doublebass harp",
  japanese: "shinobue shakuhachi shamisen tsuzumi kokyu biwa koto taiko gong",
  korean: "piri daegeum buk kkwaenggwari haegeum janggu taepyeongso gayageum geomungo gong",
  norse: "framedrum flute horn drum lyre tagelharpa lur harp",
  arabian: "framedrum ney riq darbuka zurna rebab oud qanun",
  pirate: "tinwhistle handdrum drum flute fiddle guitar concertina mandolin hurdygurdy bugle",
};

type Kit = { id: string; family?: string; variant?: string };
/** The instruments for sale in a kit's setting, the cheapest first. */
export function worldInstruments(kit: Kit): string[] {
  const list =
    SOLD[/cyber/iu.test(kit.id) ? "cyberpunk" : (worldKitVariant(kit) ?? "")] ??
    SOLD[worldKitArtFamily(kit) ?? "fantasy"] ??
    SOLD.fantasy!;
  return list.split(" ").sort((a, b) => MAKE[a]![1] - MAKE[b]![1]);
}

/** Each family's goods for an instrument maker, from its own land and recipes (gather.ts, recipe-book.ts). */
const GOODS: Readonly<
  Record<string, Record<"wood" | "boards" | "fine" | "string" | "skin" | "metal" | "scrap" | "horn" | "parts", string>>
> = {
  fantasy: {
    wood: "Firewood",
    boards: "Timber planks",
    fine: "Heartwood",
    string: "Herb twine",
    skin: "Cured leather",
    metal: "Copper ore",
    scrap: "Iron ingot",
    horn: "Stag antlers",
    parts: "Silver nugget",
  },
  wuxia: {
    wood: "Bamboo poles",
    boards: "Bamboo slats",
    fine: "Fragrant camphor",
    string: "Grass binding",
    skin: "Tanned boar leather",
    metal: "Copper ore",
    scrap: "Iron ingot",
    horn: "Bamboo poles",
    parts: "Spirit jade",
  },
  modern: {
    wood: "Firewood",
    boards: "Lumber",
    fine: "Burl wood",
    string: "Copper wire spool",
    skin: "Tanned leather",
    metal: "Copper ore",
    scrap: "Scrap metal",
    horn: "Trophy antlers",
    parts: "Working electronics",
  },
  jazz_age: {
    wood: "Firewood",
    boards: "Lumber",
    fine: "Burl wood",
    string: "Copper wire spool",
    skin: "Tanned leather",
    metal: "Copper ore",
    scrap: "Scrap metal",
    horn: "Firewood",
    parts: "Copper wire spool",
  },
  wasteland: {
    wood: "Dry wood",
    boards: "Boards",
    fine: "Seasoned plank",
    string: "Copper wire",
    skin: "Cured mutant leather",
    metal: "Scrap plate",
    scrap: "Salvage",
    horn: "Dry wood",
    parts: "Copper wire",
  },
  scifi: {
    wood: "Fibre cane",
    boards: "Fibre panels",
    fine: "Living resin",
    string: "Alloy fasteners",
    skin: "Treated xeno leather",
    metal: "Titanium ore",
    scrap: "Scrap parts",
    horn: "Fibre cane",
    parts: "Data chip",
  },
};

/** What goes into one and who builds it: a small instrument takes one measure, a grand one up to four. */
function partsOf(
  build: Build,
  size: number,
  g: (typeof GOODS)[string],
): [WorldRecipe["skill"], WorldRecipe["station"], Array<[string, number]>] {
  const n = Math.max(1, size);
  switch (build) {
    case "strings":
    case "zither":
      return [
        "woodworking",
        "workbench",
        [
          [g.boards, n + 1],
          [g.string, 1],
          ...(size > 1 ? ([[g.fine, build === "zither" ? 2 : 1]] as Array<[string, number]>) : []),
        ],
      ];
    case "drum":
      return [
        "woodworking",
        "workbench",
        [
          [g.boards, n],
          [g.skin, Math.ceil(n / 2)],
        ],
      ];
    case "pipe":
      return [
        "woodworking",
        "workbench",
        [[g.wood, n + 1], ...(size > 1 ? ([[g.fine, 1]] as Array<[string, number]>) : [])],
      ];
    case "horn":
      return ["woodworking", "workbench", [[g.horn, 1]]];
    case "brass":
      return ["smithing", "forge", [[g.metal, 2 + n * 2]]];
    case "gong":
      return ["smithing", "forge", [[g.metal, 2 + n]]];
    case "tin":
      return ["tinkering", "workbench", [[g.scrap, n]]];
    case "bellows":
      return [
        "tinkering",
        "workbench",
        [
          [g.boards, 2],
          [g.skin, 1],
          [g.scrap, 1],
        ],
      ];
    case "electric":
      return [
        "tinkering",
        "workbench",
        [
          [g.parts, 2],
          [g.string, 1],
          [g.boards, 1],
        ],
      ];
    case "junk":
      return [
        "tinkering",
        "workbench",
        [
          [g.scrap, n + 1],
          [g.string, 1],
        ],
      ];
  }
}

/** The id every instrument's recipe starts with, by which the shops sell them beside the other recipes (market.ts). */
export const WORLD_INSTRUMENT_RECIPE = "instrument-";

/** How each instrument sold in a setting is made. The plain ones anybody can try; the others' plans are for sale. */
export function worldInstrumentRecipes(kit: Kit): WorldRecipe[] {
  const goods = GOODS[worldKitArtFamily(kit) ?? "fantasy"] ?? GOODS.fantasy!;
  return worldInstruments(kit).map((key) => {
    const [build, days] = MAKE[key]!;
    const size = days <= 8 ? 1 : days <= 24 ? 2 : days <= 36 ? 3 : 4;
    const difficulty = days <= 5 ? 2 : days <= 8 ? 3 : days <= 14 ? 4 : days <= 24 ? 5 : days <= 36 ? 6 : 7;
    const [skill, station, parts] = partsOf(build, size, goods);
    return {
      id: `${WORLD_INSTRUMENT_RECIPE}${key}`,
      station,
      skill,
      difficulty,
      minutes: [60, 60, 120, 180, 240][size]!,
      inputs: parts.map(([item, count]) => ({ item, count })),
      output: { item: worldInstrumentItem(key), count: 1 },
      graded: true as const,
      ...(difficulty > 3 ? { source: "town" as const } : {}),
    };
  });
}

/** What the shops of a kit's settlements sell, from a village's whistles and drums to a city's harps; priced as the
 *  tools are (tools.ts). */
export function worldInstrumentShopGoods(
  kit: Kit & {
    shop?: ReadonlyArray<{ name: string; price: number; from?: number; service?: boolean }>;
    sizes?: readonly unknown[];
  },
): Array<{ name: string; price: number; from: number; service?: undefined; instrument: string }> {
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  if (!goods.length) return [];
  const have = new Set(goods.map((thing) => thing.name.toLowerCase()));
  const meal = worldKitMeal(kit);
  const most = Math.max(0, (kit.sizes?.length ?? 3) - 1);
  return worldInstruments(kit).flatMap((key) => {
    const name = worldInstrumentItem(key);
    if (have.has(name.toLowerCase())) return [];
    const days = MAKE[key]![1];
    const price = meal * days;
    const step = price >= 1000 ? 50 : price >= 100 ? 10 : 1;
    return [
      {
        name,
        price: Math.max(1, Math.round(price / step) * step),
        from: Math.min(most, days <= 14 ? 0 : days <= 36 ? 1 : 2),
        instrument: key,
      },
    ];
  });
}

/** Names as they end a thing's own ("Grandmother's violin"), the longest first, so a tin whistle is no whistle. */
const ENDINGS = Object.keys(MAKE)
  .map((key) => [worldInstrumentItem(key).toLowerCase(), key] as const)
  .concat([
    ["double-bass", "doublebass"],
    ["acoustic guitar", "guitar"],
    ["sax", "saxophone"],
    ["drums", "drumkit"],
    ["pan flute", "panflute"],
    ["pan pipes", "panflute"],
    ["penny whistle", "tinwhistle"],
    ["mouth organ", "harmonica"],
    ["squeezebox", "concertina"],
    ["hand drum", "handdrum"],
  ])
  .sort((a, b) => b[0].length - a[0].length);
/** Words that are also other things: an oil drum, a drinking horn, a computer's keyboard. */
const PLAIN_ONLY = /^(?:horn|drum|drums|keyboard|microphone|buckets?|bucket drums|sax|riq|buk|ney)$/u;
const TUNEFUL =
  /^(?:hunting|war|signal|battle|post|brass|silver|ivory|old|fine|crude|masterwork|worn|battered|painted|wooden|small|large|jazz|snare|marching|\w+'s|\w+’s)$/u;

/** The instrument a thing is by its name, or undefined. */
export function worldInstrumentNamed(name: string): string | undefined {
  const said = name
    .toLowerCase()
    .replace(/\s*\([^)]*\)\s*$/u, "")
    .trim();
  for (const [ending, key] of ENDINGS) {
    if (said === ending) return key;
    if (!said.endsWith(` ${ending}`)) continue;
    if (
      PLAIN_ONLY.test(ending) &&
      !TUNEFUL.test(
        said
          .slice(0, -ending.length - 1)
          .split(" ")
          .at(-1)!,
      )
    )
      return undefined;
    return key;
  }
  return undefined;
}
