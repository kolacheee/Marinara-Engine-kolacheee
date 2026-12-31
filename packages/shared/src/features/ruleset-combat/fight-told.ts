// What happened in a fight, in a few lines for whoever writes the story after it. Without them the Game Master knew who
// won and made up the rest: a shot that was never fired, two goblins who got away (Sonnet playtests, 2026-12-27).
import type { RulesetCombatEvent } from "./types.js";

/** The rounds told blow by blow: the end of a long fight matters most. */
const ROUNDS = 6;
const LINE = 420;

/** One line per round, oldest first, and one for all that came before the last few; empty for a fight in which nobody did anything. */
export function rulesetFightTold(
  events: ReadonlyArray<{ type: string }>,
  nameOf: (id: string) => string | undefined,
  /** A condition as the story may say it: who shifted into war form was told as fighting in human shape (Sonnet Werewolf
   *  playtest, 2026-12-27). Left out, conditions go untold. */
  conditionOf?: (id: string) => string | undefined,
): string[] {
  const rounds: Array<{ round: number; said: string[]; hits: Array<[blow: string, dealt: number]>; ends: string[] }> = [
    { round: 1, said: [], hits: [], ends: [] },
  ];
  // The blow that landed as a critical hit, until its damage is told: "source/target".
  let critical = "";
  // What dice symbols buy has a name of its own and is nobody's weapon: "hurt the drone with It costs strength" was the
  // drone's own strain (Sonnet Genesys playtest N46, 2026-12-31).
  const bought = new Set<string>();
  let hurt: { key: string; at: number; dealt: number; text: (dealt: number) => string } | undefined;
  const say = (text: string) => {
    hurt = undefined;
    rounds.at(-1)!.said.push(text);
  };
  const end = (text: string) => {
    say(text);
    rounds.at(-1)!.ends.push(text);
  };
  for (const event of events as ReadonlyArray<RulesetCombatEvent>) {
    const who = (id: string | undefined) => (id && nameOf(id)) || "somebody";
    if (event.type === "round") {
      hurt = undefined;
      if (event.round > rounds.at(-1)!.round) rounds.push({ round: event.round, said: [], hits: [], ends: [] });
    } else if (event.type === "symbol-spend") bought.add(event.label);
    else if (event.type === "attack") {
      critical = event.outcome === "critical" ? `${event.actorId}/${event.targetId}` : "";
      if (event.outcome === "miss") say(`${who(event.actorId)} missed ${who(event.targetId)} with ${event.label}`);
    } else if (event.type === "damage") {
      if (event.dealt <= 0) {
        say(
          `${event.label ?? "a blow"}${event.sourceId ? ` from ${who(event.sourceId)}` : ""} did not hurt ${who(event.targetId)}`,
        );
        continue;
      }
      // The parts of one blow, and blows of a kind in a row, are one.
      const key = `${event.sourceId}/${event.targetId}/${event.label}`;
      const { said, hits } = rounds.at(-1)!;
      if (hurt?.key === key) {
        hurt.dealt += event.dealt;
        hits.at(-1)![1] = hurt.dealt;
        said[hurt.at] = hurt.text(hurt.dealt);
        continue;
      }
      const { sourceId, targetId, label } = event;
      // (which boxes of a wound track it fills)
      const kind = event.pool?.kind ? ` ${event.pool.kind}` : "";
      // Told as any other hit, a critical one looked like damage past the weapon's most (Sonnet D&D playtest, 2026-12-27).
      const great = critical === `${sourceId}/${targetId}` ? ", a critical hit" : "";
      const text = (dealt: number) =>
        sourceId && sourceId !== targetId && !(label && bought.has(label))
          ? `${who(sourceId)} hurt ${who(targetId)} with ${label ?? "a blow"} (${dealt}${kind}${great})`
          : `${who(targetId)} took ${dealt}${kind} from ${label ?? "what ailed them"}`;
      hurt = { key, at: said.length, dealt: event.dealt, text };
      said.push(text(event.dealt));
      hits.push([
        sourceId && sourceId !== targetId && !(label && bought.has(label))
          ? `${who(sourceId)} hurt ${who(targetId)}`
          : `${who(targetId)} was hurt`,
        event.dealt,
      ]);
    } else if (event.type === "heal") {
      const back = event.gained ?? event.amount;
      // (the roll may have been more than they had lost)
      if (back > 0)
        say(
          `${who(event.sourceId ?? event.targetId)} healed ${who(event.targetId)} (by up to ${back}, now ${event.health} of ${event.maxHealth})`,
        );
    } else if (event.type === "condition") {
      const label = event.active && event.reason === "applied" ? conditionOf?.(event.condition) : undefined;
      if (label) say(`${who(event.targetId)} is now: ${label}`);
    } else if (event.type === "down") end(`${who(event.actorId)} went down`);
    else if (event.type === "defeated") end(`${who(event.actorId)} was out of the fight`);
    else if (event.type === "morale") {
      // One shot in the back was told as rushing in (Sonnet Genesys playtest, 2026-12-27).
      if (event.outcome === "flee") end(`${who(event.actorId)} lost heart and ran`);
      else if (event.outcome === "surrender") end(`${who(event.actorId)} gave up`);
    } else if (event.type === "fled") end(`${who(event.actorId)} got away`);
  }
  const told = rounds.filter((one) => one.said.length > 0);
  // What came before them in one line: the third wound of a fight was told as its second (Sonnet GURPS playtest N43,
  // 2026-12-31).
  const before = told.slice(0, -ROUNDS);
  const blows = new Map<string, { times: number; dealt: number }>();
  for (const [blow, dealt] of before.flatMap((one) => one.hits)) {
    const had = blows.get(blow);
    blows.set(blow, { times: (had?.times ?? 0) + 1, dealt: (had?.dealt ?? 0) + dealt });
  }
  const summed = [
    ...[...blows].map(
      ([blow, { times, dealt }]) => `${blow} ${times === 1 ? "once" : `${times} times`} (${dealt} in all)`,
    ),
    ...before.flatMap((one) => one.ends),
  ];
  const last = before.at(-1)?.round;
  const earlier = last
    ? [
        `${last === 1 ? "Round 1" : `Rounds 1 to ${last}`}, in short: ${summed.length > 0 ? summed.join("; ") : "nobody was hurt"}.`,
      ]
    : [];
  const later = told.slice(-ROUNDS).map(({ round, said }) => {
    let line = said.join("; ");
    // The end of a crowded round says how it came out.
    if (line.length > LINE) line = `… ${line.slice(line.indexOf("; ", line.length - LINE) + 2)}`;
    return `Round ${round}: ${line}.`;
  });
  return [...earlier, ...later];
}

/** Who of these never began a turn or answered: they did nothing at all, whatever the story would like. */
export function rulesetNeverActed(events: ReadonlyArray<{ type: string }>, ids: readonly string[]): string[] {
  const acted = new Set(
    (events as ReadonlyArray<RulesetCombatEvent>).flatMap((event) =>
      event.type === "turn" || event.type === "attack" ? [event.actorId] : [],
    ),
  );
  return ids.filter((id) => !acted.has(id));
}
