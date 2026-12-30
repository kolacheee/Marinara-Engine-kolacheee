// A told fight of a ruleset that fights only in Choose Your Action: the Engine throws the round by those rules, keeps
// what no sheet has room for from one reply to the next, and writes the rest on the sheets.
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  applySheetCommandTags,
  defaultRulesetSheetBuild,
  type RulesetDefinition,
  type RulesetLiveStates,
} from "../../../packages/shared/src/index.js";
import { make, pool, sum, under, type Doc } from "../fixtures/cya-rulesets.js";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "narrated-cya-"));
process.env.FILE_STORAGE_DIR = join(process.env.DATA_DIR, "storage");
const { throwToldCyaRound } = await import("../../../packages/server/src/services/game/narrated-cya-round.service.js");
const { toldFoesHeld, toldRoundText, writeToldRound } =
  await import("../../../packages/server/src/services/game/narrated-round.service.js");
type Round = NonNullable<Awaited<ReturnType<typeof throwToldCyaRound>>>;

const table = (definition: RulesetDefinition, lists: Doc = {}) => {
  const build = { ...defaultRulesetSheetBuild(definition), lists } as never;
  const party = ["Ada", "Bo"].map((name, at) => ({ id: `party${at + 1}`, name, build }));
  return {
    party,
    round: (
      foes: Array<{ name: string; left?: number; kind?: string }>,
      seed: string,
      more: { live?: RulesetLiveStates; page?: string; asked?: string; deadly?: boolean } = {},
    ) =>
      throwToldCyaRound({
        definition,
        party: party.map((one) => ({ ...one, live: more.live?.[one.name.toLowerCase()] })),
        foes: foes.map((one) => ({ left: 1, ...one })),
        player: "party1",
        kept: toldFoesHeld(more.page ?? ""),
        asked: more.asked,
        deadly: more.deadly ?? false,
        round: 1,
        seed,
      }) as Promise<Round>,
    apply: (sheet: string, live: RulesetLiveStates = {}) => {
      const done = applySheetCommandTags(sheet, { definition, cards: party, playerName: "Ada", live } as never);
      assert.ok(
        done.outcomes.every(({ ok }) => ok),
        JSON.stringify(done.outcomes.filter(({ ok }) => !ok)),
      );
      return done.live;
    },
  };
};
/** The first seed whose round is like that. */
async function find(make: (seed: string) => Promise<Round>, like: (round: Round) => boolean): Promise<Round> {
  for (let at = 0; at < 200; at++) {
    const round = await make(`s${at}`);
    if (like(round)) return round;
  }
  assert.fail("no such round in 200");
}
const actionOf = (round: Round, name: string, label: RegExp) =>
  round.party.find((one) => one.name === name)!.actions.find((one) => label.test(one.label));

// ── A number to roll under, hit points, a revolver ──
{
  const game = table(make(under()), { weapons: [{ name: "Revolver" }] });
  const thug = [{ name: "Thug 1", kind: "thug" }];
  assert.deepEqual(await game.round(thug, "a"), await game.round(thug, "a"), "the same page always throws the same");
  const hits = (round: Round) => actionOf(round, "Ada", /^Shoot/u)!.throws[0]!.at.get("foe1")!.harm;
  const round = await find(
    (seed) => game.round(thug, seed),
    (one) => hits(one) > 0 && hits(one) < one.foes[0]!.value,
  );
  const text = toldRoundText(round);
  assert.match(text, /Shoot: Revolver: Thug 1: hit \(\w+\)/u);
  assert.match(text, /Running from the fight is not on the list/u);
  assert.ok(!actionOf(round, "Ada", /^Run/u), "a chase is no single throw");
  const told = writeToldRound(round, 'She fires. [act: who="Ada" does="Shoot: Revolver" at="Thug 1"]');
  const { value, max } = round.foes[0]!;
  assert.ok(told.content.includes(`Thug 1 (${value - hits(round)} of ${max} health left)`), told.content);
  assert.match(told.content, /\[skill_check: .*against="at-most"/u);
  // The gun is on no sheet: what is left in it goes with the reply.
  assert.match(told.content, /Ada = [^;\]]*Revolver \d shots left/u);
  const next = await game.round(thug, "n", { page: told.content });
  assert.match(toldRoundText(next), /- Ada \([^)]*Revolver \d shots left/u);

  // What the player asks for and nobody can do now has its reason, told once.
  const page =
    "[foes: Thug 1 (5 of 8 health left)] [foe_state: Ada = Revolver 0 shots left; Bo = Revolver 0 shots left]";
  const empty = await game.round(thug, "n", { page, asked: "I shoot him, and Bo shoots too" });
  assert.deepEqual(
    empty.party.flatMap(({ cannot }) => cannot ?? []),
    ["Shoot (the weapon is empty and has to be reloaded first)"],
  );
  assert.ok(!round.party.some(({ cannot }) => cannot));

  // What a foe does reaches the sheet by commands it takes.
  const hurt = await find(
    (seed) => game.round(thug, seed),
    (one) => /takes \d+ harm/u.test(one.foes[0]!.does.join()),
  );
  const wounded = writeToldRound(hurt, "It lunges.");
  assert.match(wounded.sheet, /op="damage" pool="HP" amount="\d+" from="Thug 1: /u);
  const live = game.apply(wounded.sheet);
  assert.ok(Object.values(live).some((one) => (one.pools?.hp?.value ?? 12) < 12));
  // A foe the reply had leave does nothing.
  assert.equal(writeToldRound(hurt, "It runs. [foe_out: Thug 1]").sheet, "");

  // Points for a better roll are the player's to spend.
  const spends = (one: Round, name: string) =>
    one.party
      .find((each) => each.name === name)!
      .actions.some(({ throws }) => /uses Luck/u.test([...throws[0]!.at.values()].map(({ said }) => said).join()));
  for (let at = 0; at < 6; at++) assert.ok(!spends(await game.round(thug, `q${at}`), "Ada"));
  const lucky = await find(
    (seed) => game.round(thug, seed, { asked: "I hit him, with luck" }),
    (one) => spends(one, "Ada"),
  );
  assert.ok(!spends(lucky, "Bo"));
}
// Nobody of the party dies for good where the game says so.
{
  const game = table(make(under()));
  const ghouls = [1, 2, 3].map((at) => ({ name: `Ghoul ${at}`, kind: "ghoul" }));
  const low: RulesetLiveStates = { ada: { pools: { hp: { value: 1 } } }, bo: { pools: { hp: { value: 1 } } } } as never;
  for (const deadly of [false, true]) {
    const round = await find(
      (seed) => game.round(ghouls, seed, { live: low, deadly }),
      (one) => one.foes.some(({ does }) => /goes down|dies/u.test(does.join())),
    );
    const { sheet } = writeToldRound(round, "They come on.");
    if (!deadly) assert.doesNotMatch(sheet, /condition="Dead" state="on"/u);
    game.apply(sheet, low);
  }
}

// With nobody of the party up the fight is lost: its foes stand, and no action is thrown for anybody.
{
  const game = table(make(under()));
  const live: RulesetLiveStates = {
    ada: { pools: { hp: { value: 0 } } },
    bo: { pools: { hp: { value: 0 } } },
  } as never;
  const round = await game.round([{ name: "Ghoul 1", kind: "ghoul" }], "l", { live, asked: "Ada strikes" });
  assert.match(toldRoundText(round), /NOBODY OF THE PARTY CAN ACT/u);
  const { over, shown } = writeToldRound(round, "It drags them off. [state: exploration]");
  assert.ok(over && shown.foes[0]!.left > 0, "a foe who won is not out of the fight");
}

// ── Stress, consequences and aspects ──
{
  const game = table(make(sum()));
  const foe = [{ name: "Raider 1", kind: "fair" }];
  const makes = (one: Round) => actionOf(one, "Bo", /^Create/u)!.throws[0]!.at;
  const round = await find(
    (seed) => game.round(foe, seed),
    (one) => [...makes(one).values()].some(({ said }) => said.includes("new aspect")),
  );
  const told = writeToldRound(
    round,
    '[act: who="Bo" does="Create an advantage" at="Raider 1" named="Sand in the eyes"]',
  );
  assert.match(told.content, /“Sand in the eyes” party [12] foes 0/u, "the aspect is written down by its name");
  // The next reply has it, and uses it where it turns a roll.
  const used = await find(
    (seed) => game.round(foe, seed, { page: told.content }),
    (one) => toldRoundText(one).includes("uses Invoke: Sand in the eyes"),
  );
  assert.match(toldRoundText(used), /“Sand in the eyes” party [12] foes 0/u);
  // A foe is hurt by what a hit takes from its boxes, and is as hurt in the next reply.
  const { value, max } = round.foes[0]!;
  assert.equal(value, max);
  const later = await game.round([{ ...foe[0]!, left: (max - 2) / max }], "l");
  assert.equal(later.foes[0]!.value, max - 2);
  // Whoever defends fully takes what the foe does otherwise.
  const other = await find(
    (seed) => game.round(foe, seed),
    (one) =>
      one.foes[0]!.effects.some(({ unless, sheet }) => sheet.length && unless?.some((each) => !each.sheet.length)),
  );
  const blow = other.foes[0]!.effects.find(({ unless }) => unless?.length)!;
  const who = other.party.find(({ id }) => id === blow.member)!.name;
  assert.match(toldRoundText(other), new RegExp(`but if ${who} does Full defense`, "u"));
  assert.notEqual(writeToldRound(other, "They wait.").sheet, "");
  assert.equal(writeToldRound(other, `[act: who="${who}" does="Full defense"]`).sheet, "");
  game.apply(writeToldRound(other, "They wait.").sheet);
  // The harm a foe does names the roll it was done with, and the player's list has what lasts.
  assert.match(blow.sheet[0]!, /from="[^"]*\(rolled -?\d+ against [^)]*-?\d+\)/u);
  const shown = told.shown.lasting?.find(({ name }) => name === "Raider 1");
  assert.ok(shown?.items.some(({ label, free }) => label === "Sand in the eyes" && !!free));

  // The player's own character uses the aspect the player names and no other, and each once for one card.
  const page = "[foe_state: Scene = “Loose stones” party 1 foes 0, “Boost” party 1 foes 0 fleeting]";
  const strikes = (one: Round) => one.party.find(({ name }) => name === "Ada")!.actions[0]!;
  const uses = (one: Round) => [...strikes(one).throws[0]!.at.values()][0]!;
  const named = await find(
    (seed) => game.round(foe, seed, { page, asked: "I attack, and invoke Loose stones." }),
    (one) => uses(one).said.includes("Ada uses Invoke"),
  );
  assert.match(uses(named).said, /Ada uses Invoke: Loose stones/u);
  assert.doesNotMatch(uses(named).said, /Ada uses Invoke: Boost/u);
  assert.equal(uses(named).cards.length, 1);
  const after = writeToldRound(named, `[act: who="Ada" does="${strikes(named).label}" at="Raider 1"]`).content;
  assert.match(after, /“Loose stones” party 0/u);
  for (let at = 0; at < 6; at++)
    assert.doesNotMatch(uses(await game.round(foe, `n${at}`, { page, asked: "I attack." })).said, /Ada uses Invoke/u);
}

// ── A danger without health ──
{
  const definition = make(pool());
  const game = table(definition);
  const kind = definition.cya!.foes.grades[0] ?? definition.cya!.foes.creatures[0]!;
  const danger = [{ name: "Thing 1", kind: kind.id }];
  const beats = (one: Round) =>
    one.party[0]!.actions.find(({ side, throws }) => side === "foe" && (throws[0]!.at.get("foe1")?.harm ?? 0) > 0);
  const round = await find(
    (seed) => game.round(danger, seed),
    (one) => !!beats(one),
  );
  const action = beats(round)!;
  const harm = action.throws[0]!.at.get("foe1")!.harm;
  const told = writeToldRound(round, `[act: who="Ada" does="${action.label}" at="Thing 1"]`);
  if (harm < round.foes[0]!.value)
    assert.ok(told.content.includes(`Thing 1 (${round.foes[0]!.value - harm} of ${round.foes[0]!.max} health left)`));
  else assert.ok(told.over);
  game.apply(told.sheet);
}
console.log("narrated Choose Your Action round: ok");
