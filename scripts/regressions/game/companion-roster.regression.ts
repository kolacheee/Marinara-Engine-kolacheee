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
console.log("companion roster ok");
