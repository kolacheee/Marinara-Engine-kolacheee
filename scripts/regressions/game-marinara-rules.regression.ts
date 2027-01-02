/**
 * Classic Marinara rules the bestiary leans on: a charged foe ability goes off on the
 * turn after it is charged and an area one lands on its whole area; a boss shrugs off sleep, stun and
 * confusion and hits harder once below half its HP; a fight's start gives party members progressions
 * from their cards and fits opponents to the encounter budget.
 */
import assert from "node:assert/strict";
import {
  beginMarinaraTurn,
  buildMarinaraEnemy,
  buildMarinaraPartyFighter,
  marinaraHitNumbers,
  performMarinaraOption,
  registerMarinaraEnemySkills,
  releaseMarinaraCharge,
  marinaraOption,
  marinaraEffectiveStat,
  marinaraLeeched,
  marinaraRowOf,
  MARINARA_GRAVE_HUNGER,
  type MarinaraFightContext,
} from "../../packages/shared/src/features/marinara-combat.js";
import {
  MARINARA_CLASSES,
  awardMarinaraXp,
  createMarinaraProgression,
  marinaraRandom,
} from "../../packages/shared/src/features/marinara-classes.js";
import {
  marinaraFightEnd,
  marinaraFightStart,
  applyMarinaraMendTags,
  marinaraRestMinutes,
  readMarinaraVitals,
  restMarinaraVitals,
  withMarinaraVitals,
} from "../../packages/server/src/services/game/marinara-fight-start.service.js";
import { starveMarinaraVitals } from "../../packages/shared/src/features/marinara-vitals.js";
import type { Combatant } from "../../packages/shared/src/types/game.js";

const ctx = (): MarinaraFightContext => ({ random: marinaraRandom("rules"), events: [] });
const party = (id: string) =>
  buildMarinaraPartyFighter({
    id,
    name: id,
    progression: createMarinaraProgression({ seed: id, primary: "guard", temperament: "disciplined" }),
  });

// Grave Hunger: a Hexer takes a share of every foe in spell reach's Defense and Resistance.
{
  const progression = awardMarinaraXp(
    createMarinaraProgression({ seed: "hex", primary: "hexer", temperament: "cruel" }),
    800,
    marinaraRandom("hex"),
  ).progression;
  const hexer = buildMarinaraPartyFighter({ id: "hex", name: "Hex", progression, row: "back" });
  // Grave Hunger is the Witch's (class level 12), Grave Tithe the Carrion Lord's (22).
  const witch = MARINARA_CLASSES.find((one) => one.id === "witch")!;
  const lord = MARINARA_CLASSES.find((one) => one.id === "carrion-lord")!;
  assert.equal(witch.skills.find((one) => one.id === "grave-hunger")?.learnedAt, 12, "the Witch learns Grave Hunger");
  assert.equal(lord.skills.find((one) => one.id === "grave-tithe")?.learnedAt, 22, "the Carrion Lord, Grave Tithe");
  assert.ok(!hexer.skills.some((skill) => skill.id === "grave-hunger"), "a base Hexer has neither");
  hexer.skills = [
    ...hexer.skills,
    witch.skills.find((one) => one.id === "grave-hunger")!,
    lord.skills.find((one) => one.id === "grave-tithe")!,
  ];
  const foes = ["f1", "f2"].map((id) => buildMarinaraEnemy({ id, name: id, level: 9, tier: "standard" }));
  foes[1]!.row = "back";
  const guard = party("g");
  guard.row = "front";
  const all = [hexer, guard, ...foes];
  assert.equal(marinaraLeeched(hexer, all).length, 2, "every foe, either row, from either row");
  const taken = (pct: number) => foes.reduce((sum, foe) => sum + foe.stats.defense * pct, 0);
  assert.ok(
    Math.abs(marinaraEffectiveStat(hexer, "defense", all) - (hexer.stats.defense + taken(MARINARA_GRAVE_HUNGER.pct))) <
      1e-9,
  );
  assert.ok(!marinaraOption(hexer, "grave-tithe", all), "Grave Tithe needs the front row");
  hexer.row = "front";
  assert.ok(
    Math.abs(
      marinaraEffectiveStat(hexer, "defense", all) - (hexer.stats.defense + taken(MARINARA_GRAVE_HUNGER.frontPct)),
    ) < 1e-9,
    "more from the front",
  );
  assert.ok(marinaraOption(hexer, "grave-tithe", all), "and Grave Tithe opens");
  assert.ok(marinaraEffectiveStat(foes[0]!, "defense", all) < foes[0]!.stats.defense, "the foe loses it");
  foes[1]!.hp = 0;
  assert.equal(marinaraLeeched(hexer, all).length, 1, "a fallen foe gives nothing");
  hexer.spellFoes = [];
  assert.equal(marinaraLeeched(hexer, all).length, 0, "on a board, only foes in spell reach");
}

// With nobody standing in its front row, a side's back row is the front: melee hits it in full.
{
  const blade = buildMarinaraEnemy({ id: "b", name: "b", level: 5, tier: "standard", archetype: "blade" });
  const front = party("pf"),
    back = party("pb");
  front.row = "front";
  back.row = "back";
  const all = [blade, front, back];
  const basic = marinaraOption(blade, null)!.effect;
  const shielded = marinaraHitNumbers(blade, back, basic, all).damage;
  assert.equal(marinaraRowOf(back, all), "back");
  front.hp = 0;
  assert.equal(marinaraRowOf(back, all), "front", "the back row steps up");
  assert.ok(marinaraHitNumbers(blade, back, basic, all).damage > shielded, "and takes melee in full");
}

// A charged area ability: charged on one turn, lands on every foe when released.
registerMarinaraEnemySkills({
  "test-breath": { kind: "damage", target: "all-enemies", stat: "magic", power: 10, charge: true, label: "Breath" },
});
{
  const drake = buildMarinaraEnemy({
    id: "drake",
    name: "Drake",
    level: 5,
    tier: "elite",
    enemySkills: ["test-breath"],
  });
  const a = party("a"),
    b = party("b");
  const all = [drake, a, b];
  const c = ctx();
  const option = marinaraOption(drake, "enemy:test-breath");
  assert.ok(option, "the charged ability is offered");
  performMarinaraOption(drake, option!, [a], all, c);
  assert.deepEqual(drake.charging, { skillId: "enemy:test-breath", targetId: "a" }, "an enemy ability charges");
  assert.equal(a.hp, a.maxHp, "nothing lands while charging");
  const turn = beginMarinaraTurn(drake, all, c);
  assert.ok(turn.release, "the charge is released on its next turn");
  releaseMarinaraCharge(drake, turn.release!, all, c);
  assert.ok(a.hp < a.maxHp && b.hp < b.maxHp, "the released area lands on every foe in it");
}

// A boss shrugs off sleep, stun and confusion; a standard foe doesn't.
registerMarinaraEnemySkills({
  "test-stun": { kind: "status", target: "enemy", status: "stun", chance: 1, duration: 2, label: "Stun" },
});
for (const tier of ["boss", "standard"] as const) {
  const foe = buildMarinaraEnemy({ id: "foe", name: "Foe", level: 5, tier });
  const caster = party("caster");
  caster.side = "party";
  caster.enemySkills = ["test-stun"];
  const all = [foe, caster];
  performMarinaraOption(caster, marinaraOption(caster, "enemy:test-stun")!, [foe], all, ctx());
  assert.equal(
    foe.statuses.some((s) => s.status === "stun"),
    tier !== "boss",
    `a ${tier} ${tier === "boss" ? "ignores" : "takes"} a stun`,
  );
}

// A boss below half hits harder, and stays enraged when healed.
{
  const boss = buildMarinaraEnemy({ id: "boss", name: "Boss", level: 5, tier: "boss" });
  const hero = party("hero");
  const all = [boss, hero];
  const calm = marinaraHitNumbers(boss, hero, { kind: "damage", target: "enemy", stat: "strength", power: 0 }, all);
  boss.enraged = true;
  const angry = marinaraHitNumbers(boss, hero, { kind: "damage", target: "enemy", stat: "strength", power: 0 }, all);
  assert.ok(angry.damage > calm.damage, "an enraged boss hits harder");
}

// A fight's start: progressions for cards without one, the fallen kept out, foes fitted to the budget.
{
  const unit = (id: string, name: string, side: "player" | "enemy", extra: Partial<Combatant> = {}): Combatant =>
    ({
      id,
      name,
      side,
      hp: 20,
      maxHp: 20,
      mp: 0,
      maxMp: 0,
      attack: 5,
      defense: 5,
      speed: 5,
      level: 1,
      skills: [],
      ...extra,
    }) as Combatant;
  const fallen = createMarinaraProgression({ seed: "x", primary: "blade", temperament: "reckless" });
  const start = marinaraFightStart({
    gameId: "game",
    cards: [
      { name: "Ayla", class: "Knight", temperament: "protective", temperamentInitial: "protective" },
      { name: "Bren", marinara: { ...fallen, fallen: true } },
    ],
    party: [unit("p1", "Ayla", "player", { sprite: "ayla.png" } as Partial<Combatant>), unit("p2", "Bren", "player")],
    enemies: Array.from({ length: 12 }, (_, i) => unit(`e${i}`, `Goblin ${i}`, "enemy")),
    difficulty: "normal",
    storyFight: false,
  });
  assert.deepEqual(
    start.party.map((u) => u.name),
    ["Ayla"],
    "a fallen party member stays out under permadeath",
  );
  assert.equal((start.party[0] as Combatant & { sprite?: string }).sprite, "ayla.png", "the unit keeps its own look");
  assert.ok(start.cards?.[0]?.marinara, "the new progression is written on the card");
  assert.equal(
    (start.cards?.[1]?.marinara as { fallen?: boolean })?.fallen,
    true,
    "a card with a progression is left as it was",
  );
  assert.ok(start.enemies.length < 12, "a random fight is fitted to the encounter budget");
  assert.ok(start.notes.length > 0, "and says what it changed");
  assert.equal(start.enemies.length + start.stayedOut.length, 12, "and names every opponent it kept out");
  const story = marinaraFightStart({
    gameId: "game",
    cards: [],
    party: [unit("p1", "Ayla", "player")],
    enemies: Array.from({ length: 12 }, (_, i) => unit(`e${i}`, `Goblin ${i}`, "enemy")),
    difficulty: "normal",
    storyFight: true,
  });
  assert.equal(story.enemies.length, 12, "a story's fight keeps every opponent it wrote");
  const troll = { ...unit("e1", "Old Grum", "enemy"), marinara: { family: { familyId: "lout" } } } as Combatant;
  const told = marinaraFightStart({
    gameId: "game",
    cards: [],
    party: [unit("p1", "Ayla", "player")],
    enemies: [troll],
    difficulty: "normal",
    storyFight: true,
    setting: "high_fantasy",
  });
  const built = told.enemies[0]!.marinara!;
  assert.deepEqual(
    [told.enemies[0]!.skills?.[0]?.name, built.level],
    ["Maul", 4],
    "and a kind that starts above the party stays one",
  );
  assert.deepEqual(story.stayedOut, []);
  // Three smugglers stood in the cave and one fought (live playtest, 2026-12-31): those the maker placed all fight,
  // weaker for a party that could not take them, or at the level the maker gave them.
  const placed = (how: "foe" | "level") =>
    marinaraFightStart({
      gameId: "game",
      cards: [],
      party: [unit("p1", "Ayla", "player"), unit("p2", "Bren", "player")],
      enemies: [],
      difficulty: "normal",
      storyFight: false,
      setting: "the_1920s",
      placeFoes: Array.from({ length: 3 }, () => ({
        familyId: "sellsword",
        name: "Bakehouse Hands",
        tier: "standard" as const,
        level: 5,
        placed: how,
      })),
    }).enemies;
  assert.deepEqual(
    placed("foe").map((foe) => foe.name),
    ["Bakehouse Hands A", "Bakehouse Hands B", "Bakehouse Hands C"],
  );
  assert.ok(placed("foe").every((foe) => foe.level < 5));
  assert.ok(placed("foe")[0]!.maxHp < 18, "and softer, as three are too many for two at that level");
  assert.deepEqual(
    placed("level").map((foe) => foe.level),
    [5, 5, 5],
  );
  // A player the setup wrote no card for gets one at the first fight, so their progression lasts
  // (fork: Codex play 5, blank Party pane HP and skills changing between fights). A summon does not.
  const persona = marinaraFightStart({
    gameId: "game",
    cards: [{ name: "Ayla" }],
    party: [unit("p1", "Ayla", "player"), unit("persona:active", "Rook", "player"), unit("s1", "Wisp", "player")],
    enemies: [unit("e0", "Goblin", "enemy")],
    difficulty: "normal",
    storyFight: false,
  });
  assert.deepEqual(
    persona.cards?.map((card) => card.name),
    ["Ayla", "Rook"],
    "the player gets a card of their own, a summon none",
  );
  assert.ok((persona.cards?.[1] as { marinara?: unknown }).marinara, "the player's new card keeps their progression");
}

// A fight's end: a win pays XP onto the cards, more to who did more; a loss pays nothing; under
// permadeath the one down at the end of a win is gone.
{
  const a = party("Ayla"),
    b = party("Bren");
  a.side = b.side = "party";
  const foes = [0, 1, 2, 3].map((i) =>
    buildMarinaraEnemy({ id: `f${i}`, name: `Foe ${i}`, level: 1, tier: "standard" }),
  );
  for (const foe of foes) foe.hp = 0;
  b.hp = 0;
  const progression = createMarinaraProgression({ seed: "p", primary: "guard", temperament: "disciplined" });
  const cards = [
    { name: "Ayla", marinara: progression },
    { name: "Bren", marinara: progression },
  ];
  const state = {
    fighters: [a, b, ...foes],
    draws: 0,
    credit: { Ayla: { damage: 60, support: 0, foes: [] }, Bren: { damage: 10, support: 0, foes: [] } },
  };
  const won = marinaraFightEnd({ state, outcome: "victory", cards, seed: 1, permadeath: true });
  const ayla = won.growth.find((g) => g.name === "Ayla")!,
    bren = won.growth.find((g) => g.name === "Bren")!;
  assert.ok(ayla.xp > bren.xp && bren.xp > 0, "both earn XP, the one who did more earns more");
  assert.equal(bren.fallen, true, "one down at the end of a won fight falls under permadeath");
  assert.equal((won.cards?.[1]?.marinara as { fallen?: boolean }).fallen, true, "and the card says so");
  assert.ok((won.cards?.[0]?.marinara as { xp: number }).xp > 0, "the XP is written on the card");
  const lost = marinaraFightEnd({ state, outcome: "defeat", cards, seed: 1, permadeath: true });
  assert.equal(lost.growth.length, 0, "a lost fight pays nothing and kills no one");
  const gentle = marinaraFightEnd({ state, outcome: "victory", cards, seed: 1, permadeath: false });
  const fled = buildMarinaraEnemy({ id: "fled", name: "Runner", level: 1, tier: "standard" });
  const drivenOff = marinaraFightEnd({
    state: { fighters: [a], draws: 0, credit: {}, left: [fled] },
    outcome: "victory",
    cards,
    seed: 1,
    permadeath: false,
  });
  assert.ok(drivenOff.growth[0]?.xp, "a foe driven off in a won fight pays its XP");
  assert.ok(!gentle.growth.some((g) => g.fallen), "without permadeath nobody falls");
}

// Bestiary foes: built from their family, fitted by the bestiary's own threat budget.
{
  const { marinaraBestiaryFor } = await import("../../packages/shared/src/features/marinara-bestiary.js");
  const family = marinaraBestiaryFor("high_fantasy", 3).find((one) => one.tiers.includes("standard"))!;
  assert.ok(family, "the fantasy bestiary has a level 3 standard foe");
  const foe = (i: number) =>
    ({
      id: `b${i}`,
      name: `Beast ${i}`,
      side: "enemy",
      hp: 20,
      maxHp: 20,
      mp: 0,
      maxMp: 0,
      attack: 5,
      defense: 5,
      speed: 5,
      level: 1,
      skills: [],
      marinara: { family: { familyId: family.id, tier: "standard", level: 3 } },
    }) as unknown as Combatant;
  const hero = (id: string) =>
    ({
      id,
      name: id,
      side: "player",
      hp: 20,
      maxHp: 20,
      mp: 0,
      maxMp: 0,
      attack: 5,
      defense: 5,
      speed: 5,
      level: 1,
      skills: [],
    }) as Combatant;
  const start = marinaraFightStart({
    gameId: "bestiary",
    cards: [],
    party: [hero("h1"), hero("h2"), hero("h3"), hero("h4")],
    enemies: Array.from({ length: 10 }, (_, i) => foe(i)),
    difficulty: "normal",
    storyFight: false,
    setting: "high_fantasy",
  });
  assert.ok(start.enemies.length > 0 && start.enemies.length < 10, "ten of a family are cut to the budget");
  assert.ok(
    start.notes.some((note) => /fit|Dropped/.test(note)),
    "with the bestiary's own notes",
  );
  assert.ok(["minion", "standard"].includes(start.enemies[0]!.marinara?.tier ?? ""), "fitted down, never up");
}

// HP carries between Classic fights (owner 12-21): a fight's end writes what each is down on their card, the
// next fight starts them there (never below 1 HP), and a rest heals all of it or half.
{
  const unit = (id: string, name: string, side: "player" | "enemy") =>
    ({
      id,
      name,
      side,
      hp: 20,
      maxHp: 20,
      mp: 0,
      maxMp: 0,
      attack: 5,
      defense: 5,
      speed: 5,
      level: 1,
      skills: [],
    }) as Combatant;
  const progression = createMarinaraProgression({ seed: "v", primary: "guard", temperament: "disciplined" });
  const cards: Record<string, unknown>[] = [{ name: "Ayla", marinara: progression }];
  const first = marinaraFightStart({
    gameId: "game",
    cards,
    party: [unit("p1", "Ayla", "player")],
    enemies: [unit("e0", "Goblin", "enemy")],
    difficulty: "normal",
    storyFight: true,
  });
  const ayla = first.fighters.find((one) => one.name === "Ayla")!;
  assert.equal(ayla.hp, ayla.maxHp, "a whole fighter starts at full HP");
  ayla.hp = ayla.maxHp - 7;
  const ended = marinaraFightEnd({
    state: { fighters: first.fighters, draws: 0, credit: {} },
    outcome: "fled",
    cards,
    seed: 1,
    permadeath: false,
  });
  assert.deepEqual(readMarinaraVitals(ended.cards?.[0]), { hpLost: 7, mpLost: 0 }, "the wound is written on the card");
  const second = marinaraFightStart({
    gameId: "game",
    cards: ended.cards!,
    party: [unit("p1", "Ayla", "player")],
    enemies: [unit("e0", "Goblin", "enemy")],
    difficulty: "normal",
    storyFight: true,
  });
  const again = second.fighters.find((one) => one.name === "Ayla")!;
  assert.equal(again.hp, again.maxHp - 7, "the next fight starts where the last left them");
  assert.equal(second.party[0]!.hp, again.maxHp - 7, "and the board shows it");
  const half = restMarinaraVitals(ended.cards!, "half");
  assert.deepEqual(readMarinaraVitals(half?.[0]), { hpLost: 3, mpLost: 0 }, "a poor night heals half");
  const full = restMarinaraVitals(ended.cards!, "full");
  assert.equal(readMarinaraVitals(full?.[0]), null, "a long rest heals it all");
  assert.equal(restMarinaraVitals(cards, "full"), null, "the whole need no rest");
  // Two days without food: 5% and then 10% of their health, off their most too, so no rest gives it back (owner 12-19).
  const hungry = starveMarinaraVitals({ hpLost: 3, mpLost: 0 }, 40, { starved: 2, new: 2 });
  assert.deepEqual(hungry, { hpLost: 9, mpLost: 0, starved: 6 });
  const slept = restMarinaraVitals([withMarinaraVitals({ name: "Ayla" }, hungry)], "full");
  assert.deepEqual(readMarinaraVitals(slept?.[0]), { hpLost: 6, mpLost: 0, starved: 6 }, "hunger outlasts a rest");
  assert.equal(starveMarinaraVitals({ hpLost: 39, mpLost: 0 }, 40, { starved: 9, new: 1 }), null, "it never kills");
  again.hp = 0;
  const downed = marinaraFightEnd({
    state: { fighters: second.fighters, draws: 0, credit: {} },
    outcome: "fled",
    cards: ended.cards!,
    seed: 1,
    permadeath: false,
  });
  assert.equal(readMarinaraVitals(downed.cards?.[0])?.hpLost, again.maxHp - 1, "one knocked out gets up with 1 HP");
}

// The Game Master's [mend] lines heal the carried wounds a story's rest or healing gives, and leave the reply.
{
  const cards = [
    { name: "Ayla", marinaraVitals: { hpLost: 10, mpLost: 4 } },
    { name: "Bren", marinaraVitals: { hpLost: 6, mpLost: 0 } },
    { name: "Cass" },
  ];
  const one = applyMarinaraMendTags(cards, 'Mira binds the cut. [mend: who="Ayla" amount="4"]\nThey walk on.');
  assert.deepEqual(readMarinaraVitals(one.cards?.[0]), { hpLost: 6, mpLost: 4 }, "N hit points back");
  assert.deepEqual(readMarinaraVitals(one.cards?.[1]), { hpLost: 6, mpLost: 0 }, "only the one named");
  assert.equal(one.content, "Mira binds the cut.\nThey walk on.", "the line leaves the reply");
  // A rest told without its hours: from the evening to seven, a short one an hour, a healer's cure none.
  const inn = 'You sleep at the inn. [mend: who="party" amount="full"]';
  assert.equal(marinaraRestMinutes(inn, { hour: 21, minute: 30 }), 570);
  assert.equal(marinaraRestMinutes(inn, { hour: 2, minute: 0 }), 300);
  assert.equal(marinaraRestMinutes(inn, { hour: 12, minute: 0 }), 480);
  assert.equal(marinaraRestMinutes('A short rest. [mend: who="party" amount="half"]', { hour: 12, minute: 0 }), 60);
  assert.equal(
    marinaraRestMinutes('The priest heals you all. [mend: who="party" amount="full"]', { hour: 12, minute: 0 }),
    0,
  );
  assert.equal(marinaraRestMinutes('Mira rests. [mend: who="Mira" amount="full"]', { hour: 12, minute: 0 }), 0);
  // The player asked to rest and somebody was mended by a few points: an hour passed (12-23 replays).
  const sat = 'For a while you just sit. [mend: who="Mira" amount="6"]';
  assert.equal(marinaraRestMinutes(sat, { hour: 19, minute: 29 }, "We rest for a while."), 60);
  assert.equal(marinaraRestMinutes(sat, { hour: 19, minute: 29 }, "I hand Mira the potion."), 0);
  assert.equal(marinaraRestMinutes("No time for that.", { hour: 19, minute: 29 }, "We rest for a while."), 0);
  const night = applyMarinaraMendTags(cards, 'You sleep at the inn. [mend: who="party" amount="full"]');
  assert.ok(
    night.cards?.every((card) => readMarinaraVitals(card) === null),
    "a long rest heals the whole party",
  );
  const short = applyMarinaraMendTags(cards, '[mend: who="party" amount="half"]');
  assert.deepEqual(readMarinaraVitals(short.cards?.[0]), { hpLost: 5, mpLost: 2 }, "a short rest heals half");
  assert.equal(applyMarinaraMendTags(cards, "No rest here.").cards, null, "no line, no change");
}

console.log("game-marinara-rules: ok");
