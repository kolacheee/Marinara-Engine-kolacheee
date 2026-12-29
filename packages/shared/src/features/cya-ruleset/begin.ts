// A fight under a tabletop ruleset, put together: the party from their sheets, the foes from the ruleset's own kinds.
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import type { RulesetCya, RulesetCyaFoe } from "../../schemas/ruleset-cya.schema.js";
import type { CombatTemperament } from "../combat-ai.js";
import { createCyaState } from "../cya-combat/engine.js";
import type { CyaOpening, CyaRunBy, CyaState, CyaUnit, CyaZone } from "../cya-combat/types.js";
import { rulesetArmNamed } from "../ruleset-combat/told-arms.js";
import { fighterData, type CyaFighters, type CyaSheet } from "./fighters.js";
import { CYA_RULESET_PROVIDER, RulesetCyaProvider } from "./provider.js";

export interface CyaRulesetMember extends CyaSheet {
  id: string;
  name: string;
  card?: string;
  run?: CyaRunBy;
  /** The live half of their sheet as it stands. */
  live: unknown;
  /** Not in it from the start: they were already down. */
  out?: CyaUnit["out"];
  /** Kinds whose sight they have already borne in the story. */
  faced?: readonly string[];
}

export interface CyaRulesetFoe {
  /** The ruleset's kind: a grade or a creature, by id. */
  kind: string;
  /** What the story calls it. */
  name?: string;
  /** Where it stands, by zone. */
  at?: string;
  /** What the story has in its hands, by name: fought with where the ruleset has such a weapon. */
  arms?: readonly string[];
  /** What the story says they look like, for their figure. */
  looks?: string;
  /** How they fight, where the story says what they are like. */
  temper?: CombatTemperament;
}

/** What a name says they hold, else the name itself. */
const carried = (name: string) => /\s(?:with|carrying|holding|swinging|wielding)\s+(.+)$/iu.exec(name)?.[1] ?? name;

/** How many things somebody with the story's weapon knows to do, at least where the ruleset has as many. */
const ARMED_MOVES = 5;
/** A person of the ruleset with the weapons the story gives them, in place of the ones their kind usually has: a "guard" in
 *  a Chicago of 1998 stood behind a sword and a shield (Sonnet GURPS playtest, 2026-12-26). What they do without a weapon
 *  stays. */
export function cyaArmedFoe(
  cya: RulesetCya,
  fighters: CyaFighters,
  foe: RulesetCyaFoe,
  arms: readonly string[] | undefined,
  name = "",
): RulesetCyaFoe {
  if (!cya.weapons) return cyaFoeAsTold(cya, foe, arms, name);
  if (!["person", "leader"].includes(foe.mind)) return foe;
  const own = foe.moves.filter((move) => move.damage !== undefined);
  // A weapon in what the story calls them is theirs too: "Bodyguard with revolver".
  // Their own name goes before a list told of the whole group: the cultist with the club struck with the other one's
  // knife (Sonnet Call of Cthulhu playtest, 2026-12-29).
  const called = carried(name) === name ? undefined : fighters.known(carried(name));
  const lists = !arms?.length || (called && !arms.some((words) => fighters.known(words)?.id === called.id));
  const named = (lists ? [carried(name)] : arms)
    .flatMap((words) => {
      const arm = fighters.known(words);
      // It keeps the name the story has for it: a rapier fights as a sword.
      return arm ? [{ ...arm, label: rulesetArmNamed(words)?.name ?? arm.label }] : [];
    })
    .filter((arm) => arm.id !== cya.weapons!.bare.id);
  if (!named.length || !own.length) return foe;
  const played = (far: boolean) =>
    cya.actions.find(
      (one) => one.group === "attack" && one.check?.weapon && (one.weapon ?? "any") === (far ? "ranged" : "melee"),
    ) ?? cya.actions.find((one) => one.group === "attack" && one.check?.weapon);
  const best = Math.max(...own.map((move) => (move.skill ? (foe.numbers[move.skill] ?? foe.numbers.any ?? 0) : 0)));
  const unit = { id: "foe", name: "", side: "foe", run: "auto", meters: [], marks: [] } as CyaUnit;
  fighterData(unit).foe = foe;
  const worth = (amount: string | undefined) =>
    amount && !amount.includes("margin") && fighters.reads(amount)
      ? fighters.amount(unit, amount, 2, (sides) => (sides + 1) / 2).total
      : 0;
  const usual = [...own].sort((a, b) => worth(b.damage) - worth(a.damage))[0]!;
  const moves = [...new Map(named.map((arm) => [arm.id, arm])).values()].slice(0, 3).flatMap((arm) => {
    const far = arm.range !== undefined;
    const action = played(far);
    if (!action) return [];
    // An amount that leans on a number this foe does not have comes to nothing: then they hit as hard as they usually do.
    const own = arm.damage.includes("margin") || worth(arm.damage) >= 2 ? arm.damage : (usual.damage ?? arm.damage);
    return [
      {
        action: action.id,
        label: arm.label,
        skill: arm.skill,
        damage: own,
        weight: far ? 5 : 3,
        ...(far ? { range: arm.range } : {}),
        ...(arm.impales ? { impales: true as const } : {}),
        ...(arm.pierces ? { pierces: true as const } : {}),
        ...(arm.kind ? { kind: arm.kind } : {}),
      },
    ];
  });
  if (!moves.length) return foe;
  // Somebody with only a gun still has their hands up close.
  const { bare } = cya.weapons;
  const near = moves.every((move) => move.range !== undefined) && played(false);
  if (near)
    moves.push({
      action: near.id,
      label: bare.label,
      skill: bare.skill,
      damage: worth(bare.damage) >= 1 || bare.damage.includes("margin") ? bare.damage : "1",
      weight: 1,
      ...(bare.kind ? { kind: bare.kind } : {}),
    });
  // With one weapon in place of its own three, a "hatchet man" did the same two things all fight (Sonnet Call of Cthulhu
  // playtest, 2026-12-28): what other people of the ruleset do without a weapon, anybody can do.
  const kept = foe.moves.filter((move) => move.damage === undefined);
  for (const move of cya.foes.grades.flatMap((one) => (one.mind === "person" ? one.moves : []))) {
    if (moves.length + kept.length >= ARMED_MOVES) break;
    const def = cya.actions.find((one) => one.id === move.action);
    if (!def || def.has || def.cost || move.damage !== undefined || move.inPhase !== undefined) continue;
    if (kept.some((one) => one.action === move.action)) continue;
    kept.push({ ...move, weight: 1 });
  }
  return {
    ...foe,
    numbers: {
      ...foe.numbers,
      ...Object.fromEntries(moves.map((move) => [move.skill, foe.numbers[move.skill] ?? best])),
    },
    moves: [...moves, ...kept],
  };
}

/**
 * The same where a ruleset keeps no list of weapons (Fate): a person fights with what the story put in their hands, and
 * their move takes its name. (Sonnet Fate playtest, 2026-12-27: the duellist with a rapier fired a quick shot, and the
 * bodyguard with the revolver never did.)
 */
function cyaFoeAsTold(
  cya: RulesetCya,
  foe: RulesetCyaFoe,
  arms: readonly string[] | undefined,
  name: string,
): RulesetCyaFoe {
  if (!["person", "leader"].includes(foe.mind)) return foe;
  const told = [carried(name), ...(arms ?? [])].flatMap((words) => rulesetArmNamed(words) ?? []);
  if (!told.length) return foe;
  const attack = (move: RulesetCyaFoe["moves"][number]) =>
    cya.actions.some(
      (one) =>
        one.id === move.action &&
        one.group === "attack" &&
        (move.kind ?? (move.skill ? one.kinds?.[move.skill] : undefined)) !== "mental",
    );
  const far = (move: RulesetCyaFoe["moves"][number]) => move.range !== undefined;
  const gun = told.find((one) => one.shoots);
  const blade = told.find((one) => !one.shoots);
  const own = foe.moves.filter((move) => attack(move) && !far(move));
  let shots = foe.moves.filter((move) => attack(move) && far(move));
  // Somebody who usually has none shoots as others of the ruleset do, and as well as they fight.
  if (gun && !shots.length && own.length) {
    const lent = cyaFoeKinds(cya)
      .filter((one) => ["person", "leader"].includes(one.mind))
      .flatMap((one) => one.moves)
      .find((move) => attack(move) && far(move));
    if (lent) shots = [{ ...lent, damage: own[0]!.damage }];
  }
  // Without the weapon for either kind, nothing is known to be wrong.
  if ((gun && !shots.length) || (!gun && !own.length)) return foe;
  const skill = Math.max(...[...own, ...shots].map((move) => (move.skill ? (foe.numbers[move.skill] ?? 0) : 0)));
  const named = (moves: RulesetCyaFoe["moves"], arm: { name: string } | undefined, weight: number) =>
    moves.map((move, at) => ({ ...move, ...(arm && at === 0 ? { label: arm.name } : {}), weight }));
  return {
    ...foe,
    numbers: {
      ...foe.numbers,
      ...(gun && shots[0]!.skill && foe.numbers[shots[0]!.skill] === undefined ? { [shots[0]!.skill]: skill } : {}),
    },
    moves: [
      ...(gun ? named(shots, gun, 5) : []),
      // With only a gun, hands or its butt are for when somebody is on them.
      ...(gun && !blade ? named(own, undefined, 1) : named(own, blade, 3)),
      ...foe.moves.filter((move) => !attack(move)),
    ],
  };
}

/** What a ruleset has to fight against, by id. */
export const cyaFoeKinds = (cya: RulesetCya): RulesetCyaFoe[] => [...cya.foes.grades, ...cya.foes.creatures];

export const cyaRulesetProvider = (
  definition: RulesetDefinition,
  sheets: Readonly<Record<string, CyaSheet>>,
): RulesetCyaProvider | null => (definition.cya ? new RulesetCyaProvider(definition, definition.cya, sheets) : null);

export function createRulesetCya(input: {
  id: string;
  seed: number;
  definition: RulesetDefinition;
  party: readonly CyaRulesetMember[];
  foes: readonly CyaRulesetFoe[];
  /** Whoever of the story fights at the party's side without a sheet, as one of the ruleset's own kinds. */
  allies?: readonly CyaRulesetFoe[];
  scene?: string;
  /** Places the story names; the ruleset's usual ones without them. */
  zones?: readonly string[];
  openings?: readonly CyaOpening[];
}): CyaState | null {
  const { cya } = input.definition;
  if (!cya) return null;
  const labels = cya.zones ? (input.zones?.length ? input.zones.slice(0, 8) : cya.zones.usual) : [];
  // Places in a row: from the first to the last one goes through what is between.
  const zones: CyaZone[] = labels.map((label, at) => ({
    id: `zone${at + 1}`,
    label,
    next: [at ? `zone${at}` : "", at < labels.length - 1 ? `zone${at + 2}` : ""].filter(Boolean),
  }));
  const farthest = Math.min(cya.zones?.foes ?? 0, Math.max(0, zones.length - 1));
  const kinds = cyaFoeKinds(cya);
  const units: CyaUnit[] = input.party.map((one) => {
    const unit: CyaUnit = {
      id: one.id,
      name: one.name,
      side: "party",
      run: one.run ?? "player",
      ...(one.card ? { card: one.card } : {}),
      ...(one.out ? { out: one.out } : {}),
      ...(zones[0] ? { at: zones[0].id } : {}),
      meters: [],
      marks: [],
    };
    fighterData(unit).live = one.live;
    if (one.faced?.length) fighterData(unit).seen = [...one.faced];
    return unit;
  });
  const openings: CyaOpening[] = [...(input.openings ?? [])];
  const provider = cyaRulesetProvider(input.definition, Object.fromEntries(input.party.map((one) => [one.id, one])))!;
  const names = new Map<string, number>();
  // (Sonnet Trophy playtest, 2026-12-26: "He fights anyway", and he was not in the fight.)
  input.allies?.forEach((one, at) => {
    const kind = kinds.find((each) => each.id === one.kind);
    if (!kind) return;
    const as = cyaArmedFoe(cya, provider.fighters, kind, one.arms, one.name);
    const unit: CyaUnit = {
      id: `ally${at + 1}`,
      name: one.name?.trim() || as.label,
      side: "party",
      run: "auto",
      helper: true,
      creature: as.id,
      ...(one.looks ? { looks: one.looks } : {}),
      ...(zones[0] ? { at: zones[0].id } : {}),
      meters: [],
      marks: [],
    };
    asKind(unit, as);
    units.push(unit);
  });
  input.foes.forEach((one, at) => {
    const kind = kinds.find((each) => each.id === one.kind);
    if (!kind) return;
    const foe = cyaArmedFoe(cya, provider.fighters, kind, one.arms, one.name);
    const called = one.name?.trim() || foe.label;
    const same =
      input.foes.filter(
        (other) => (other.name?.trim() || kinds.find((kind) => kind.id === other.kind)?.label) === called,
      ).length > 1;
    names.set(called, (names.get(called) ?? 0) + 1);
    const id = `foe${at + 1}`;
    const stands = one.at && zones.some((zone) => zone.id === one.at) ? one.at : zones[farthest]?.id;
    const unit: CyaUnit = {
      id,
      name: same ? `${called} ${names.get(called)}` : called,
      side: "foe",
      run: "auto",
      creature: foe.id,
      ...(one.looks ? { looks: one.looks } : {}),
      ...(stands ? { at: stands } : {}),
      meters: [],
      marks: [],
    };
    asKind(unit, foe);
    if (one.temper) fighterData(unit).temper = one.temper;
    units.push(unit);
    foe.openings?.forEach((opening, index) =>
      openings.push({
        id: `${id}-${index + 1}`,
        kind: opening.kind,
        label: opening.label,
        on: id,
        free: { party: opening.free },
        data: { own: true },
        ...(opening.text ? { text: opening.text } : {}),
        ...(opening.seen ? {} : { hidden: true }),
      }),
    );
  });
  const state = createCyaState({
    id: input.id,
    provider: CYA_RULESET_PROVIDER,
    seed: input.seed,
    scene: input.scene,
    units,
    openings,
    zones,
  });
  for (const unit of state.units) {
    provider.fighters.refresh(unit);
    if (unit.side === "party" && !unit.out) {
      const out = fallenBefore(cya, provider.fighters.live(unit));
      if (out) unit.out = out;
    }
  }
  return state;
}

/** How many of one of the ruleset's kinds would be an even fight for this party, for whoever picks the foes of a fight
 *  before it is made: a kind at a time, since each takes some work. Null where nobody has health: there a danger says
 *  itself how long it is. */
export function cyaEvenNumber(
  definition: RulesetDefinition,
  party: readonly CyaRulesetMember[],
): ((kind: RulesetCyaFoe) => number) | null {
  const { cya } = definition;
  const standing = party.filter((one) => !one.out);
  if (!cya || cya.health.how === "steps" || !standing.length) return null;
  // Face to face: what everybody can do is on offer.
  const state = createRulesetCya({
    id: "even",
    seed: 1,
    definition,
    party: standing.map((one) => ({ ...one, run: "auto" as const })),
    foes: [{ kind: cyaFoeKinds(cya)[0]!.id }],
    ...(cya.zones ? { zones: [cya.zones.usual[0]!] } : {}),
  });
  const provider = cyaRulesetProvider(definition, Object.fromEntries(standing.map((one) => [one.id, one])));
  const foe = state?.units.find((one) => one.side === "foe");
  if (!state || !provider || !foe) return null;
  return (kind) => {
    foe.data = {};
    asKind(foe, kind);
    provider.fighters.refresh(foe);
    return provider.even(state);
  };
}

/** Gives somebody without a sheet the numbers and the health of one of the ruleset's kinds. */
function asKind(unit: CyaUnit, kind: RulesetCyaFoe): void {
  const data = fighterData(unit);
  data.foe = kind;
  if (typeof kind.health === "number") data.left = kind.health;
  else
    data.boxes = Object.fromEntries(
      Object.entries(kind.health).map(([track, count]) => [track, Array.from({ length: count }, () => false)]),
    );
}

/** Whoever was down or dead when the fight began takes no part in it. */
function fallenBefore({ health, ends }: RulesetCya, live: ReturnType<CyaFighters["live"]>): CyaUnit["out"] {
  if (!live) return undefined;
  const has = (ids?: readonly string[]) => !!ids?.some((id) => live.conditions.find((one) => one.id === id)?.active);
  // Lost for good before this fight: the wood has them, or their mind is gone. (Sonnet Trophy playtest, 2026-12-26)
  const lost = ends?.find((one) => has(one.conditions));
  if (lost) return lost.out;
  if (health.how !== "pool") return undefined;
  if (has(health.dead)) return "dead";
  if (has(health.whole?.conditions)) return health.whole!.out;
  // Out cold is not dying, though the dying are out cold as well.
  if (has(health.zeroMajor?.conditions?.filter((id) => !health.zero.conditions?.includes(id))))
    return health.zeroMajor!.out;
  if (has(health.zero.conditions)) return health.zero.out;
  const pool = live.pools.find((one) => one.key === health.pool);
  // Where health goes on below nothing, whoever has nothing left may still stand.
  return pool && pool.max > 0 && pool.value <= 0 && !health.below ? health.zero.out : undefined;
}

/** The live half of everybody's sheet, as the fight has left it. */
export const cyaRulesetLives = (state: CyaState): Record<string, unknown> =>
  Object.fromEntries(
    state.units.filter((unit) => unit.side === "party").map((unit) => [unit.id, fighterData(unit).live]),
  );
