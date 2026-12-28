/**
 * How the fighters the Engine plays spend their turns, beyond the best blow at the softest target: near-equal blows take
 * turns, blows go round a party, what failed is not tried on the same one again, help that costs no action comes before the
 * blow and none is given in a fight about to end, archers stay out of reach, a readied blow nobody can walk into is not
 * readied, and one alone and half beaten covers up once.
 */
import assert from "node:assert/strict";

import {
  createRulesetEncounter,
  rulesetCombatant,
  type CombatAiHints,
  type RulesetEncounterState,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, parsed } from "../../fixtures/ruleset-harness.js";
import { makeTempStore } from "../../fixtures/temp-store.js";
const store = makeTempStore("combat-ai-variety");
const { createCombatDirector } =
  await import("../../../../packages/server/src/services/game/combat-director.service.js");
const { pickRulesetChoice, rankRulesetChoices } =
  await import("../../../../packages/server/src/services/game/ruleset-combat-director.service.js");

try {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.combat.creatureTypes = { types: [{ id: "humanoid", label: "Humanoid" }] };
  doc.combat.minds = { ability: "int", tiers: [{ atLeast: 0, mind: "cunning" }] };
  const definition = parsed(doc);

  const blow = (id: string, sides: number, extra: Record<string, unknown> = {}) => ({
    id,
    name: id,
    budget: "action",
    toHit: 6,
    reach: 1,
    damage: { count: 1, sides, flat: 2 },
    ...extra,
  });
  const block = (extra: Record<string, unknown> = {}): RulesetStatBlock =>
    ({
      health: 40,
      defense: 12,
      initiativeModifier: 0,
      speed: 30,
      type: "humanoid",
      mind: "cunning",
      abilities: { str: 12, dex: 12, con: 12, int: 10, wis: 10, cha: 10 },
      actions: [blow("claw", 6)],
      ...extra,
    }) as unknown as RulesetStatBlock;
  type Fighter = { side: "party" | "enemy"; block: RulesetStatBlock; at?: { x: number; y: number } };
  const fight = (
    fighters: Record<string, Fighter>,
    options: { log?: unknown[]; hints?: Record<string, CombatAiHints>; role?: string } = {},
  ) => {
    const board = Object.values(fighters).every((one) => one.at);
    const encounter: RulesetEncounterState = createRulesetEncounter({
      definition,
      seed: 1,
      roller: () => 10,
      combatants: Object.entries(fighters).map(([id, one]) => ({ id, name: id, side: one.side, block: one.block })),
      ...(board
        ? {
            board: {
              grid: { width: 24, height: 8, tiles: Array.from({ length: 8 }, () => Array(24).fill("plains")) },
              placements: Object.fromEntries(Object.entries(fighters).map(([id, one]) => [id, one.at])),
            } as never,
          }
        : {}),
    });
    encounter.order = Object.keys(fighters);
    encounter.turn = 0;
    const unit = (id: string, side: "player" | "enemy") => ({
      id,
      name: id,
      side,
      hp: 40,
      maxHp: 40,
      attack: 8,
      defense: 6,
      speed: 6,
      level: 5,
      skills: [],
      aiHints: { proficiency: "master" as const, ...options.hints?.[id] },
    });
    const of = (side: string) => Object.keys(fighters).filter((id) => fighters[id]!.side === side);
    const state = createCombatDirector({
      id: "fight",
      anchor: "anchor",
      style: "ruleset",
      party: of("party").map((id) => unit(id, "player")),
      enemies: of("enemy").map((id) => unit(id, "enemy")),
      gm: false,
      difficulty: "normal",
      seed: 3,
    } as never);
    for (const one of [...state.party, ...state.enemies]) {
      if (!one.tactics) continue;
      one.tactics.adjective = (options.hints?.[one.id]?.temperament ?? "disciplined") as never;
      one.tactics.role = (options.role ?? "bruiser") as never;
      one.tactics.roleRead = true;
      one.tactics.mind = "cunning";
    }
    const events = (options.log ?? []).map((event, index) => ({ seq: index + 1, event }));
    state.rulesetFight = {
      encounter,
      events,
      eventSeq: events.length,
      controllers: {},
      bosses: [],
      adjustments: [],
    } as never;
    return { encounter, state };
  };
  const pick = (made: ReturnType<typeof fight>, id = "foe") =>
    pickRulesetChoice(definition, made.state, made.encounter, id);
  const attack = (actorId: string, targetId: string, optionId: string, outcome = "hit") => ({
    type: "attack",
    actorId,
    targetId,
    optionId,
    label: optionId,
    outcome,
  });
  const turn = (actorId: string, round: number) => ({ type: "turn", actorId, round });

  // ── Two blows nearly as good take turns; a feeble one never gets a turn of its own ──
  {
    const after = (other: number, times: number) => {
      const log = Array.from({ length: times }, (_, index) => [
        turn("foe", index + 1),
        attack("foe", "a", "claw"),
        { type: "round", round: index + 2 },
      ]).flat();
      return pick(
        fight(
          {
            foe: { side: "enemy", block: block({ actions: [blow("claw", 10), blow("bite", other)] }) },
            a: { side: "party", block: block() },
          },
          { log },
        ),
      )?.option.id;
    };
    assert.equal(after(8, 0), "claw", "the better blow first");
    assert.equal(after(6, 3), "bite", "after three rounds of claws, the bite");
    assert.equal(after(1, 3), "claw", "never one worth half as much");
  }

  // ── Blows go round: one two of its side already struck is left to them, but by the cruel ──
  {
    const goes = (temperament: string, struck: number) => {
      const log = [turn("x", 1), ...["x", "y"].slice(0, struck).map((id) => attack(id, "a", "claw"))];
      const made = fight(
        {
          foe: { side: "enemy", block: block() },
          x: { side: "enemy", block: block() },
          y: { side: "enemy", block: block() },
          // A little easier to hit, so everybody would go at them.
          a: { side: "party", block: block({ defense: 11 }) },
          b: { side: "party", block: block() },
        },
        { log, hints: { foe: { temperament: temperament as never } } },
      );
      const ranked = rankRulesetChoices(definition, made.state, made.encounter, "foe", 40);
      const worth = (id: string) => ranked.find((one) => one.candidate.targetId === id)!.candidate.damage!;
      return worth("a") - worth("b");
    };
    assert.ok(goes("disciplined", 0) > 0, "the softer one is the better target");
    assert.ok(goes("disciplined", 2) < 0, "until two others have struck them this round");
    assert.ok(goes("cruel", 2) > 0, "a cruel one piles on all the same");
  }

  // ── What failed on somebody is not tried on them again this round, and is worth less later ──
  {
    const jeer = {
      id: "jeer",
      name: "Jeer",
      budget: "action",
      toHit: 6,
      reach: 1,
      applies: [{ condition: "poisoned", duration: { rounds: 2 } }],
    };
    const tries = (log: unknown[]) => {
      const made = fight(
        {
          foe: { side: "enemy", block: block({ actions: [blow("claw", 6), jeer] }) },
          a: { side: "party", block: block() },
          b: { side: "party", block: block() },
        },
        { log },
      );
      const ranked = rankRulesetChoices(definition, made.state, made.encounter, "foe", 40);
      return (id: string) =>
        ranked.find((one) => one.candidate.targetId === id && one.candidate.action.option.id === "jeer")?.candidate
          .setup;
    };
    const missed = [turn("foe", 1), attack("foe", "a", "jeer", "miss")];
    const fresh = tries([]);
    assert.ok((fresh("a") ?? 0) > 0, "jeering is worth something");
    assert.equal(tries(missed)("a"), undefined, "not at the same one again this round");
    assert.ok((tries(missed)("b") ?? 0) > 0, "at another one, still");
    const later = tries([...missed, { type: "round", round: 2 }])("a") ?? 0;
    assert.ok(later > 0 && later < fresh("a")! * 0.5, `next round for less: ${later} of ${fresh("a")}`);
  }

  // ── Help that costs no action comes before the blow, and none comes in a fight about to end ──
  {
    const ward = (free: boolean) => ({
      id: "ward",
      name: "Ward",
      budget: "action",
      ...(free ? { free: true } : {}),
      targets: "self",
      applies: [{ condition: "parrying", duration: { rounds: 10 } }],
    });
    const opens = (free: boolean, health: number) =>
      pick(
        fight({
          foe: { side: "party", block: block({ actions: [blow("claw", 6), ward(free)] }) },
          a: { side: "enemy", block: block({ health, defense: 10 }) },
        }),
      )?.option.id;
    assert.equal(opens(true, 40), "ward", "a free ward goes up first");
    assert.equal(opens(true, 3), "claw", "not when the next blow ends the fight");
    assert.equal(opens(false, 40), "claw", "one that takes the action waits");
  }

  // ── An archer shoots from out of reach, and does not walk up to strike hand to hand ──
  {
    const bow = blow("bow", 6, { reach: undefined, range: { normal: 60 } });
    const made = fight(
      {
        foe: { side: "enemy", block: block({ actions: [bow, blow("knife", 6)] }), at: { x: 2, y: 3 } },
        a: { side: "party", block: block({ speed: 10 }), at: { x: 6, y: 3 } },
      },
      { role: "marksman" },
    );
    const picked = pick(made);
    assert.equal(picked?.option.id, "bow");
    const at = picked?.to ?? { x: 2, y: 3 };
    assert.ok(Math.max(Math.abs(at.x - 6), Math.abs(at.y - 3)) > 1, `out of reach: ${JSON.stringify(at)}`);
    // Somebody whose place is up close walks in with a blow that does more.
    const bruiser = fight(
      {
        foe: { side: "enemy", block: block({ actions: [bow, blow("axe", 12)] }), at: { x: 2, y: 3 } },
        a: { side: "party", block: block(), at: { x: 6, y: 3 } },
      },
      { role: "bruiser" },
    );
    assert.equal(pick(bruiser)?.option.id, "axe");
  }

  // ── Alone, half beaten and hard pressed, it covers up once; with a friend beside it, it fights on ──
  {
    const brute = () => block({ actions: [blow("maul", 12, { damage: { count: 2, sides: 12, flat: 6 } })] });
    const stands = (friend: boolean, wary = 0, temperament = "disciplined") => {
      const made = fight(
        {
          foe: { side: "enemy", block: block({ health: 60, actions: [blow("claw", 4)] }) },
          ...(friend ? { mate: { side: "enemy" as const, block: block() } } : {}),
          a: { side: "party", block: brute() },
          b: { side: "party", block: brute() },
        },
        { hints: { foe: { temperament: temperament as never } } },
      );
      const foe = rulesetCombatant(made.encounter, "foe")!;
      foe.health = { ...foe.health!, value: 20 };
      made.state.enemies.find((one) => one.id === "foe")!.tactics!.wary = wary;
      return pick(made)?.defensive ?? "fights";
    };
    assert.equal(stands(false), "dodge", "alone and half beaten, a full defense");
    assert.equal(stands(false, 1), "fights", "once");
    assert.equal(stands(true), "fights", "not with a friend beside it");
    assert.equal(stands(false, 0, "reckless"), "fights", "never a reckless one");
  }

  console.log(
    "Combat AI variety: near-equal blows take turns, blows go round but for the cruel, failures are not repeated, free help comes first, archers stay back, and one alone covers up once.",
  );
} finally {
  await store.remove();
}
