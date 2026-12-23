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
  return matches.length === 1 ? matches[0]! : null;
}

/** Scene slots follow party order, including members without validated art. Never promote a
 * follower's sheet into the leader's slot or collapse gaps between members. */
export function partySpriteMemberSheets<T extends { id: string; name: string }>(
  members: readonly T[],
  sheetFor: (id: string, name: string) => string | null,
): readonly (string | null)[] {
  return members.map((member) => sheetFor(member.id, member.name));
}

/** Shipped, trusted walk sheets use the same crop contract as validated card art. who: somebody besides the leader; their
 * 3D figure is made from this name, so it stays theirs when the party changes. */
export function defaultPartySpriteArt(
  kitId: string | null | undefined,
  slot: number,
  baseUrl = "/",
  who = "",
): { pack: CreaturePack; creature: CreaturePackCreature } {
  const kits = [
    "high_fantasy",
    "wuxia_xianxia",
    "post_apocalyptic",
    "modern_day",
    "cyberpunk",
    "space_opera",
    "the_1920s",
  ];
  const kit = kitId === "modern_supernatural" ? "modern_day" : kits.includes(kitId ?? "") ? kitId! : "high_fantasy";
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
          png: `${baseUrl}party-sprites/${kit}/${index}.png${who.trim() ? `?who=${encodeURIComponent(who.trim())}` : ""}`,
          width: 360,
          height: 960,
        },
      ],
      creatures: [creature],
    },
  };
}
