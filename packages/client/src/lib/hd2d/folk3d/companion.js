// @ts-nocheck
// A companion whose card has no sprite: somebody of their own, made from their name, so they are the same person in every
// fight, town, dungeon and on the map, whoever else is in the party. Dressed and armed like one of the setting's own four.
import { person, Solo, TAILOR } from "./folk.js";
import { shapeOf } from "./body.js";
import { foe } from "./foes.js";
import { inColours, inGear } from "./colours.js";
import { PARTIES } from "./party.js";
import { PEOPLES, makeKin } from "./peoples.js";
import "./animal-folk.js";
import { CLOTHES, FACE_PARTS, GEAR, cleanRecipe, dice, figureOf, recipeOf, toggle, wear } from "./recipe.js";

const { SLOT } = TAILOR;
/** whose wardrobe each setting dips into, and what companions of the fantasy one are */
const WARDROBE = {
    cyberpunk: "cyber",
    modern_day: "modern",
    post_apocalyptic: "scrap",
    zombie_outbreak: "modern",
    space_opera: "space",
    the_1920s: "twenties",
    wuxia_xianxia: "eastern",
  },
  CALLINGS = ["soldier", "scout", "priest", "mage", "veteran", "druid"],
  /** who goes dressed as what, where their class or their card says what they are (figure-look.ts `calling`) */
  CALLED = { fighter: ["soldier", "veteran"], scout: ["scout"], priest: ["priest"], mage: ["mage"], druid: ["druid"] },
  ROUGH =
    /\b(?:bandit|brigand|outlaw|robber|raider|reaver|pirate|poacher|smuggler|thug|ruffian|cutthroat|marauder|deserter|bow(?:man|woman)|archer|cutter|cudgel|club|guard|soldier|sentry|watch(?:man)?|mercenary|scout|hunter)s?\b/i;
/** a number out of a name, the same whatever its capitals or spaces */
export const seedOf = (name) => {
  let h = 2166136261;
  for (const c of String(name).trim().toLowerCase()) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
};

/** kit: a folder of party-sprites. name: who they are. As person() gives them. */
export function companion(kit, name, look) {
  if (look) {
    // a child, or somebody of a cozy world, goes in a townsperson's clothes and not in a fighter's
    if ((look.kid === true || look.unarmed) && !look.folk) look = { ...look, folk: true };
    if (typeof look.as === "string" && look.as) name = look.as; // known by another name before
    const own = described(kit, name, look);
    if (own) return own; // of the people they are said to be (dressed)
  }
  const who = someone(kit, name, look);
  // somebody said to be a dwarf is one
  return typeof look?.race === "string" && Object.hasOwn(PEOPLES, look.race)
    ? makeKin(who, look.race, dice(seedOf(name)), { fem: look.fem, variant: look.animal })
    : who;
}
function someone(kit, name, look) {
  const h = seedOf(name),
    seed = 1 + (h % 9973),
    set = WARDROBE[kit];
  if (look?.folk) return person(seed, { set, ...(typeof look.fem === "boolean" ? { fem: look.fem } : {}) });
  if (!set || !PARTIES[kit]) {
    // a bandit or a bowman goes in no wizard's hat (live playtest, 2026-12-31)
    const called = Object.hasOwn(CALLED, look?.calling ?? "") ? CALLED[look.calling] : null,
      callings = called ?? (ROUGH.test(name) ? ["soldier", "scout", "veteran"] : CALLINGS);
    const p = foe(callings[(h >>> 8) % callings.length], seed),
      own = person(seed + 400, { fem: p.fem });
    p.face = { ...own.face, eye: own.face.eye === "shut" ? "almond" : own.face.eye };
    for (const k of ["accent", ...(p.kind === "priest" ? [] : ["top"])]) p.col[SLOT[k]] = own.col[SLOT[k]];
    p.sheathes = p.held === "one";
    return p;
  }
  const base = PARTIES[kit][(h >>> 8) % 4],
    fem = !!base.face.lashes,
    own = person(seed, { set, fem }),
    hatted = base.parts.some((x) => x.startsWith("hat:")),
    col = [...base.col];
  for (const k of [
    "skin",
    "hair",
    "tip",
    "accent",
    ...(base.parts.some((x) => /^top:(marine|uniform)$/.test(x)) ? [] : ["top", "trim"]),
  ])
    col[SLOT[k]] = own.col[SLOT[k]];
  const hair = own.parts.find((x) => x.startsWith("hair:") && !x.includes("~")),
    beard = own.parts.filter((x) => x.startsWith("beard:"));
  const parts = [
    ...base.parts.filter(
      (x) =>
        !x.startsWith("beard:") &&
        !(x.startsWith("hair:") && hair && !hatted && !own.parts.some((y) => y.startsWith("hat:"))),
    ),
    ...(fem ? [] : beard),
  ];
  if (!parts.some((x) => x.startsWith("hair:")) && hair) parts.push(hair);
  return {
    ...base,
    parts,
    col,
    shape: shapeOf(fem, ((h >>> 5) % 97) / 97, true),
    face: { ...own.face, ...(own.face.eye === "shut" ? { eye: "almond" } : {}) },
    wide: base.wide + (((h >>> 11) % 9) - 4) * 0.012,
    tall: base.tall + (((h >>> 15) % 9) - 4) * 0.009,
  };
}
export const companionFigure = (kit, name, q, look) => new Solo(companion(kit, name, look), { q });

/** which body a told build has: a woman's, a man's (body.js) */
const SHAPED = {
  huge: ["strong", "muscular"],
  strong: ["strong", "muscular"],
  wide: ["apple", "heavy"],
  curvy: ["curvy"],
  slim: ["rectangle", "slim"],
};
const ARMOURED = new Set(["mail", "plate", "cuirass", "lamellar"]);
/** what a fighter's legs go with */
const ARMED_IN = new Set([...ARMOURED, "leatherarmor", "jerkin", "tunic", "scraparmor", "marine", "riot", "surcoat"]);
/** A dark color for the gray hair that came with the clothes of somebody told to be young. */
const greyed = (L, R, col) => {
  if (L.old !== false || L.mature || R.race || !/^#[0-9a-f]{6}$/i.test(col.hair ?? "")) return null;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(col.hair.slice(i, i + 2), 16));
  return Math.max(r, g, b) - Math.min(r, g, b) < 28 && r + g + b > 330
    ? ["#4a3222", "#6b4a2c", "#2c2420"][seedOf(R.parts.join()) % 3]
    : null;
};
/** nothing told but that they are one of the townsfolk */
const FOLK = Object.freeze({ folk: true });
const HEX = /^#[0-9a-f]{6}$/,
  lighter = (h, k) =>
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + 255 * k)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
/** what goes with a top when the card names none below it */
const BELOW = {
    cyberpunk: "cargo",
    modern_day: "jeans",
    post_apocalyptic: "ripped",
    zombie_outbreak: "jeans",
    space_opera: "spacepants",
    the_1920s: "oxfords",
    wuxia_xianxia: "loose",
  },
  /** what shows of a dress below the coat worn over it */
  BENEATH = {
    cyberpunk: "dressy",
    modern_day: "dressy",
    post_apocalyptic: "dressy",
    zombie_outbreak: "dressy",
    space_opera: "dressy",
    the_1920s: "midi",
    wuxia_xianxia: "qun",
  },
  SKIRTED = new Set(["pleats", "midi", "kneeskirt", "pencil", "dressy", "tassel", "skirt", "hem", "gown", "robe"]);
/** plain garment words in each setting's own cut: [top, what goes below it] ('*': any other setting) */
const PLAIN = {
    robe: { wuxia_xianxia: ["hanfu", "robeskirt"], "*": ["vestments", "robes"] },
    dress: {
      wuxia_xianxia: ["ruqun", "qun"],
      the_1920s: ["flapper", "tassel"],
      modern_day: ["sundress", "dressy"],
      cyberpunk: ["sundress", "dressy"],
      space_opera: ["sundress", "dressy"],
      post_apocalyptic: ["sundress", "dressy"],
      "*": ["gown", "gown"],
    },
    // (the cut the other settings have is a spacer's, with metal down its front)
    longcoat: { the_1920s: ["trench"], modern_day: ["trench"], "*": ["longcoat"] },
    soberdress: {
      wuxia_xianxia: ["ruqun", "qun"],
      the_1920s: ["daydress", "midi"],
      modern_day: ["daydress", "midi"],
      cyberpunk: ["daydress", "midi"],
      space_opera: ["daydress", "midi"],
      post_apocalyptic: ["daydress", "midi"],
      "*": ["gown", "gown"],
    },
    uniform: {
      the_1920s: ["servicecoat", "slacks"],
      modern_day: ["servicecoat", "slacks"],
      cyberpunk: ["uniform"],
      space_opera: ["uniform"],
      post_apocalyptic: ["patchcoat"],
      wuxia_xianxia: ["shortjacket"],
      "*": ["coat"],
    },
    longdress: {
      wuxia_xianxia: ["ruqun", "qun"],
      "*": ["gown", "gown"],
    },
    jacket: {
      wuxia_xianxia: ["shortjacket"],
      the_1920s: ["blazer"],
      modern_day: ["bomber"],
      cyberpunk: ["techjacket"],
      space_opera: ["flightjacket"],
      post_apocalyptic: ["patchcoat"],
      "*": ["jerkin"],
    },
    coat: {
      wuxia_xianxia: ["hanfu", "robeskirt"],
      the_1920s: ["trench"],
      modern_day: ["trench"],
      cyberpunk: ["longcoat"],
      space_opera: ["longcoat"],
      post_apocalyptic: ["patchcoat"],
      "*": ["coat"],
    },
    vest: {
      the_1920s: ["waistcoat"],
      modern_day: ["waistcoat"],
      cyberpunk: ["meshvest"],
      space_opera: ["fieldvest"],
      post_apocalyptic: ["ragvest"],
      wuxia_xianxia: ["shortjacket"],
      "*": ["vest"],
    },
    armor: {
      wuxia_xianxia: ["lamellar"],
      cyberpunk: ["riot"],
      space_opera: ["marine"],
      modern_day: ["riot"],
      post_apocalyptic: ["scraparmor"],
      "*": ["leatherarmor"],
    },
    shirt: {
      wuxia_xianxia: ["shortjacket"],
      the_1920s: ["braces"],
      modern_day: ["tee"],
      cyberpunk: ["tee"],
      space_opera: ["tee"],
      post_apocalyptic: ["tee"],
      "*": ["tunic"],
    },
  },
  /** a hat nobody says more of */
  HAT = {
    wuxia_xianxia: "douli",
    the_1920s: "fedora",
    modern_day: "fedora",
    cyberpunk: "fedora",
    space_opera: "peaked",
    post_apocalyptic: "leathercap",
  },
  deeper = (h) =>
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(h.slice(i, i + 2), 16) * 0.8)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
/** worn round the waist or over the shoulder, one at a time */
const WAIST = ["belt", "sash", "chestsash"];
/** Somebody as their card describes them (lib/figure-look.ts): the setting's own companion of that name, with what the
 *  words say put over them. Weapons and tools stay unless the card names one. Null for a look with nothing in it that is known here. */
const described = (kit, name, L) =>
  L === FOLK
    ? null
    : dressed(
        kit,
        L,
        (i) => someone(kit, nth(name, i), L.folk ? FOLK : { calling: L.calling }),
        firstOf(L.fem, (i) => companion(kit, nth(name, i))),
      );
/** the same name with a few letters after it is somebody else */
const nth = (name, i) => (i ? name + " ".repeat(i) + i : name);
const isFem = (c) => !!(c.fem ?? c.face.lashes);
/** the first of them who is a woman or a man, as told */
const firstOf = (fem, make) => {
  if (typeof fem === "boolean") for (let i = 0; i < 24; i++) if (isFem(make(i)) === fem) return make(i);
  return make(0);
};
/** The clothes of one person on another, whose head, hair and build stay theirs. */
function inClothesOf(me, R) {
  const M = recipeOf({ ...me, fem: R.fem }),
    head = (x) => /^(hair|beard):/.test(x);
  if (!M) return R;
  // a hat that hid the hair of whoever wore it first is not theirs to wear
  const mine = M.parts.filter((x) => head(x) && !/^hair:under/.test(x)),
    parts = [...R.parts.filter((x) => !head(x)), ...(mine.length ? mine : R.parts.filter(head))];
  const { skin, hair, tip } = M.col;
  return { ...R, parts, col: { ...R.col, skin, hair, tip }, face: M.face, shape: M.shape, wide: M.wide, tall: M.tall };
}
/** make: the i-th person of the kind the look goes over. me: who they are whatever they wear and carry, so nobody gets
 *  other hair with a new weapon or trade; whoever is made without one is all of the same person. */
export function dressed(kit, L, make, me) {
  const know = (kind, x) => (typeof x === "string" && CLOTHES[kind].includes(x) ? x : null),
    hex = (h) => (typeof h === "string" && HEX.test(h) ? h : null);
  // the first of the kind who is a woman or a man, as told
  // ...and, told with a weapon and no clothes, not one who goes about in a gown or robes
  let base = null,
    second = null;
  const fights = L.arm && L.arm !== "staff" && L.arm !== "none" && !L.top,
    // a man of the town told in no clothes goes in trousers: a miller in a long gown was taken for a woman
    plainly = L.folk && L.fem === false && !L.top && !L.bottom && kit !== "wuxia_xianxia";
  for (let i = 0; i < 24 && !base; i++) {
    const c = make(i);
    if (typeof L.fem === "boolean" && isFem(c) !== L.fem) continue;
    if ((fights || plainly) && c.parts?.some((x) => /^bottom:(gown|robes|robeskirt|qun|skirt|hem|robe)$/.test(x)))
      second ??= c;
    else base = c;
  }
  base ??= second;
  base ??= make(0);
  let R = recipeOf({ ...base, fem: L.fem ?? isFem(base) });
  if (!R) return null;
  if (me) R = inClothesOf(me, R);
  const col = { ...R.col },
    face = { ...R.face },
    bare = L.hair === "none",
    hair = know("hair", L.hair),
    // nobody of seventy goes about in a flapper's beads
    sober = L.old && /^(sober)?dress$/.test(L.top) && kit !== "wuxia_xianxia" && WARDROBE[kit],
    cut = sober
      ? ["daydress", "midi"]
      : Object.hasOwn(PLAIN, L.top ?? "")
        ? (PLAIN[L.top][kit] ?? PLAIN[L.top]["*"])
        : null,
    // told with shoulders of another colour, it has those and no bands round the arms
    plain = L.extras?.includes?.("shoulders") && cut?.[0] === "flightjacket",
    top = plain ? "bomber" : cut ? cut[0] : know("top", L.top),
    bottom =
      know(
        "bottom",
        L.bottom === "trousers"
          ? (BELOW[kit] ?? "trousers")
          : L.bottom === "skirt" && WARDROBE[kit]
            ? kit === "wuxia_xianxia"
              ? "qun"
              : "kneeskirt"
            : L.bottom === "underdress"
              ? (BENEATH[kit] ?? "gown")
              : L.bottom,
      ) ??
      cut?.[1] ??
      (top === "jumpsuit" ? "suitlegs" : null), // a jumpsuit is one piece
    hat = know("hat", L.hat === "hat" ? (HAT[kit] ?? "cap") : L.hat),
    beard = know("beard", L.beard),
    told = hair || bare || hex(L.hairColor);
  if (hat) R = wear(R, "hat", hat);
  else if (told || top) R = wear(R, "hat", null);
  if (hair || bare) R = wear(R, "hair", hair);
  else if (!hat && (told || top) && R.parts.some((x) => /^hair:under/.test(x)))
    R = wear(R, "hair", R.fem ? "long" : "crop");
  if (
    !hair &&
    !R.fem &&
    told + (top ?? "") &&
    /^hair:(messybun|bun|braidbun|plait|braids|twintails|pony|long|wavy|ringlets)/.test(
      R.parts.find((x) => x.startsWith("hair:")) ?? "",
    )
  )
    R = wear(R, "hair", "crop");
  // hair of a told colour is no bald head
  if (hex(L.hairColor) && !hair && !bare && !hat && !R.parts.some((x) => /^hair:(?!bald|buzz|under$)/.test(x)))
    R = wear(R, "hair", R.fem ? "long" : "tousled");
  if (beard && !R.fem) R = wear(R, "beard", beard);
  else if (R.fem || told) R = wear(R, "beard", null);
  if (top) {
    R = wear(R, "top", top);
    R = {
      ...R,
      parts: R.parts.filter(
        (x) => !/^extra:(apron|work|cloak|pauldrons|harness|hivis|gauze|bandana|scarf|pelt|basket)$/.test(x),
      ),
    };
    const now = R.parts.find((x) => x.startsWith("bottom:"))?.slice(7),
      dress = SKIRTED.has(now) || /^(robeskirt|qun|robes|techskirt|starskirt|ragskirt|wrapped)$/.test(now);
    // ...and nobody told in a waistcoat has a knight's legs and shield below it
    const plated = !ARMED_IN.has(top) && /^(plates|mail|greaves|armor|leatherarmor)$/.test(now);
    if (!bottom && (dress || plated)) R = wear(R, "bottom", BELOW[kit] ?? "trousers");
    if (!ARMED_IN.has(top) && !L.arm)
      R = { ...R, parts: R.parts.filter((x) => !/^extra:(shield|buckler|kiteshield|roundshield)$/.test(x)) };
  }
  // a blouse goes into the skirt; a tunic's own skirt would stand through it
  const blouse = R.fem && top === "tunic" && (bottom === "skirt" || bottom === "hem");
  if (blouse) R = wear(R, "top", "bodice");
  if (bottom) R = wear(R, "bottom", bottom);
  // glasses nobody spoke of, on somebody whose looks were told, are somebody else's
  if (told) R = { ...R, parts: R.parts.filter((x) => x !== "extra:glasses") };
  // ...and so are the bag and the headphones of whoever the clothes came from
  if (told || top)
    R = { ...R, parts: R.parts.filter((x) => !/^extra:(backpack|satchel|tote|briefcase|medkit|headphones|headset|umbrella)$/.test(x)) };
  for (const x of Array.isArray(L.extras) ? L.extras.slice(0, 4) : [])
    if (CLOTHES.extra.includes(x) && !R.parts.includes("extra:" + x)) R = toggle(R, "extra:" + x);
  // a short jacket over a shirt is worn open
  const open = { bomber: "openjacket", flightjacket: "openflight" }[top];
  if (open && R.parts.includes("extra:undershirt"))
    R = { ...wear(R, "top", open), parts: wear(R, "top", open).parts.filter((x) => x !== "extra:undershirt") };
  // nobody told in a tunic or in plate goes about with a wizard's staff nobody spoke of
  const staffed =
    !L.arm &&
    top &&
    !/^(robe|robes|vestments|hanfu|gown)$/.test(top) &&
    R.parts.some((x) => /^extra:(orb)?staff$/.test(x));
  if (staffed) R = { ...R, parts: R.parts.filter((x) => !/^extra:(orb)?staff$/.test(x)) };
  const held = staffed && ARMOURED.has(top) ? "sword" : L.arm;
  // fights with claws or fists: nothing in the hands (lib/drawn-as.ts)
  if (held === "none")
    R = {
      ...R,
      parts: R.parts.filter((x) => !x.startsWith("extra:") || !(GEAR.arms.includes(x.slice(6)) || GEAR.hands.includes(x.slice(6)))),
    };
  if (GEAR.arms.includes(held)) {
    const arm = held === "sword" && kit === "wuxia_xianxia" ? "jian" : held;
    R = {
      ...R,
      parts: [
        ...R.parts.filter(
          (x) => !x.startsWith("extra:") || !(GEAR.arms.includes(x.slice(6)) || GEAR.hands.includes(x.slice(6))),
        ),
        "extra:" + arm,
      ],
    };
  }
  // nobody in their teens is bald or bearded unless it is told
  if (L.young && !R.race) {
    if (!beard) R = wear(R, "beard", null);
    if (!hair && !bare && !hat && !R.parts.some((x) => /^hair:(?!bald|buzz|under$)/.test(x)))
      R = wear(R, "hair", R.fem ? "long" : "tousled");
  }
  const hc = hex(L.hairColor) ?? greyed(L, R, col) ?? (L.old ? "#a8a4a4" : L.mature && !L.hairStreak ? "#6e6664" : null);
  if (hc) {
    col.hair = hc;
    col.tip = lighter(hc, 0.28);
  }
  // a dyed streak is the second colour of the hair, in one band beside the face (folk.js)
  if (hex(L.hairStreak)) col.tip = L.hairStreak;
  if (hex(L.topColor)) {
    col.top = L.topColor;
    // (a plain black high-necked top has no pale band across it)
    col.trim = top === "sweater" ? L.topColor : top === "bomber" ? deeper(L.topColor) : lighter(L.topColor, 0.35);
  }
  // a coat or a jacket of no told colour is a sober one, not the seed's pink
  else if (/^(coat|jacket|longcoat|trench)$/.test(L.top ?? "") && !R.fem) {
    col.top = ["#4a3c32", "#3a4048", "#54483a", "#40362f"][R.parts.length % 4];
    col.trim = lighter(col.top, 0.35);
  }
  // armour told as bronze or black is that all over, not only on the sleeves under it
  if (ARMOURED.has(top) && hex(L.topColor)) {
    if (top === "lamellar") col.leather = deeper(L.topColor);
    if (top !== "cuirass") col.metal = L.topColor;
  }
  // powered armour is all plates
  if (top === "marine" && hex(L.topColor)) col.linen = L.topColor;
  if (hex(L.trimColor)) col.trim = L.trimColor;
  if (WAIST.includes(L.belt)) {
    R = { ...R, parts: [...R.parts.filter((x) => !WAIST.includes(x.slice(6))), "extra:" + L.belt] };
    if (hex(L.beltColor)) {
      col.sash = L.beltColor;
      // (the sash that comes with eastern robes)
      if (kit === "wuxia_xianxia" && !hex(L.cloakColor)) col.accent = L.beltColor;
    }
  }
  // robes told in two colors have the second in the sash too, not one of the setting's own
  else if (hex(L.trimColor) && kit === "wuxia_xianxia") col.sash = col.accent = L.trimColor;
  if (hex(L.cloakColor)) col.accent = L.cloakColor;
  if (blouse && hex(L.topColor)) col.linen = L.topColor;
  if (hex(L.underColor)) col.linen = L.underColor;
  if (R.parts.includes("extra:workapron")) col.dark = hex(L.apronColor) ?? col.leather;
  else if (hex(L.apronColor)) col.linen = L.apronColor;
  if (hex(L.wrapColor)) col.linen = L.wrapColor;
  if (hex(L.frontColor)) col.accent = L.frontColor;
  if (hex(L.shoeColor)) col.shoe = L.shoeColor;
  if (hex(L.bottomColor)) col.bottom = L.bottomColor;
  else if (
    hex(L.topColor) &&
    /^bottom:(robeskirt|qun|robes|gown|dressy|tassel|midi)$/.test(R.parts.find((x) => x.startsWith("bottom:")) ?? "")
  )
    col.bottom = deeper(L.topColor);
  // a hood of no told colour belongs to what is worn below it
  if (hat === "hood" && !hex(L.hatColor)) col.accent = col.top;
  if (hat && hex(L.hatColor))
    col[/^(fedora|flatcap)$/.test(hat) ? "trim" : hat === "douli" ? "wood" : /^(crown|circlet)$/.test(hat) ? "horn" : "accent"] = L.hatColor;
  if (hex(L.skin)) col.skin = L.skin;
  if (hex(L.eyes)) {
    face.iris = L.eyes;
    delete face.iris2;
  }
  if (L.old && !L.kid) face.mark = "elder";
  else if (L.mature) face.mark = "aged";
  else if (L.old === false)
    for (const k of ["mark", "mark2"]) if (/^(elder|aged|weathered)$/.test(face[k] ?? "")) delete face[k];
  if (FACE_PARTS.mark.includes(L.mark)) face.mark = L.mark;
  const kid = L.kid === true;
  if (kid || L.unarmed)
    R = {
      ...R,
      parts: R.parts.filter(
        (x) =>
          !(x.startsWith("extra:") && GEAR.arms.includes(x.slice(6)) && (kid || !/staff$/.test(x))) &&
          !(kid && x.startsWith("beard:")),
      ),
    };
  const shape = SHAPED[L.build]?.[R.fem ? 0 : 1] ?? R.shape,
    wide =
      R.wide *
      (L.build === "huge"
        ? 1.14
        : L.build === "wide"
          ? 1.13
          : L.build === "strong" && !R.fem
            ? 1.08
            : L.build === "slim"
              ? 0.96
              : 1),
    tall = kid
      ? 0.64
      : R.tall *
        (L.build === "huge"
          ? 1.1
          : L.height === "tall"
            ? 1.06
            : L.height === "short"
              ? 0.92
              : L.height === "small"
                ? 0.76
                : 1);
  let F = figureOf(cleanRecipe({ ...R, shape, kid, col, face, wide, tall, headK: kid ? 1.42 : R.headK }));
  // one of another people: the same clothes and bearing on them
  if (typeof L.race === "string" && Object.hasOwn(PEOPLES, L.race) && !R.race)
    F = makeKin(F, L.race, dice(seedOf(col.skin + col.hair + R.face.eye)), {
      fem: R.fem,
      kid,
      old: L.old,
      variant: L.animal,
      fur: hex(L.furColor),
    });
  // in the colours of whom they serve, over clothes of no colour of their own
  if (L.colours) F = inColours(F, L.colours, !!hex(L.topColor));
  if (L.gear) F = inGear(F, L.gear);
  // a sword goes in its sheath outside fights; a spear or a bow stays in the hand
  return {
    ...F,
    ...(hex(L.hairStreak) ? { made: { hair: "slick" } } : {}),
    ...(F.held === "one" &&
    (base.sheathes || F.parts.some((x) => /^extra:(sword|jian|dao|katana|scimitar|dirk)$/.test(x)))
      ? { sheathes: true }
      : {}),
    ...(base.kind ? { kind: base.kind } : {}),
  };
}
