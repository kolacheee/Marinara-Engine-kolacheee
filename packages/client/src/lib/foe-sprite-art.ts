import { creatureArtVariant } from "@marinara-engine/shared";
import { defaultPartySpriteArt } from "./party-sprite-member";

type Art = ReturnType<typeof defaultPartySpriteArt>;
const roles =
  /\b(gangster|hood|goon|thug|enforcer|heavy|crook|bootlegger|cop|officer|guard|agent|soldier|mercenary|pirate|raider|bandit|assassin|ganger|merc|trooper|smuggler|lookout|brigand|cutthroat|acolyte|cultist|biker|netrunner|samurai|monk|scavenger|slaver|kid|punk|runner|thief|pickpocket|boss|captain|chief|fixer|hitman|sniper|gunman|gunner|shooter|brawler|bruiser|duelist|swordsman|scout|sentry|marauder|outlaw|highwayman|rogue|knight|warrior|archer|sellsword|ronin|ninja|yakuza|mobster|dealer|zealot|cutpurse|foreman|overseer|warlord|sheriff|deputy|marshal|matron|preacher|priest|medic|trader|merchant|warden|jailer|taskmaster|ringleader)\b/i;
// A capitalized unknown word is not enough evidence: it may be an invented beast.
const givenNames =
  /^(benny|mick|frankie|frank|john|jack|james|tom|thomas|sam|samuel|joe|joseph|tony|anthony|michael|mike|robert|bob|william|bill|david|henry|george|charlie|charles|eddie|edward|arthur|alice|anna|mary|jane|sarah|nell|nora|rosa|maria|mei|li|wei)$/i;
const nonhuman =
  /\b(rats?|gnatcam|drone|slick|beast|monster|machine|robot|automaton|turret|golem|construct|wolf|wolves|dog|hound|cat|bear|boar|spider|snake|serpent|dragon|drake|goblin|orc|ogre|troll|skeleton|zombie|ghost|specter|demon|devil|slime|ooze|bat|swarm|alien|android|cyborg)\b/i;
const nonhumanEmoji = /[🐀🐁🐭🐺🐕🐈🐻🐗🕷🐍🐉🐲👹👺👻👽🤖🧟🦇🦑🦈]/u;
// A held weapon is a person's (a beast's own teeth come as its own emoji, which nonhumanEmoji turns away first).
const personEmoji = /[🕴🧢👤👥🥷💂👮🧔👨👩🧑👴👵👲👳🕵👷🤵👰🦸🦹🔪🗡🔫🏹⚔]/u;

/** Creature matches and portraits are resolved by the caller before this conservative fallback. */
export function foeSpriteArt(
  kitId: string | null | undefined,
  who: {
    name: string;
    emoji?: string | null;
    creature?: { catalogId: string; entryId: string };
    /** What the Game Master marked it at the fight's setup; without it, its name and emoji are read. */
    kind?: "person" | "creature";
  },
  fightKey: string,
  fighterId: string,
  baseUrl = "/",
): Art | null {
  if (!kitId || who.kind === "creature") return null;
  const name = who.name.trim().replace(/\s+(?:#?\d+|[A-Z])$/, "");
  const evidence = `${name} ${who.creature?.entryId ?? ""}`;
  // Marked a person, it is drawn as one whatever its name; unmarked, only a name or emoji that says so.
  if (who.kind !== "person") {
    if (nonhuman.test(evidence) || nonhumanEmoji.test(who.emoji ?? "")) return null;
    if (!roles.test(name) && !givenNames.test(name) && !personEmoji.test(who.emoji ?? "")) return null;
  }
  const defaults = Array.from({ length: 4 }, (_, slot) => defaultPartySpriteArt(kitId, slot, baseUrl));
  const creature = {
    ...defaults[0]!.creature,
    variants: defaults.map(({ pack }) => ({ sheet: pack.sheets[0]!.id, x: 0, y: 0 })),
  };
  const slot = creatureArtVariant(creature, fightKey, fighterId);
  const art = defaults[slot]!;
  // Its own ids, never the party default's: a sheet loaded by id must not draw the party's figure for a foe.
  const foeId = (id: string) => id.replace(/^party-/, "foe-");
  const foe = {
    ...art.creature,
    id: foeId(art.creature.id),
    match: art.creature.match.map(foeId),
    variants: art.creature.variants.map((variant) => ({ ...variant, sheet: foeId(variant.sheet) })),
  };
  return {
    creature: foe,
    pack: {
      ...art.pack,
      id: foeId(art.pack.id),
      name: foeId(art.pack.name),
      sheets: art.pack.sheets.map((sheet) => ({
        ...sheet,
        id: foeId(sheet.id),
        png: sheet.png.replace("party-sprites/", "foe-sprites/"),
      })),
      creatures: [foe],
    },
  };
}

/** The people of the fantasy rules' bestiary, drawn in fantasy dress: right in a fantasy game only. */
const FANTASY_PEOPLE = new Set(
  "acolyte assassin bandit bandit-captain berserker commoner cultist druid gladiator guard knight mage noble priest scout spy thug tribal-warrior veteran archmage cult-fanatic".split(
    " ",
  ),
);
export const isFantasyPerson = (creatureId: string) => FANTASY_PEOPLE.has(creatureId);

/** A creature the built-in pack draws, named by the GM's emoji for a foe whose own name it doesn't know (Codex
 *  playtest 21: "The Landlord" with a rat emoji, "Model K Cleaner" drones with a broom). First emoji only. */
const EMOJI_CREATURES: ReadonlyArray<readonly [RegExp, string]> = [
  [/^[🐀🐁🐭]/u, "Giant Rat"],
  [/^[🐺🐕🐶🦮]/u, "Wolf"],
  [/^[🕷🕸]/u, "Giant Spider"],
  [/^🦇/u, "Bat"],
  [/^👻/u, "Ghost"],
  [/^🧟/u, "Zombie"],
  [/^[💀☠]/u, "Skeleton"],
  [/^🐗/u, "Boar"],
  [/^🦂/u, "Giant Scorpion"],
  [/^🦀/u, "Crab"],
  [/^[🐙🦑]/u, "Octopus"],
  [/^🐸/u, "Giant Frog"],
  [/^🦅/u, "Eagle"],
  [/^🐍/u, "Poisonous Snake"],
  [/^😈/u, "Imp"],
  [/^🐛/u, "Giant Centipede"],
  [/^🐜/u, "Ankheg"],
  [/^🪲/u, "Giant Fire Beetle"],
  [/^🦗/u, "Glass Roach"],
  [/^[🐝🦟]/u, "Giant Wasp"],
  [/^🪳/u, "Glass Roach"],
  [/^🐻/u, "Barrow Bear"],
  [/^🦌/u, "Deer"],
  [/^[🐉🐲]/u, "Wyvern"],
  [/^🦎/u, "Giant Lizard"],
  [/^[🤖🧹🦾🛸]/u, "Security Robot"],
];

/** An insect's emoji is one of its kind, and a cloud of them only when the foe's name says so: a lone "Bloated
 *  Tunnel-Crawler" was drawn as a swarm of specks. */
const INSECTS = /^[🐛🐜🪲🦗🐝🦟🪳🪰]/u;
const MANY =
  /\b(?:swarms?|clouds?|hives?|nests?|colony|mass|horde|plague|flies|bugs|insects|ants|bees|wasps|locusts|mites|gnats|midges|mosquitoe?s|beetles|roaches|cockroaches|maggots|larvae|grubs|vermin)\b/i;

export function creatureNameForEmoji(emoji: string | null | undefined, name?: string | null): string | null {
  const text = (emoji ?? "").trim();
  if (!text) return null;
  if (INSECTS.test(text) && MANY.test(name ?? "")) return "Swarm of Insects";
  return EMOJI_CREATURES.find(([pattern]) => pattern.test(text))?.[1] ?? null;
}
