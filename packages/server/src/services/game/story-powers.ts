// The setup's own powers, made the world's: the story's factions as its groups, and how war fits the setting.
//
// An ordinary game's brief is not written by the brief writer, so its world knew nothing of the two sides its story was
// about (Sonnet supernatural playtest, 2026-12-25: a deed for "the Court of Saint Agathe" was refused as an unknown
// group, and the feud was no war the world could keep). The setup reply says both, before anything is played.
import { worldBriefWarSchema, type CampaignFaction, type GameWorld, type WorldBrief } from "@marinara-engine/shared";

type Group = WorldBrief["groups"][number];
const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
const PLAIN = new Set(["of", "the", "and", "a"]);
const words = (text: string) => (text.toLowerCase().match(/\p{L}+/gu) ?? []).filter((word) => !PLAIN.has(word));

/** The setting's kind of group a faction is: as the setup says, else the one its name holds a word of. */
function kindOf(kinds: GameWorld["kit"]["groupKinds"], faction: CampaignFaction): string | undefined {
  const told = faction.kind;
  const named = new Set(words(faction.name));
  return (
    (told ? kinds.find((kind) => same(kind.id, told) || same(kind.label, told)) : undefined) ??
    kinds.find((kind) => words(kind.label).some((word) => named.has(word)))
  )?.id;
}

/** The brief with the setup's factions among its groups and its word on war; the same brief when it adds nothing. */
export function briefWithStoryPowers(
  game: Pick<GameWorld, "kit" | "brief">,
  setup: { factions?: readonly CampaignFaction[]; war?: unknown; seat?: string },
): WorldBrief {
  const { brief, kit } = game;
  const read = brief.war ? undefined : worldBriefWarSchema.safeParse(setup.war);
  const war = read?.success ? read.data : undefined;
  const fresh = (setup.factions ?? []).flatMap((faction): Group[] => {
    const kind = kindOf(kit.groupKinds, faction);
    if (!kind || brief.groups.some((group) => same(group.name, faction.name))) return [];
    return [
      {
        name: faction.name,
        kind,
        ...(setup.seat ? { seat: setup.seat } : {}),
        ...(faction.goal ? { note: faction.goal } : {}),
        ...(faction.hidden ? { hidden: true } : {}),
        allies: [],
        rivals: [],
      },
    ];
  });
  if (!war && !fresh.length) return brief;
  const groups = [...brief.groups, ...fresh];
  // The two sides of the setting's quarrel are each other's rivals.
  const sides = war && war.chance !== "never" ? war.sides : undefined;
  return {
    ...brief,
    ...(war ? { war } : {}),
    groups: groups.map((group) => {
      const rival = sides?.find((side) => !same(side, group.name));
      const foe = sides?.some((side) => same(side, group.name))
        ? groups.find((each) => same(each.name, rival ?? ""))
        : undefined;
      return foe && !group.rivals.includes(foe.name) ? { ...group, rivals: [...group.rivals, foe.name] } : group;
    }),
  };
}
