// Companion roster (hookup plan, phase 9): the party size, and moving companions between the party and the reserve.
import assert from "node:assert/strict";
import {
  GAME_COMPANY_MAX,
  GAME_PARTY_SIZE,
  gameCampRoom,
  gameCompanyRoom,
  gamePartyRoom,
  gameReservesFromMetadata,
  gameRosterCall,
  gameRosterRest,
  gameRosterSwap,
  type GameRoster,
} from "../../../packages/shared/src/index.js";
import { moveInGameMetadata } from "../../../packages/server/src/services/game/game-roster.service.js";

const card = (name: string, hp: number) => ({ name, hp });
const roster: GameRoster = {
  partyIds: ["a", "b", "c"],
  cards: [card("Hero", 20), card("Ana", 7), card("Bo", 9), card("Cy", 11)],
  reserves: [
    {
      id: "npc:dov",
      name: "Dov",
      card: card("Dov", 5),
      post: { kind: "camp" },
    },
    {
      id: "e",
      name: "Eve",
      card: card("Eve", 6),
      post: { kind: "place", placeId: "p1" },
    },
  ],
};
const people = (r: GameRoster) => [...r.partyIds, ...r.reserves.map((each) => each.id)].sort();
const done = (change: ReturnType<typeof gameRosterCall>) => {
  assert.ok(change.ok, JSON.stringify(change));
  return change.roster;
};

assert.equal(gamePartyRoom(GAME_PARTY_SIZE, roster.partyIds), 0);
assert.equal(gamePartyRoom(4, ["a", "b", "c", "d", "e"]), 0, "an older, larger party is left as it is");

// A full party takes nobody; a swap goes through, card and wounds with each, and the one who leaves takes the post.
assert.deepEqual(gameRosterCall(roster, "npc:dov", { size: 4 }), {
  ok: false,
  why: "full",
});
const swapped = done(
  gameRosterSwap(roster, { id: "a", name: "Ana" }, "e", {
    size: 4,
    placeId: "p1",
  }),
);
assert.deepEqual(swapped.partyIds, ["b", "c", "e"]);
assert.deepEqual(
  swapped.cards.map((each) => each.name),
  ["Hero", "Bo", "Cy", "Eve"],
);
assert.deepEqual(swapped.reserves.at(-1), {
  id: "a",
  name: "Ana",
  card: card("Ana", 7),
  post: { kind: "place", placeId: "p1" },
});
assert.deepEqual(people(swapped), people(roster), "nobody is lost or doubled");

// A posted reserve is only swapped in where they are, and a refused swap changes nothing.
const before = structuredClone(roster);
assert.deepEqual(
  gameRosterSwap(roster, { id: "a", name: "Ana" }, "e", {
    size: 4,
    placeId: "p2",
  }),
  {
    ok: false,
    why: "elsewhere",
  },
);
assert.deepEqual(roster, before);

// Out and back again is the same person, and a party over the limit can still swap one for one.
const back = done(
  gameRosterCall(done(gameRosterRest(roster, { id: "b", name: "Bo" })), "b", {
    size: 4,
  }),
);
assert.deepEqual(
  back.cards.find((each) => each.name === "Bo"),
  card("Bo", 9),
);
assert.deepEqual(back.reserves, roster.reserves);
done(gameRosterSwap(roster, { id: "a", name: "Ana" }, "npc:dov", { size: 2 }));
assert.deepEqual(gameRosterRest(roster, { id: "zz", name: "Zed" }), {
  ok: false,
  why: "not-in-party",
});

// The camp holds four reserves: a fifth is refused, a swap with a full camp still goes through.
const camper = (id: string) => ({
  id,
  name: id,
  card: null,
  post: { kind: "camp" as const },
});
const camped: GameRoster = {
  ...roster,
  reserves: ["w", "x", "y", "z"].map(camper),
};
assert.equal(gameCampRoom(camped.reserves), 0);
assert.deepEqual(gameRosterRest(camped, { id: "a", name: "Ana" }), {
  ok: false,
  why: "crowded",
});
assert.equal(done(gameRosterSwap(camped, { id: "a", name: "Ana" }, "x", { size: 4 })).reserves.length, 4);
assert.equal(gameCompanyRoom(roster), GAME_COMPANY_MAX - 6);

// Stored reserves are read back whole; broken and doubled rows are dropped.
assert.deepEqual(
  gameReservesFromMetadata({
    gameReserves: [...roster.reserves, roster.reserves[0], { id: "x" }, 3],
  }),
  roster.reserves,
);
assert.deepEqual(gameReservesFromMetadata({}), []);
// The server's move: the party ids, the setup's copy, the chat's library ids and the cards change together.
const meta = {
  gameSetupConfig: { partyCharacterIds: ["lib-a", "npc:bo"] },
  gamePartyCharacterIds: ["lib-a", "npc:bo"],
  gameCharacterCards: [card("Hero", 20), card("Ana Reed", 7), card("Bo", 9)],
};
const rested = moveInGameMetadata({ current: meta, chatCharacterIds: ["lib-a"], rest: { id: "lib-a", name: "Ana" } });
assert.ok(rested.ok);
assert.deepEqual(rested.characterIds, []);
assert.deepEqual(rested.patch.gameSetupConfig.partyCharacterIds, ["npc:bo"]);
assert.deepEqual(rested.patch.gameReserves, [
  { id: "lib-a", name: "Ana Reed", card: card("Ana Reed", 7), post: { kind: "camp" } },
]);
const called = moveInGameMetadata({ current: { ...meta, ...rested.patch }, chatCharacterIds: [], call: "lib-a" });
assert.ok(called.ok);
assert.deepEqual(called.characterIds, ["lib-a"]);
assert.equal(called.patch.gameCharacterCards.length, 3);
assert.deepEqual(
  moveInGameMetadata({ current: { ...meta, gameActiveState: "combat" }, chatCharacterIds: [], call: "x" }),
  { ok: false, why: "fighting" },
);
// Play22 F06: a camp reserve can't be swapped in inside a dungeon.
assert.deepEqual(
  moveInGameMetadata({ current: { ...meta, gameDungeonMap: { id: "crypt" } }, chatCharacterIds: [], call: "lib-a" }),
  { ok: false, why: "dungeon" },
);
// Playtest 2026-12-22: someone riding with a company cart is on its road and can't be called in until it arrives.
const onRoad = {
  ...meta,
  ...rested.patch,
  gameCompany: {
    buildings: [],
    stashes: {},
    members: {},
    carts: [
      {
        id: "cart-1",
        words: "Cart 1",
        placeId: "p1",
        trip: {
          from: "p1",
          to: "p2",
          toName: "Far",
          fromName: "Near",
          arrive: 9999,
          days: 3,
          members: ["lib-a"],
          hired: 0,
          cargo: [],
        },
      },
    ],
  },
};
assert.deepEqual(moveInGameMetadata({ current: onRoad, chatCharacterIds: [], call: "lib-a" }), {
  ok: false,
  why: "elsewhere",
});
console.log("companion roster ok");

// Every consumer uses the branch's separated cards/ids, even if an old mirror still names a reserve.
const { activeGamePartyCards, activeGamePartyIds } =
  await import("../../../packages/shared/src/features/game-companion-roster.js");
const { mergeRecruitIntoGameMetadata, isActiveGameFighter } =
  await import("../../../packages/server/src/services/game/game-party-roster.js");
const { gamePartySize } = await import("../../../packages/server/src/services/game/experience-companions.service.js");
const { resolveCharacterAdvancedPromptIds } =
  await import("../../../packages/server/src/services/prompt/macro-context.js");
const stale = {
  gamePartyCharacterIds: [...roster.partyIds, "e"],
  gameCharacterCards: [...roster.cards, ...roster.reserves.flatMap((r) => (r.card ? [r.card] : []))],
  gameReserves: roster.reserves,
};
assert.deepEqual(activeGamePartyIds(stale, ["e"]), roster.partyIds);
assert.deepEqual(activeGamePartyCards(stale), roster.cards);
assert.equal(gamePartySize(stale), 4, "encounter budgets count the player and active companions only");
assert.deepEqual(resolveCharacterAdvancedPromptIds(["e", "a"], "game", stale), roster.partyIds);
assert.equal(isActiveGameFighter(stale, "Eve"), false);
assert.equal(isActiveGameFighter(stale, "Hero"), true);
assert.equal(
  isActiveGameFighter({ gameCharacterCards: [{ name: "Hero Reed" }] }, "Hero"),
  true,
  "short player names still match",
);
assert.equal(
  isActiveGameFighter({ gameReserves: roster.reserves }, "Dov"),
  false,
  "a game without active sheets still excludes reserves",
);
const setup = { partyCharacterIds: [] } as Parameters<typeof mergeRecruitIntoGameMetadata>[0]["fallbackSetupConfig"];
let company: Record<string, unknown> = {
  gamePartyCharacterIds: [],
  gameCharacterCards: [{ name: "Hero" }],
  gameSetupConfig: setup,
};
const recruit = (current: Record<string, unknown>, n: number) =>
  mergeRecruitIntoGameMetadata({
    current,
    recruitId: `npc:member-${n}`,
    recruitName: `Member ${n}`,
    nextCard: { name: `Member ${n}`, hp: n },
    existingCardIndex: -1,
    fallbackSetupConfig: setup,
    chatCharacterIds: [],
    reservePost: { kind: "place", placeId: "town" },
  });
for (let n = 0; n < GAME_COMPANY_MAX - 1; n++) company = { ...company, ...recruit(company, n).patch };
assert.equal(activeGamePartyIds(company).length, 3);
assert.equal(activeGamePartyCards(company).length, 4);
const waiting = gameReservesFromMetadata(company);
assert.equal(waiting.length, GAME_COMPANY_MAX - 4);
assert.deepEqual(
  waiting.slice(0, 4).map((r) => r.post),
  Array(4).fill({ kind: "camp" }),
);
assert.deepEqual(waiting[4]!.post, { kind: "place", placeId: "town" });
const beforeFull = structuredClone(company);
assert.throws(() => recruit(company, 999), /company is full.*24/);
assert.deepEqual(company, beforeFull, "a refused recruit changes no cards or assignments");
assert.equal(recruit(company, 5).added, false, "recruiting an existing reserve is idempotent at the cap");
assert.deepEqual(recruit(company, 5).patch.gameReserves, waiting);
const legacy = { gamePartyCharacterIds: Array.from({ length: 6 }, (_, i) => `old-${i}`) };
assert.equal(activeGamePartyIds(legacy).length, 6, "old oversized active parties are preserved");
const { marinaraJoinPatch } =
  await import("../../../packages/server/src/services/game/marinara-card-classic.service.js");
const joinedReserve = marinaraJoinPatch(
  { ...company, gameSetupConfig: { ...setup, marinaraClasses: true } },
  { chatId: "test", name: "Member 5" },
);
assert.ok(joinedReserve.patch?.gameReserves?.find((r) => r.name === "Member 5")?.card?.marinara);
assert.equal(joinedReserve.patch?.gameCharacterCards, undefined, "Marinara welcome initializes the reserve in place");
console.log("active party, recruit capacity, reserve posts and Marinara welcome ok");

// People the party has won over may ask to join, while the company has room.
{
  const { gameMayJoinLine } = await import("../../../packages/shared/src/index.js");
  const npc = (name: string, reputation: number) => ({ id: name, name, reputation });
  const gameNpcs = [npc("Ada", 37), npc("Bram", 34), npc("Hero", 90), npc("Cy", 60), npc("Dee", 50), npc("Eli", 36)];
  const small = { gamePartyCharacterIds: ["npc:cy"], gameCharacterCards: [{ name: "Hero" }, { name: "Cy" }], gameNpcs };
  const line = gameMayJoinLine(small, "Hero");
  assert.match(line, /^Won over by the party: Dee, Ada, Eli\./);
  assert.doesNotMatch(line, /reserve/);
  assert.match(gameMayJoinLine({ ...small, gamePartyCharacterIds: ["a", "b", "c"] }, "Hero"), /wait in reserve/);
  assert.equal(gameMayJoinLine({ ...company, gameNpcs }, "Hero"), "", "a full company asks nobody");
  assert.equal(gameMayJoinLine({}, null), "");
}
console.log("people who may ask to join ok");

// Somebody who leaves is no longer counted, and comes back with the card they had.
{
  const { removeMemberFromGameMetadata } =
    await import("../../../packages/server/src/services/game/game-party-roster.js");
  const leave = (current: Record<string, unknown>, n: number) =>
    removeMemberFromGameMetadata({
      current,
      removedId: `npc:member-${n}`,
      removedName: `Member ${n}`,
      fallbackSetupConfig: setup,
      chatCharacterIds: [],
    }).patch;
  const fewer: Record<string, unknown> = { ...company, ...leave({ ...company }, 1) };
  assert.equal(activeGamePartyCards(fewer).length, 3, "food, danger and pay count three");
  const smaller: Record<string, unknown> = { ...fewer, ...leave(fewer, 5) };
  assert.equal(gameReservesFromMetadata(smaller).length, GAME_COMPANY_MAX - 5, "a reserve can leave too");
  const back = mergeRecruitIntoGameMetadata({
    current: smaller,
    recruitId: "npc:member-1",
    recruitName: "Member 1",
    nextCard: { name: "Member 1", hp: 99 },
    existingCardIndex: 0,
    fallbackSetupConfig: setup,
    chatCharacterIds: [],
  }).patch;
  assert.equal(back.gameCharacterCards.find((card) => card.name === "Member 1")!.hp, 1);
  assert.deepEqual(
    back.gameFormerCards!.map((card) => card.name),
    ["Member 5"],
  );
}
console.log("leaving and coming back ok");
