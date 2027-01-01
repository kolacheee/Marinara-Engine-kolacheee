import type { CreaturePack, CreaturePackCreature } from "@marinara-engine/shared";

/** Combat IDs can differ from card IDs. A name fallback is safe only when unambiguous. */
export function findPartySpriteMember<T extends { id: string; name: string }>(
  members: readonly T[],
  id: string,
  name: string,
): T | null {
  const exact = members.find((member) => member.id === id);
  if (exact) return exact;
  const normalized = name.trim().toLocaleLowerCase();
  const matches = members.filter((member) => member.name.trim().toLocaleLowerCase() === normalized);
  if (matches.length) return matches.length === 1 ? matches[0]! : null;
  // the story and the fights shorten a card's name: "Bram (my version)" or "Bram Hollis" fights as "Bram"
  const short = (each: string) =>
    each
      .trim()
      .toLocaleLowerCase()
      .replace(/\s*\([^)]*\)\s*$/u, "");
  const wanted = short(name);
  if (!wanted) return null;
  const near = members.filter((member) => short(member.name) === wanted);
  if (near.length) return near.length === 1 ? near[0]! : null;
  const starts = members.filter((member) => short(member.name).startsWith(`${wanted} `));
  return starts.length === 1 ? starts[0]! : null;
}

/** Scene slots follow party order, including members without validated art. Never promote a
 * follower's sheet into the leader's slot or collapse gaps between members. */
export function partySpriteMemberSheets<T extends { id: string; name: string }>(
  members: readonly T[],
  sheetFor: (id: string, name: string) => string | null,
): readonly (string | null)[] {
  return members.map((member) => sheetFor(member.id, member.name));
}

/** The settings that have people of their own to draw. */
const FIGURE_KITS = [
  "high_fantasy",
  "wuxia_xianxia",
  "post_apocalyptic",
  "modern_day",
  "cyberpunk",
  "space_opera",
  "the_1920s",
] as const;
type FigureKit = (typeof FIGURE_KITS)[number];
const FAMILY_FIGURES: Readonly<Record<string, FigureKit>> = {
  fantasy: "high_fantasy",
  wuxia: "wuxia_xianxia",
  wasteland: "post_apocalyptic",
  modern: "modern_day",
  scifi: "space_opera",
  jazz_age: "the_1920s",
};
/** A game without a kit, or with a made one: the first of these its genre and setting speak of. */
const SETTING_WORDS: ReadonlyArray<readonly [FigureKit, RegExp]> = [
  ["cyberpunk", /\bcyber|\bneon\b|\bmegacit|\bmegacorp/i],
  ["post_apocalyptic", /\bpost[\s-]?apocal|\bwasteland|\bapocalyp/i],
  ["wuxia_xianxia", /\bwuxia|\bxianxia|\bjianghu|\bcultivation\b|\bsamurai|\bfeudal japan/i],
  ["the_1920s", /\b1920s?\b|\bjazz age|\bprohibition|\broaring twenties|\bnoir\b/i],
  ["space_opera", /\bsci[\s-]?fi|\bscience fiction|\bspace\b|\bstarship|\bgalactic|\binterstellar|\bfuturistic/i],
  ["modern_day", /\bmodern|\burban|\bcontemporary|\bpresent[\s-]day|\bslice of life|\bhigh school|\bsuperhero/i],
];

/** Whose clothes and weapons a game's people have: its kit's, else its kit's family's, else what its genre and setting
 *  speak of. Null when nothing says (fantasy is drawn then). */
export function figureKit(
  kitId: string | null | undefined,
  family?: string | null,
  ...about: Array<string | null | undefined>
): string | null {
  const own = FIGURE_KITS.find((each) => each === kitId);
  if (own) return own;
  // a zombie apocalypse's survivors wear what they wore when it began, not wasteland scrap
  if (kitId === "modern_supernatural" || kitId === "zombie_outbreak" || kitId === "nuclear_winter" || kitId === "drowned_world") return "modern_day";
  const said = SETTING_WORDS.find(([, words]) => about.some((text) => text && words.test(text)))?.[0];
  // science fiction is starships or neon streets: the words tell which
  if (family && (family !== "scifi" || !said)) return FAMILY_FIGURES[family] ?? said ?? null;
  return said ?? null;
}

/** Shipped, trusted walk sheets use the same crop contract as validated card art. who: somebody besides the leader; their
 * 3D figure is made from this name, so it stays theirs when the party changes. */
export function defaultPartySpriteArt(
  kitId: string | null | undefined,
  slot: number,
  baseUrl = "/",
  who = "",
  /** What their card says they look like (lib/figure-look.ts), for the 3D figure to wear. */
  look = "",
): { pack: CreaturePack; creature: CreaturePackCreature } {
  const kit = FIGURE_KITS.find((each) => each === kitId) ?? figureKit(kitId) ?? "high_fantasy";
  const index = Number.isInteger(slot) && slot >= 0 ? slot % 4 : 0;
  const id = `party-${kit}-${index}`;
  const creature: CreaturePackCreature = {
    id,
    match: [id],
    size: "medium",
    w: 1,
    h: 2,
    frames: 3,
    variants: [{ sheet: id, x: 0, y: 0 }],
  };
  return {
    creature,
    pack: {
      creaturePackVersion: 1,
      id,
      name: id,
      version: 1,
      tileSize: 120,
      sheets: [
        {
          id,
          png: `${baseUrl}party-sprites/${kit}/${index}.png${who.trim() ? `?who=${encodeURIComponent(who.trim())}${look ? `&look=${encodeURIComponent(look)}` : ""}` : ""}`,
          width: 360,
          height: 960,
        },
      ],
      creatures: [creature],
    },
  };
}
