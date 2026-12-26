// The setup's own powers, made the world's: the story's factions as its groups, and how war fits the setting.
//
// An ordinary game's brief is not written by the brief writer, so its world knew nothing of the two sides its story was
// about (Sonnet supernatural playtest, 2026-12-25: a deed for "the Court of Saint Agathe" was refused as an unknown
// group, and the feud was no war the world could keep). The setup reply says both, before anything is played.
import { z } from "zod";
import {
  readStoryPlot,
  worldBriefWarSchema,
  WORLD_SERVICE_PAYS,
  worldHomeTag,
  WORLD_ORDERS_DAYS,
  worldServiceTag,
  type CampaignFaction,
  type GameWorld,
  type StoryPlot,
  type StoryThread,
  type WorldBrief,
  type WorldPresent,
} from "@marinara-engine/shared";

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
        ...(faction.colors ? { colors: faction.colors.slice(0, 60) } : {}),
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

/** Words that give a hidden side of the story away in what the player reads before the first turn. */
const GIVES_AWAY =
  /\b(?:hidden|secret|unseen|underground|shadow|supernatural|undead|night) (?:war|feud|world|societ(?:y|ies)|court|conflict|struggle|side)s?\b|\b(?:vampires?|werewol(?:f|ves)|masquerade)\b/iu;

/**
 * What the setup wrote for the player with the story's secrets taken out: HUD widgets that count down a hidden quarrel,
 * and sentences of the cards that tell of it (Sonnet vampire playtest, 2026-12-25: "Feud Tension 1/6" on the screen and
 * "pulls him into the town's hidden war" on a card, before the first turn). Only where the setup hides a faction or its
 * war, and never a word the player's own setup used.
 */
export function setupSecretsKept<
  Card extends { shortDescription?: string },
  Widget extends { id: string; label: string },
>(
  setup: { cards: readonly Card[]; widgets: readonly Widget[] },
  secret: { factions?: readonly CampaignFaction[]; clocks?: ReadonlyArray<{ name: string }>; war?: unknown },
): { cards: Card[]; widgets: Widget[] } {
  const war = worldBriefWarSchema.safeParse(secret.war);
  const hidden = (secret.factions ?? []).filter((faction) => faction.hidden).map((faction) => faction.name);
  if (!hidden.length && !(war.success && war.data.hidden))
    return { cards: [...setup.cards], widgets: [...setup.widgets] };
  const names = [...hidden, ...(war.success && war.data.hidden ? (war.data.sides ?? []) : [])].map((name) =>
    name.replace(/^the\s+/iu, "").toLowerCase(),
  );
  const tells = (text: string) => GIVES_AWAY.test(text) || names.some((name) => text.toLowerCase().includes(name));
  const clocks = new Set((secret.clocks ?? []).map((clock) => clock.name.trim().toLowerCase()));
  return {
    cards: setup.cards.map((card) => {
      if (!card.shortDescription || !tells(card.shortDescription)) return card;
      const kept = card.shortDescription.split(/(?<=[.!?])\s+/u).filter((sentence) => !tells(sentence));
      return { ...card, shortDescription: kept.join(" ") };
    }),
    widgets: setup.widgets.filter(
      ({ id, label }) =>
        !tells(label) &&
        !clocks.has(label.trim().toLowerCase()) &&
        !/\b(?:feud|war)\b/iu.test(`${label} ${id.replace(/_/gu, " ")}`),
    ),
  };
}

const setupHomeSchema = z.object({
  words: z.string().trim().min(2).max(120),
  how: z.enum(["start", "rented", "provided"]),
  group: z.string().trim().max(80).optional().catch(undefined),
  duty: z.string().trim().max(200).optional().catch(undefined),
  rent: z.string().trim().max(60).optional().catch(undefined),
});

/**
 * Where the setup says the player's character lives as the game begins, as the Engine's own home tag: the Game Master of
 * the bunker game wrote none, and the free room and its duties were nobody's (Sonnet playtest, 2026-12-25). Null without
 * one that reads.
 */
export function setupHomeTag(game: Pick<GameWorld, "world">, home: unknown, owner: string): string | null {
  const read = setupHomeSchema.safeParse(home);
  const place = game.world.places.find((each) => each.id === game.world.startId);
  if (!read.success || !place || !owner.trim()) return null;
  const { words, how, group, duty, rent } = read.data;
  // A rented room with no rent told is not known to cost anything: left to the Game Master.
  if (how === "rented" && !/\d/u.test(rent ?? "")) return null;
  return worldHomeTag({
    words,
    place: place.name,
    owners: [owner],
    how,
    kind: "home",
    ...(how !== "start" && /\d/u.test(rent ?? "") ? { price: rent } : {}),
    ...(how === "provided" ? { by: group || `the people of ${place.name}`, ...(duty ? { duty } : {}) } : {}),
  });
}

const setupServiceSchema = z.object({
  role: z.string().trim().min(2).max(80),
  group: z.string().trim().min(2).max(80),
  rank: z.string().trim().max(60).optional().catch(undefined),
  unit: z.string().trim().max(60).optional().catch(undefined),
  duty: z.string().trim().max(200).optional().catch(undefined),
  pay: z.enum(WORLD_SERVICE_PAYS).optional().catch(undefined),
});
/** Whom the setup says the player's character serves as the game begins (a kingdom, an army, a firm), or null. */
export function setupServiceTag(service: unknown): string | null {
  const read = setupServiceSchema.safeParse(service);
  return read.success ? worldServiceTag({ ...read.data, service: read.data.role }) : null;
}

/** Who gives a party in service its orders, by title. */
const ORDER_GIVER =
  /\b(?:sergeants?|sgt|corporal|lieutenant|captain|major|colonel|commander|commandant|marshal|general|admiral|quartermaster|warden|handler|superintendent|chief inspector|director)\b/iu;
const plain = (words: string) =>
  ` ${words
    .toLowerCase()
    .replace(/^the\s+/u, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()} `;
/** Whether a thread is a job for a group: asked for by them (`only`: they are the one employer, so an officer's order is
 *  theirs), or told as done for them. */
export const storyThreadFor = (
  thread: Partial<Pick<StoryThread, "from" | "goal" | "note">> | undefined,
  group: string,
  only: boolean,
  note?: string,
): boolean =>
  (only && ORDER_GIVER.test(thread?.from ?? "")) ||
  plain(thread?.from ?? "").includes(plain(group)) ||
  plain([thread?.goal, thread?.note, note].join(" ").replace(/\bthe\b/giu, "")).includes(` for${plain(group)}`);

/** The duties a reply did by closing a quest it was for, as the tags it left out: a job run for the group that houses
 *  or employs the party counts though the reply only closed its thread (Sonnet bunker playtest, 2026-12-25). A quest for
 *  them that is opened or moved on says the party is out on it (Sonnet army playtest, 2026-12-26). */
export function dutiesByQuest(before: Pick<StoryPlot, "threads">, reply: string, present: WorldPresent): string {
  if (/\[world:[^\]]*\bduty\s*=\s*["']?(?:done|refused)/iu.test(reply)) return "";
  const after = readStoryPlot([reply], before.threads);
  const moved = after.threads.filter((thread) => thread.goal && thread.moved > 0);
  if (!after.ended.length && !moved.length) return "";
  const groups = new Map<string, { served?: number; ordered?: number }>([
    ...(present.homes ?? []).flatMap((home) => (home.how === "provided" && home.by ? [[home.by, home] as const] : [])),
    ...(present.service ?? []).map((service) => [service.group, service] as const),
  ]);
  return [...groups]
    .flatMap(([group, { served, ordered }]) => {
      // asked for by them, or told as done for them: a job against them is none of theirs. A sergeant's or a captain's
      // order is the only employer's there is, though the thread names just the man.
      const only = present.service?.length === 1 && present.service[0]!.group === group;
      const theirs = (thread: Parameters<typeof storyThreadFor>[0], note?: string) =>
        storyThreadFor(thread, group, only, note);
      const told = (words: string) => words.replace(/["[\]]/gu, "").slice(0, 160);
      const over = after.ended.filter((quest) =>
        theirs(
          before.threads.find((each) => each.name === quest.name),
          quest.note,
        ),
      );
      const job = over.find((quest) => quest.outcome === "done") ?? over[0];
      if (job) {
        // (told the day before its thread is closed, it is the same job)
        const how = job.outcome === "done" ? "done" : "failed";
        // (one that failed is another: days rested since, which the ledger has not heard of yet, are the same day to it)
        if (how === "done" && served === present.day && ordered === undefined) return [];
        return [`\n[world: duty="${how}" group="${told(group)}" note="${told(job.note ?? job.name)}"]`];
      }
      const run = moved.find((thread) => theirs(thread));
      if (!run || (ordered ?? 0) >= Math.max(run.until ?? 0, present.day + WORLD_ORDERS_DAYS)) return [];
      const until = run.until ? ` until="${run.until}"` : "";
      return [`\n[world: duty="begun" group="${told(group)}"${until} note="${told(run.name)}"]`];
    })
    .join("");
}
