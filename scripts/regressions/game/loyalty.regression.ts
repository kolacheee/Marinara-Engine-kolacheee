// Loyalty (hookup plan, phase 9): what moves it, what each companion likes, and who warns, leaves or opens up.
import assert from "node:assert/strict";
import {
  gameLoyaltyAfter,
  gameLoyaltyBand,
  gameLoyaltyBook,
  gameLoyaltyDay,
  gameLoyaltyFromBond,
  gameLoyaltyKept,
  gameLoyaltyLine,
  gameLoyaltyMove,
  gameLoyaltyOf,
  gameLoyaltyWorked,
  gameWorkTastes,
  type GameLoyaltyBook,
} from "../../../packages/shared/src/index.js";
import {
  gameCompanionNames,
  loyaltyBondPatch,
  loyaltyDayPatch,
} from "../../../packages/server/src/services/game/game-loyalty.service.js";

const names = ["Ana", "Bo", "Cy", "Dara", "Edda", "Finn", "Gwen", "Hale", "Ivo", "Juno"];
for (const name of names) {
  const tastes = gameWorkTastes(name);
  assert.deepEqual(gameWorkTastes(` ${name.toUpperCase()} `), tastes, "the same person, however the name is written");
  assert.equal(new Set([...tastes.likes, tastes.dislikes]).size, 3);
  const plain = gameWorkTastes(name, false);
  assert.ok(![...plain.likes, plain.dislikes].includes("enchanting"));
}
assert.ok(new Set(names.map((name) => gameWorkTastes(name).dislikes)).size > 3, "they don't all hate the same thing");

// work counts once a day, up or down by taste
const { likes, dislikes } = gameWorkTastes("Ana");
let book: GameLoyaltyBook = gameLoyaltyWorked({}, "Ana", { task: likes[0]!, day: 3 });
book = gameLoyaltyWorked(book, "Ana", { task: likes[1]!, day: 3 });
assert.equal(gameLoyaltyOf(book, "ANA").value, 52);
book = gameLoyaltyWorked(book, "Ana", { task: dislikes, day: 4 });
assert.equal(gameLoyaltyOf(book, "Ana").value, 49);

// a warning first, then two weeks' grace; made up to in time, the warning is forgotten
book = gameLoyaltyMove({}, "Bo", -40).book;
let days = gameLoyaltyDay(book, ["Bo"], 10);
assert.deepEqual([days.warns, days.leaves], [["Bo"], []]);
assert.deepEqual(gameLoyaltyDay(days.book, ["Bo"], 23).leaves, []);
assert.deepEqual(gameLoyaltyDay(days.book, ["Bo"], 24).leaves, ["Bo"]);
assert.match(gameLoyaltyLine(days.book, ["Bo"], true), /Bo: leaving, .*will leave soon/u);
// fed for ten days of them, one at five is won back; a content one gains nothing by it
let fed = gameLoyaltyMove({}, "Bo", -45).book;
fed = gameLoyaltyDay(fed, ["Bo"], 10).book;
for (let day = 0; day < 10; day++) fed = gameLoyaltyKept(fed, "Bo");
assert.deepEqual(gameLoyaltyDay(fed, ["Bo"], 24).leaves, []);
assert.equal(gameLoyaltyOf(fed, "Bo").warned, undefined);
assert.equal(gameLoyaltyOf(gameLoyaltyKept({}, "Ana"), "Ana").value, 50);
const mended = gameLoyaltyAfter(days.book, "Bo", "rescued");
assert.equal(mended.after, "unhappy");
assert.equal(gameLoyaltyOf(mended.book, "Bo").warned, undefined);

// the devoted bring up a matter of their own, one at a time and once each
book = { ana: { value: 90 }, cy: { value: 85 } };
days = gameLoyaltyDay(book, ["Ana", "Cy"], 5);
assert.deepEqual(days.raises, ["Ana"]);
days = gameLoyaltyDay(days.book, ["Ana", "Cy"], 6);
assert.deepEqual(days.raises, ["Cy"]);
const settled = gameLoyaltyAfter(days.book, "Ana", "settled").book;
assert.deepEqual([gameLoyaltyOf(settled, "Ana").matter, gameLoyaltyOf(settled, "Ana").value], ["settled", 100]);
assert.deepEqual(gameLoyaltyDay(settled, ["Ana", "Cy"], 7).raises, []);

assert.deepEqual([-50, -10, 0, 5, 30].map(gameLoyaltyFromBond), [-10, -3, 0, 2, 10]);
assert.deepEqual([0, 15, 35, 60, 80].map(gameLoyaltyBand), ["leaving", "unhappy", "steady", "loyal", "devoted"]);
assert.deepEqual(gameLoyaltyBook({ gameLoyalty: { Ana: { value: 900 }, Bo: { value: "x" }, Cy: 3 } }), {
  ana: { value: 100 },
});
assert.equal(gameLoyaltyLine({}, [], true), "");
// one the maker wrote has no drawn tastes, which could say the opposite of their own words
assert.match(gameLoyaltyLine({}, ["Ana"], true), /enjoys/u);
assert.doesNotMatch(gameLoyaltyLine({}, ["Ana"], true, new Set(["ana"])), /enjoys|dislikes/u);
// in the game: the player has none, reserves count, and one who leaves takes their place in the party with them
{
  const meta: Record<string, unknown> = {
    gameCharacterCards: [{ name: "Hero" }, { name: "Ana" }, { name: "Bo" }],
    gamePartyCharacterIds: ["id-ana", "id-bo"],
    gameSetupConfig: { partyCharacterIds: ["id-ana", "id-bo"] },
    gameReserves: [{ id: "id-cy", name: "Cy", card: { name: "Cy" }, post: { kind: "camp" } }],
    gameLoyalty: { bo: { value: 5, warned: -4 }, cy: { value: 90 }, ana: { value: 16 } },
    gameLoyaltyDay: 9,
  };
  assert.deepEqual(gameCompanionNames(meta, "Hero"), ["Ana", "Bo", "Cy"]);
  const now = {
    player: "Hero",
    hungry: false,
    memberIds: new Map([
      ["ana", "id-ana"],
      ["bo", "id-bo"],
    ]),
    characterIds: ["id-ana", "id-bo"],
  };
  assert.equal(loyaltyDayPatch(meta, { ...now, day: 9 }), null, "once a day");
  assert.equal(loyaltyDayPatch({ ...meta, gameActiveState: "combat" }, { ...now, day: 10 }), null);
  const next = loyaltyDayPatch(meta, { ...now, day: 10 })!;
  assert.deepEqual(next.characterIds, ["id-ana"]);
  assert.deepEqual(next.metadata.gamePartyCharacterIds, ["id-ana"]);
  assert.deepEqual(next.metadata.gameCharacterCards, [{ name: "Hero" }, { name: "Ana" }]);
  const lines = (next.metadata.gameActsPending as { lines: string[] }).lines;
  assert.match(lines.join("\n"), /told of a personal matter.*Cy[\s\S]*lost Bo/u);
  assert.match(JSON.stringify(next.metadata.gameJournal), /Bo has left the company\./u);
  // and is forgotten, so a rehire starts afresh instead of walking out again unwarned
  assert.equal(gameLoyaltyBook(next.metadata).bo, undefined);
  // a warning not yet heard in a turn holds them: one long walk can't warn and lose them unseen (Sonnet company
  // playtest, 2026-12-23)
  const unheard = {
    ...meta,
    gameActsPending: { lines: ["heard from Bo that they will leave within two weeks unless things change"] },
  };
  assert.deepEqual(loyaltyDayPatch(unheard, { ...now, day: 10 })!.characterIds, ["id-ana", "id-bo"]);
  // a hungry day wears on everybody
  const starved = loyaltyDayPatch(meta, { ...now, day: 10, hungry: true })!;
  assert.equal(gameLoyaltyBook(starved.metadata).ana!.warned, 10);
  // the warning says why and what wins them back (Sonnet company playtest, 2026-12-23)
  assert.match(
    JSON.stringify(starved.metadata.gameJournal),
    /Ana will leave within two weeks[^"]*after going hungry[^"]*Every day they are fed wins a little back; work they enjoy/u,
  );
  // but not on someone posted to a place, who eats there; and a captive can't walk out
  const away = {
    ...meta,
    gameReserves: [{ id: "npc:di", name: "Di", card: { name: "Di" }, post: { kind: "place", placeId: "town" } }],
    gameLoyalty: { ...(meta.gameLoyalty as object), di: { value: 0, warned: -4 } },
  };
  assert.equal(
    gameLoyaltyBook(loyaltyDayPatch({ ...away, gameLoyalty: {} }, { ...now, day: 10, hungry: true })!.metadata).di,
    undefined,
  );
  const left = (more: object) =>
    /Di has left/u.test(JSON.stringify(loyaltyDayPatch({ ...away, ...more }, { ...now, day: 10 })!.metadata));
  const captive = { placeId: "cave", name: "the cave", ransom: 5, day: 8 };
  const member = { since: 0, wagePerDay: 0, morale: 50 };
  const held = {
    buildings: [],
    stashes: {},
    supplies: [],
    currency: [],
    members: { "npc:di": { ...member, captive } },
  };
  assert.deepEqual([left({}), left({ gameCompany: held })], [true, false]);

  const bond = (action: string, npcId = "Ana") => loyaltyBondPatch(meta, [{ npcId, action }]);
  assert.equal(gameLoyaltyBook(bond("rescued")).ana!.value, 24);
  assert.deepEqual(bond("rescued", "Innkeeper"), {});
  assert.deepEqual(bond("settled_matter", "Cy"), {}, "nothing raised yet");
  const done = loyaltyBondPatch({ ...meta, ...next.metadata }, [{ npcId: "Cy", action: "settled_matter" }]);
  assert.equal(gameLoyaltyBook(done).cy!.matter, "settled");
}
console.log("loyalty ok");
