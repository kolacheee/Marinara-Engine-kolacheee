// In service to a kingdom, an army or a firm (the owner, 2026-12-26): orders now and then, weekly pay, a higher rank for
// good work, patience before a dismissal, and leaving at any time.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_SERVICE_DAYS,
  WORLD_SERVICE_QUIET_DAYS,
  WORLD_STARTER_KITS,
  applyWorldTags,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readWorldLedger,
  worldHomeTermsLine,
  worldHomesPendingFromMetadata,
  worldPresent,
  worldServiceLines,
  worldServicePay,
  worldServiceState,
  worldServiceWeeksDue,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

const dir = mkdtempSync(join(tmpdir(), "world-service-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { setupServiceTag } = await import("../../../packages/server/src/services/game/story-powers.js");

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
assert.ok(parsed.ok);
const checked = checkWorldBrief(parsed.kit, { briefVersion: 1, premise: "x" });
assert.ok(checked.ok);
const inputs = { kit: parsed.kit, seed: 3, grounding: "expand" as const, brief: checked.brief };
const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
const realm = game.world.places.find((place) => place.depth === 0)!;
const replies: string[] = [];
const say = (text: string) => {
  replies.push(applyWorldTags(text, game, readWorldLedger(replies)));
  return replies.at(-1)!;
};
const now = () => worldPresent(game, readWorldLedger(replies));
const service = () => now().service![0]!;

// Sworn to a realm, from the setup's own words.
const tag = setupServiceTag({ role: "sworn knight", group: realm.name.toLowerCase(), duty: "patrols", pay: "wage" })!;
assert.deepEqual(worldHomesPendingFromMetadata({ gameHomesPending: [tag] }), [tag], "it waits with the homes' tags");
assert.match(say(tag), /result="ok"/u);
const start = now().day;
assert.deepEqual(
  [service().group, service().role, service().pay, service().duty, service().rankAt],
  [realm.name, "sworn knight", "wage", "patrols", 0],
);
assert.equal(setupServiceTag({ role: "x" }), null);

// Quiet, orders, and only slowly the last word.
const first = service();
const due = start + WORLD_SERVICE_QUIET_DAYS;
assert.deepEqual(
  [due - 1, due, due + WORLD_SERVICE_DAYS, due + 2 * WORLD_SERVICE_DAYS, due + 9 * WORLD_SERVICE_DAYS].map((day) =>
    worldServiceState(first, day),
  ),
  ["quiet", "due", "warned", "cut", "last"],
);
assert.doesNotMatch(worldServiceLines([first], start)[0]!, /duty="done"/u);
assert.match(worldServiceLines([first], due)[0]!, /\[plot:\].*duty="done"/su);

// Paid by the week, never twice, never for an oath, and more with each rank.
assert.equal(worldServiceWeeksDue(first, undefined, start + 6), 0);
assert.equal(worldServiceWeeksDue(first, undefined, start + 15), 2);
assert.equal(worldServiceWeeksDue(first, start + 14, start + 15), 0);
assert.equal(worldServiceWeeksDue({ ...first, pay: "none" }, undefined, start + 90), 0);
assert.ok(worldServicePay({ pay: "wage", rankAt: 2 }, 40) > worldServicePay({ pay: "wage", rankAt: 0 }, 40));

// Two jobs earn a step up, which counts once a title is given.
for (const note of ["cleared the road", "escorted the envoy"]) {
  say('[world: days="9"]');
  assert.match(say(`[world: duty="done" group="${realm.name}" note="${note}"]`), /result="ok"/u);
}
assert.equal(service().jobs, 2);
assert.equal(worldServiceState(service(), now().day), "quiet");
assert.equal(now().standing[realm.name], 16);
assert.match(worldServiceLines([service()], now().day)[0]!, /earned a step up/u);
say(`[world: service="sworn knight" group="${realm.name}" rank="Knight Captain"]`);
assert.deepEqual([service().rank, service().rankAt, service().pay, service().jobs], ["Knight Captain", 1, "wage", 2]);
assert.doesNotMatch(worldServiceLines([service()], now().day)[0]!, /step up/u);

// A room from the same group asks for nothing of its own.
const room = {
  placeId: "p1",
  words: "a bunk",
  owners: ["Mara"],
  how: "provided" as const,
  by: realm.name,
  duty: "x",
  day: 1,
};
assert.match(worldHomeTermsLine(room, 60, [realm.name])!, /comes with the party's service/u);

// Free to go, with no black mark after honest work; nobody leaves a service they are not in.
assert.match(say('[world: service="left" group="The Moon"]'), /refused/u);
const standing = now().standing[realm.name];
say(`[world: service="left" group="${realm.name}"]`);
assert.deepEqual(now().service, []);
assert.equal(now().standing[realm.name], standing);

// Through a game: the pay lands in the purse once, the page shows it, and resigning waits for the next reply to tell it.
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createGameCompany } = await import("../../../packages/server/src/services/game/game-company.service.js");
const { payGameService } = await import("../../../packages/server/src/services/game/game-service.service.js");
const { gameHomeMoney } = await import("../../../packages/server/src/services/game/game-homes.service.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");
const { passGameInventoryTime } = await import("../../../packages/server/src/services/game/game-inventory.service.js");
try {
  const db = await getDB();
  const chats = createChatsStorage(db);
  for (const kitId of ["high_fantasy", "modern_day", "post_apocalyptic", "space_opera"]) {
    const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === kitId)!);
    assert.ok(read.ok);
    const brief = checkWorldBrief(read.kit, { briefVersion: 1, premise: "x" });
    assert.ok(brief.ok);
    const chat = (await chats.create({ name: kitId, mode: "game", characterIds: [] }))!;
    await chats.patchMetadata(chat.id, {
      gameWorldKit: read.kit,
      gameWorld: { seed: 5, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief: brief.brief },
      gameSetupConfig: { genre: kitId, partyCharacterIds: [] },
      gameCharacterCards: [{ name: "Hero" }],
      gameTime: { day: 1, hour: 9, minute: 0 },
      gameHomesPending: [setupServiceTag({ role: "scout", group: "The Watch", duty: "patrols", pay: "wage" })],
    });
    const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata) as Record<string, unknown>;
    const world = (await loadGameWorld(db, chat.id, await meta()))!;
    const serves = { group: "The Watch", role: "scout", pay: "wage" as const, rankAt: 0, day: 0, served: 0, jobs: 0 };
    const pay = async (day: number) => payGameService(db, chat.id, await meta(), world, { service: [serves], day });
    const purse = async () => {
      const { family } = (await gameHomeMoney(db, chat.id))!;
      return (((await meta()).gameInventory as Array<{ name: string; quantity: number }> | undefined) ?? []).reduce(
        (sum, stack) => sum + stack.quantity * (family.find((coin) => coin.name === stack.name)?.value ?? 0),
        0,
      );
    };
    await pay(6);
    assert.equal(await purse(), 0);
    await pay(15);
    const got = await purse();
    assert.ok(got > 0, `${kitId}: paid`);
    await pay(16);
    assert.equal(await purse(), got, `${kitId}: paid once`);
    assert.match(JSON.stringify((await meta()).gameActsPending), /The Watch paid the party .* for 2 weeks/u);
    await pay(60);
    assert.equal(await purse(), got, `${kitId}: nothing for weeks of nothing`);

    // Days rested through without a reply are paid too, by the game's own clock.
    await chats.patchMetadata(chat.id, {
      gameServicePaid: {},
      gameWorldDay0: 1,
      gameTime: { day: 9, hour: 9, minute: 0 },
    });
    await passGameInventoryTime(db, chat.id, 60);
    const rested = await purse();
    assert.ok(rested > got, `${kitId}: paid as the clock moved`);
    await passGameInventoryTime(db, chat.id, 60);
    assert.equal(await purse(), rested, `${kitId}: once for that week`);
    await chats.patchMetadata(chat.id, { gameTime: { day: 1, hour: 9, minute: 0 } });

    const company = createGameCompany(db);
    const view = await company.view(chat.id);
    assert.ok("service" in view);
    const [shown] = view.service;
    assert.deepEqual([shown?.group, shown?.role, shown?.state, shown?.next], ["The Watch", "scout", "quiet", 2]);
    console.info(`${kitId}: ${shown?.pay} a week`);
    await company.act(chat.id, { action: "resign", group: "The Watch" });
    const after = await company.view(chat.id);
    assert.ok("service" in after);
    assert.deepEqual(after.service, []);
    await assert.rejects(company.act(chat.id, { action: "resign", group: "The Watch" }));
  }
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
// A quest closed for them is the duty done, though the reply only closed its thread; one against them, one already told
// today and one that failed are not.
{
  const { dutiesByQuest } = await import("../../../packages/server/src/services/game/story-powers.js");
  const service = { group: "The Watch", role: "scout", since: 1, jobs: 0, rankAt: 0, served: 3 };
  const present = { day: 9, service: [service] } as never;
  const thread = (name: string, more: object) => ({ name, opened: 1, moved: 1, goal: "do it", ...more });
  const plot = {
    threads: [
      thread("The missing patrol", { from: "Captain Orne of the Watch" }),
      thread("The bell", { from: "Sergeant Thane Corriby" }),
      thread("The cellar", { goal: "Clear the cellar for the Watch" }),
      thread("The strongbox", { goal: "Steal the strongbox from the Watch" }),
    ],
  };
  const closed = (name: string, step = "close", more = "") =>
    dutiesByQuest(plot, `They are home. [plot: thread="${name}" step="${step}" note="All found."]${more}`, present);
  assert.equal(closed("The missing patrol"), `\n[world: duty="done" group="The Watch" note="All found."]`);
  assert.match(closed("The cellar"), /duty="done"/u);
  assert.equal(closed("The strongbox"), "");
  assert.match(closed("The missing patrol", "failed"), /duty="failed" group="The Watch"/u);
  // moved on, the party is out on it: nobody stops its pay on the road (Sonnet army playtest, 2026-12-26)
  assert.match(closed("The missing patrol", "moved"), /duty="begun" group="The Watch" note="The missing patrol"/u);
  assert.equal(closed("The strongbox", "moved"), "");
  assert.match(closed("The bell"), /duty="done" group="The Watch"/u);
  const out = { served: 3, ordered: 60 };
  assert.deepEqual(
    [9, 60, 61, 81, 93].map((day) => worldServiceState(out, day)),
    ["busy", "busy", "quiet", "warned", "cut"],
  );
  assert.equal(closed("The missing patrol", "close", `[world: duty="done" group="The Watch"]`), "");
  assert.equal(
    dutiesByQuest(plot, `[plot: thread="The cellar" step="close"]`, { day: 3, service: [service] } as never),
    "",
  );
  // an order that failed is not the job of the day before (Sonnet captain playtest, 2026-12-26: a failed one cost nothing)
  assert.match(
    dutiesByQuest(plot, `[plot: thread="The bell" step="failed"]`, { day: 3, service: [service] } as never),
    /duty="failed"/u,
  );
}
{
  // The unit is the company, by name, whatever number the story likes.
  const { gameUnitPrompt } = await import("../../../packages/server/src/services/game/game-service.service.js");
  const told = gameUnitPrompt(
    { gameCharacterCards: [{ name: "Rowan" }, { name: "Hesta" }], gameReserves: [{ id: "npc:orsa", name: "Orsa" }] },
    { service: [{ ...first, unit: "the Third Lances", rank: "Captain" }] },
  );
  assert.match(told, /the Third Lances is 3 people today.*Rowan, Hesta, Orsa\. Room for \d+ more/u);
  assert.equal(gameUnitPrompt({}, { service: [first] }), "");
}
console.info("world service: ok");
