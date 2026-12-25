// Deeds that become history (the owner, 2026-12-25): what the party did is told, sung and written about, grows as it
// travels, ends up in the past any local tells, and is put up in stone where it saved a town. Those it wronged keep a
// grudge and act on it. Read from the ledger like the rest of the living world; the Game Master adds what only the story
// knows with `[world: legend=...]` and `[world: grudge=...]`.
import type { GameWorld } from "./game-world.js";
import type { WorldDeed, WorldLedgerEntry, WorldPresent } from "./ledger.js";
import { worldKitArtFamily } from "./art-family.js";
import { worldTravelDays } from "./engine.js";

export type WorldSagaMood = "praise" | "shame" | "awe";
/** Something the party did that people tell. */
export interface WorldSaga {
  day: number;
  /** The settlement it happened at. Left out when nobody knows where. */
  placeId?: string;
  text: string;
  mood: WorldSagaMood;
  /** 1 (local talk) to 3 (told for generations). */
  weight: number;
}
/** Somebody the party wronged, who has not let it go. */
export interface WorldGrudge {
  /** A group or a person. */
  who: string;
  over: string;
  /** The day it began. */
  day: number;
  /** How far they have gone: how many times they have made a move. */
  moves: number;
  /** The day of their last move. */
  last: number;
  settled?: true;
}

type Told = Pick<WorldSaga, "mood" | "weight"> & { say: (entry: WorldLedgerEntry) => string };
const DEED_TOLD: Partial<Record<WorldDeed, Told>> = {
  help: { mood: "praise", weight: 1, say: (e) => `The party stood by ${e.group}` },
  ally: { mood: "praise", weight: 1, say: (e) => `The party joined with ${e.group}` },
  befriend: { mood: "praise", weight: 2, say: (e) => `The party made peace between ${e.group} and ${e.with}` },
  set_against: { mood: "shame", weight: 1, say: (e) => `The party set ${e.group} against ${e.with}` },
  improve: { mood: "praise", weight: 2, say: (e) => `The party did ${e.place} good` },
  damage: { mood: "shame", weight: 2, say: (e) => `The party did ${e.place} harm` },
  hinder: { mood: "shame", weight: 1, say: (e) => `The party crossed ${e.group}` },
  betray: { mood: "shame", weight: 3, say: (e) => `The party betrayed ${e.group}` },
  take: { mood: "awe", weight: 2, say: (e) => `The party took ${e.place} for ${e.group}` },
  destroy: { mood: "awe", weight: 3, say: (e) => `The party brought ${e.group} to its end` },
  crown: { mood: "awe", weight: 3, say: (e) => `The party made ${e.who} the head of ${e.group}` },
  fall: { mood: "awe", weight: 3, say: (e) => `${e.place} fell to ruin with the party there` },
};
/** The deeds a group holds against the party. */
const WRONGS: ReadonlySet<string> = new Set(["hinder", "betray", "destroy"]);

/** The most sagas kept: small, old ones are forgotten first. */
const SAGAS_KEPT = 40;
export function worldSagaTold(present: WorldPresent, saga: WorldSaga): void {
  const sagas = [...(present.sagas ?? []), saga];
  while (sagas.length > SAGAS_KEPT) {
    const least = Math.min(...sagas.slice(0, -5).map((each) => each.weight));
    sagas.splice(
      sagas.findIndex((each) => each.weight === least),
      1,
    );
  }
  present.sagas = sagas;
}

/** A wrong done to somebody: a new grudge, or fresh fuel for one they had. */
export function worldWronged(present: WorldPresent, who: string, over: string): void {
  const grudges = (present.grudges ??= []);
  const had = grudges.find((each) => each.who.toLowerCase() === who.toLowerCase());
  if (had) {
    had.over = over;
    delete had.settled;
  } else grudges.push({ who, over, day: present.day, moves: 0, last: present.day });
}

/** What a deed of the party leaves behind: a tale, and a grudge with whoever it was done to. Gives the tale. */
export function worldDeedTold(
  present: WorldPresent,
  entry: WorldLedgerEntry,
  placeId: string | undefined,
): string | undefined {
  const told = entry.deed ? DEED_TOLD[entry.deed] : undefined;
  if (!told) return undefined;
  const text = `${told.say(entry)}${entry.note ? `: ${entry.note}` : ""}`.replace(/[.\s]+$/u, "");
  worldSagaTold(present, {
    day: present.day,
    ...(placeId ? { placeId } : {}),
    text: `${text}.`,
    mood: told.mood,
    weight: told.weight,
  });
  const group = entry.group;
  if (group && WRONGS.has(entry.deed!)) {
    // A group that is gone has no more to say; those it leaves behind do.
    const who = entry.deed === "destroy" ? `what is left of ${group}` : group;
    // One small slight is let go; the second is not.
    if (entry.deed !== "hinder" || (present.standing[group] ?? 0) <= -20)
      worldWronged(present, who, entry.note || text);
  }
  // Two good turns and a group that thinks well of the party again lets it go.
  if (group && (entry.deed === "help" || entry.deed === "ally") && (present.standing[group] ?? 0) >= 0)
    worldGrudgeSettled(present, group);
  return `${text}.`;
}

export function worldGrudgeSettled(present: WorldPresent, who: string): void {
  const found = worldGrudgeNamed(present, who);
  if (found) found.settled = true;
}
export const worldGrudgeNamed = (present: Pick<WorldPresent, "grudges">, who: string | undefined) =>
  who
    ? present.grudges?.find((each) => !each.settled && each.who.toLowerCase() === who.trim().toLowerCase())
    : undefined;

/** `[world: legend=...]` and `[world: grudge=...]`, folded. */
export function worldLegendFolded(present: WorldPresent, entry: WorldLedgerEntry, placeId: string | undefined): void {
  if (entry.legend) {
    const weight = Math.max(1, Math.min(3, Math.round(Number(entry.by) || 2)));
    const mood = entry.mood === "shame" || entry.mood === "awe" ? entry.mood : "praise";
    worldSagaTold(present, { day: present.day, ...(placeId ? { placeId } : {}), text: entry.legend, mood, weight });
    present.renown += weight - 1;
    return;
  }
  if (!entry.grudge) return;
  if (entry.end) return worldGrudgeSettled(present, entry.grudge);
  const had = worldGrudgeNamed(present, entry.grudge);
  if (entry.moved && had) {
    had.moves += 1;
    had.last = present.day;
  } else if (entry.over) worldWronged(present, entry.grudge, entry.over);
}

/** Days before a tale is made of something, and before it is put up in stone. */
const TALE_AFTER = 4;
const STONE_AFTER = 21;
/** A tale this old is part of the past any local tells. */
const PAST_AFTER = 180;

export interface WorldTaleHeard {
  saga: WorldSaga;
  ago: number;
  /** How far it has travelled: "true" to what happened, "grown", or "changed" past knowing. */
  told: "true" | "grown" | "changed";
}
/** The tales of the party told in a settlement by now: the greatest first, then the newest. */
export function worldTalesHere(
  game: GameWorld,
  present: WorldPresent,
  homeId: string | undefined,
  limit = 3,
): WorldTaleHeard[] {
  if (!homeId || !present.sagas?.length) return [];
  const travel = worldTravelDays(game, homeId);
  return present.sagas
    .flatMap((saga): WorldTaleHeard[] => {
      const way = saga.placeId === undefined || saga.placeId === homeId ? 0 : travel.get(saga.placeId);
      // A small thing is only talked of near where it happened.
      if (way === undefined || way > [0, 8, 30, 120][saga.weight]!) return [];
      const ago = present.day - saga.day;
      if (ago < TALE_AFTER + way) return [];
      // Local talk dies down in a season; the great tales do not.
      if (saga.weight === 1 && ago > 60) return [];
      return [{ saga, ago, told: way <= 5 && ago < PAST_AFTER ? "true" : way <= 25 ? "grown" : "changed" }];
    })
    .sort((a, b) => b.saga.weight - a.saga.weight || a.ago - b.ago)
    .slice(0, limit);
}

/** What the party did here that the people put up in stone: the greatest good it did this settlement. */
export function worldMonument(present: Pick<WorldPresent, "sagas" | "day">, placeId: string): WorldSaga | undefined {
  const here = (present.sagas ?? []).filter(
    (saga) => saga.placeId === placeId && saga.mood === "praise" && present.day - saga.day >= STONE_AFTER,
  );
  if (here.reduce((sum, saga) => sum + saga.weight, 0) < 3) return undefined;
  return [...here].sort((a, b) => b.weight - a.weight || a.day - b.day)[0];
}
/** Every settlement with a monument to the party, and what it is for. */
export function worldMonuments(present: Pick<WorldPresent, "sagas" | "day">): Record<string, string> {
  const ids = new Set((present.sagas ?? []).flatMap((saga) => (saga.placeId ? [saga.placeId] : [])));
  return Object.fromEntries(
    [...ids].flatMap((id) => {
      const saga = worldMonument(present, id);
      return saga ? [[id, saga.text] as const] : [];
    }),
  );
}
/** The party's great deeds that are long enough ago to be history. */
export const worldDeedsPast = (present: Pick<WorldPresent, "sagas" | "day">): WorldSaga[] =>
  (present.sagas ?? []).filter((saga) => saga.weight >= 2 && present.day - saga.day >= PAST_AFTER);

/** How people pass on a tale in each kind of setting. */
const TELLERS: Record<string, string> = {
  wuxia: "a storyteller's piece in the teahouses, verses on a wall",
  modern: "posts and videos, a story in the local news, talk at the bar",
  jazz_age: "a newspaper column, a song the band plays, talk over drinks",
  wasteland: "a story by the fire, a voice on the radio, a name painted on a wall",
  scifi: "a spacers' song, a clip that goes round the net, talk on the docks",
};
/** How often somebody with a grudge makes a move: sooner the more they hate, and not before a week. */
const moveDue = (present: WorldPresent, grudge: WorldGrudge) =>
  present.day - grudge.last >= (grudge.moves === 0 ? 7 : 14 + ((grudge.who.length * 7 + grudge.moves * 5) % 15));
const MOVES = [
  "something small and pointed: a door shut in their faces, a rumour spread, a warning delivered, somebody watching them",
  "something that costs the party: a price on their heads, a friend or a business of theirs leaned on, goods taken or burned",
  "a reckoning: hired blades, or they come in person, to fight or to be answered",
];

/** For the Game Master: what is told of the party here, the monument to it, and who has not forgiven it. */
export function worldLegendLines(game: GameWorld, present: WorldPresent, homeId: string | undefined): string[] {
  const family = worldKitArtFamily(game.kit) ?? "";
  const tales = worldTalesHere(game, present, homeId);
  const monument = homeId ? worldMonument(present, homeId) : undefined;
  const grudges = (present.grudges ?? []).filter((each) => !each.settled);
  const due = grudges.filter((each) => moveDue(present, each)).sort((a, b) => a.last - b.last)[0];
  return [
    ...(tales.length
      ? [
          `- What is told of the party here (${TELLERS[family] ?? "a ballad in the taverns, talk at the well"}); let strangers bring it up now and then, not every scene:`,
          ...tales.map(
            ({ saga, told }) =>
              `  - ${saga.text}${told === "true" ? "" : told === "grown" ? " (it has grown in the telling: bigger numbers, braver words, a detail or two wrong)" : " (hardly to be recognised by now: wrong names, wrong place, somebody else's part in it)"}${saga.mood === "shame" ? " People here think less of the party for it." : ""}`,
          ),
        ]
      : []),
    ...(monument
      ? [`- In the square here stands a statue to the party, with a plaque, for this: ${monument.text}`]
      : []),
    ...(grudges.length
      ? [
          `- Not forgiven: ${grudges
            .slice(-5)
            .map((each) => `${each.who}, over this: ${each.over.replace(/[.\s]+$/u, "")}`)
            .join("; ")}.`,
        ]
      : []),
    ...(due
      ? [
          `- ${due.who} can make a move against the party when a scene gives them the chance (not in the middle of something else): ${MOVES[Math.min(2, due.moves)]}. The party can fight it, talk, pay or make amends. Once it has happened, add [world: grudge="${due.who}" moved="what they did"]; when it is truly settled, [world: grudge="${due.who}" end="settled"].`,
        ]
      : []),
  ];
}

/** The rules for the two tags, with the ledger's own. */
export const worldLegendInstructions = (): string[] => [
  `- When the party does something a town will go on telling (a beast slain, a cordon broken, a swindle laid open before a crowd, a massacre), and no deed above fits: [world: legend="One sentence of what they did" place="Name" mood="praise" by="2"], mood praise, shame or awe, by 1 (local talk) to 3 (told for generations). At most one or two a chapter: ordinary work is no legend.`,
  `- When somebody will not forgive the party (a rival humbled, a dead man's kin): [world: grudge="Their name" over="what the party did"].`,
];
