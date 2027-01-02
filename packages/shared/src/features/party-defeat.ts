// A lost fight is a turn in the story, not its end (the owner, 2026-12-25: "death shouldn't be the only possible
// outcome. What about story-based alternatives, capture, imprisonment, or otherwise?"). The Engine picks a fate that
// fits whoever won, another one each time, and the Game Master tells it or one the story asks for more.
import { PARTY_HELD_PROMPT } from "./party-held.js";

/** Who beat the party, as far as their names say. */
export type PartyVictor = "beast" | "law" | "raider" | "uncanny" | "machine" | "people";

// The order matters: a guard dog is a beast, a rogue sentry a machine.
const VICTORS: ReadonlyArray<[PartyVictor, RegExp]> = [
  [
    "machine",
    /\b(?:drones?|robots?|androids?|turrets?|mechs?|automatons?|constructs?|golems?|sentr(?:y|ies) (?:units?|bots?)|\w*bots?)\b/iu,
  ],
  [
    "beast",
    /\b(?:wol(?:f|ves)|bears?|boars?|rats?|spiders?|snakes?|adders?|vipers?|hounds?|dogs?|jackals?|hyenas?|lions?|tigers?|panthers?|crocodiles?|sharks?|scorpions?|hornets?|wasps?|beetles?|ticks?|bats?|hawks?|eagles?|crows?|lizards?|toads?|slugs?|worms?|leech(?:es)?|crabs?|elks?|bulls?|apes?|beasts?|broods?|swarms?|slimes?|oozes?)\b/iu,
  ],
  [
    "uncanny",
    /\b(?:ghosts?|ghouls?|skeletons?|zomb(?:ie|ies)|wraiths?|wights?|spect(?:re|er)s?|spirits?|undead|vampires?|lich(?:es)?|demons?|devils?|fiends?|revenants?|shades?|horrors?|cultists?|acolytes?|witch(?:es)?|warlocks?|necromancers?|haunts?|jiangshi|yao|fae|fairy|fairies)\b/iu,
  ],
  [
    "law",
    /\b(?:guards?|guardsm[ae]n|watchm[ae]n|constables?|police|officers?|cops?|sheriffs?|deput(?:y|ies)|soldiers?|troopers?|marshals?|bailiffs?|knights?|militia|enforcers?|security|agents?|inspectors?|wardens?|patrol(?:m[ae]n)?)\b/iu,
  ],
  [
    "raider",
    /\b(?:bandits?|robbers?|raiders?|thugs?|muggers?|brigands?|pirates?|thie(?:f|ves)|footpads?|cutthroats?|outlaws?|gang(?:sters?|ers?)?|smugglers?|slavers?|marauders?|scavengers?|scavs?|poachers?|highwaym[ae]n|bootleggers?|mobsters?|hijackers?)\b/iu,
  ],
];

/** What most of the winners are. `mindOf`: the mind of a foe the Engine knows by name (its bestiary's). */
export function partyVictor(names: readonly string[], mindOf?: (name: string) => string | undefined): PartyVictor {
  const count = new Map<PartyVictor, number>();
  for (const name of names) {
    const kind =
      VICTORS.find(([, words]) => words.test(name))?.[0] ?? (mindOf?.(name) === "instinct" ? "beast" : "people");
    count.set(kind, (count.get(kind) ?? 0) + 1);
  }
  return [...count].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "people";
}

const RESCUED =
  "somebody comes in time and gets them out: a face the story knows if one could be near, and they ask something for it";
const SPLIT =
  "the party is split: most of them get away or are left lying, and one companion is taken along, alive, as the reason to come after them";

export const PARTY_DEFEAT_FATES: Record<PartyVictor, readonly string[]> = {
  beast: [
    "the beasts are sated or driven off, and the party wakes torn up and lost, away from where it fell",
    "travellers or people who live near find them and nurse them, and a favour is owed",
    "they are dragged to a den as food for later, and come round inside it",
    RESCUED,
  ],
  law: [
    "arrested: they wake in a cell in the nearest town, with a charge, a name for who holds them and a day it will be heard",
    "let go for a price: a fine, a debt or a banishment",
    "offered a bargain in irons: work off the charge on a job nobody else will take",
    SPLIT,
  ],
  raider: [
    "robbed and left in the road alive",
    "driven off: the foes hold the place, or have what the party came for, and will be readier next time",
    "taken captive to the hideout, to be ransomed or sold",
    "made to work for the ones who beat them, under watch",
    SPLIT,
    RESCUED,
  ],
  uncanny: [
    "kept alive for a purpose: bound for a rite, a hunger or a master who wants to see them",
    "they wake somewhere else, hours gone, with a mark or a promise none of them remembers giving",
    "let live on a bargain spoken over them as they fell",
    RESCUED,
    SPLIT,
  ],
  machine: [
    "locked up as intruders to be processed, in a cell that runs by a routine",
    "thrown out and shut out, with what they came for further away and the alarm raised",
    "left for dead, and picked out of the wreck by people who live off such places",
    SPLIT,
  ],
  people: [
    "taken prisoner to be questioned by whoever sent these foes",
    "left alive as a message, with something taken that mattered",
    "spared on a demand: a debt, a promise, an enemy's errand",
    "driven off: the foes hold the place, or have what the party came for, and will be readier next time",
    SPLIT,
    RESCUED,
  ],
};

const START = "Defeat: ";
const STORY_GOES_ON = "losing the fight changes the story but does not end the game.";

/**
 * The recap's line that tells the Game Master what losing means. For the Game Master alone, and one line, so the Combat
 * Result card can leave it out. `before`: the fights lost earlier in this game, so the same fate does not come twice
 * running.
 */
export function partyDefeatLine(options: {
  foes: readonly string[];
  before: number;
  seed: string;
  yielded?: boolean;
  permadeath?: boolean;
  mindOf?: (name: string) => string | undefined;
  /** The ruleset's own rest for a night, by its name, in a game on a ruleset: its sheets have no [mend:]. */
  rest?: string;
}): string {
  const victor = partyVictor(options.foes, options.mindOf);
  const fates = PARTY_DEFEAT_FATES[victor];
  let hash = 0x811c9dc5;
  for (const char of options.seed) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  const fate = fates[(hash + options.before) % fates.length]!;
  return [
    `${START}${STORY_GOES_ON}`,
    options.permadeath
      ? "This game allows character death, so one companion may die from this defeat if these foes would kill. The player's own character never dies here."
      : "No party member dies from this defeat unless this recap says they are dead. Everyone else is beaten and hurt, but alive.",
    options.yielded
      ? "They are prisoners now: say where they are held, by whom and what for."
      : `What could follow from these foes: ${fate}. Tell that, or another fate (capture, prison, ransom, robbery, a debt, a rescue, being left for dead) that follows better from who won, what they want and what the party was after.${fate === RESCUED ? "" : " Do not use a kind stranger who finds them and carries them home."}`,
    'Make the defeat cost something the party can win back. Write what is taken with [inventory: action="remove" ...], never take everything they own, and decide who has it now.',
    `Write the time that passed with [world: hours="N"] or [world: days="N"], where they are now with [place: name="..."] (for a hideout, a den or a prison to break out of room by room, [map: kind="dungeon" name="..."] instead), and ${options.rest ? `[sheet: who="party" op="rest" rest="${options.rest}"]` : `[mend: who="party" amount="half"]`} if someone cared for them or they lay there overnight.`,
    PARTY_HELD_PROMPT,
    "Keep the main story going: the winning side gains an advantage from the defeat, and the party learns something new.",
    "End the reply with the party awake and at least two ways forward to choose from (escape, bargain, wait, call for help). Do not choose the way out for them.",
  ].join(" ");
}

/** Whether a recap's line is the defeat's, which the player is not shown (fights before 2027-01-02 were told in the second
 *  wording). */
export const isPartyDefeatLine = (line: string) =>
  [STORY_GOES_ON, "losing changes the story"].some((words) => line.trim().startsWith(`${START}${words}`));

/** How many fights these messages tell as lost. */
export const lostFightsIn = (contents: Iterable<string>): number => {
  let lost = 0;
  for (const content of contents) lost += (content.match(/^OUTCOME: DEFEAT\b/gmu) ?? []).length;
  return lost;
};
