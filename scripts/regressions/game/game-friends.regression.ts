// Friendship, gifts and romance: closeness alone never starts or ends a romance, and only the player moves one.
import assert from "node:assert/strict";
import {
  GAME_GIFT_KINDS,
  gameFriendBook,
  gameFriendsText,
  gameFriendsTold,
  gameGiftMoves,
  gameGiftTaste,
  gameGiftTastes,
  gameRomanceNext,
  gameToldMinor,
  type GameFriendNow,
} from "../../../packages/shared/src/features/game-friends.ts";
import {
  friendsCarry,
  friendsForGm,
  spokenOf,
} from "../../../packages/server/src/services/game/game-friends.service.ts";

// Tastes: four different kinds for everybody, the same each time.
for (const name of ["Mira", "Old Tam", "Lin Yue", "Vera"]) {
  const { loves, likes, hates } = gameGiftTastes(name);
  assert.equal(new Set([loves, ...likes, hates]).size, 4);
  assert.deepEqual(gameGiftTastes(` ${name.toUpperCase()} `), gameGiftTastes(name));
  assert.equal(GAME_GIFT_KINDS.filter((kind) => gameGiftTaste(name, kind) === "plain").length, 4);
}
assert(gameGiftMoves("loves", true, false) > gameGiftMoves("loves", false, false));
assert.equal(gameGiftMoves("hates", true, true), gameGiftMoves("hates", false, false));

// Steps: each waits for closeness and time, and none is skipped.
assert.deepEqual(gameRomanceNext(undefined, 0, 1), { stage: "interest", ready: true });
assert.equal(gameRomanceNext({ romance: { stage: "interest", since: 1 } }, 10, 9)?.wait, "closeness");
assert.equal(gameRomanceNext({ romance: { stage: "courting", since: 8 } }, 90, 9)?.wait, "days");
assert.equal(gameRomanceNext({ romance: { stage: "pledged", since: 1 } }, 100, 99), null);

// Adults only.
for (const text of [
  "A nine-year-old who sells matches",
  "A scrappy street urchin",
  "She is 16 years old",
  '{"age":"17"}',
  "Teenage apprentice",
  "Twenty other children live there, and she is 12 years old",
])
  assert(gameToldMinor([text]), text);
for (const text of [
  "A widow of forty with two children",
  "Aged 34, a former boy soldier",
  '{"age":"170"}',
  "A smith whose girl died young",
  "Trained since she was a child",
  "A serving girl of twenty-two",
])
  assert(!gameToldMinor([text]), text);

// What replies say: an asking fades, a refusal does not, and nothing in a reply starts a romance.
const names = ["Mira", "Tobin"];
const asked = '[romance: with="Mira" step="asked"]';
assert.deepEqual(gameFriendsTold([asked], names).asked, ["Mira"]);
assert.deepEqual(gameFriendsTold([asked, "", "", "", ""], names).asked, []);
assert.deepEqual(gameFriendsTold(['[romance: with="Tobin" step="never"]', "", "", "", "", ""], names).never, ["Tobin"]);
assert.deepEqual(gameFriendsTold(['[friend: name="Mira" told="2"][friend: name="Mira" told="9"]'], names).told, {
  mira: 2,
});

const card = (name: string) => ({ name, class: "Blade" });
const meta: Record<string, unknown> = {
  gamePartyCharacterIds: ["m", "t"],
  gameCharacterCards: [card("Mira"), card("Tobin")],
  gameNpcs: [{ id: "a", name: "Anselm", reputation: 50 }],
  gameFriends: { mira: { romance: { stage: "courting", since: 2 } } },
};
const replies = [
  // months with Tobin and a story that would like to pair everybody off
  '[bond: a="Kay" b="Tobin" by="20"][bond: a="Kay" b="Tobin" by="20"][romance: with="Tobin" step="together"][romance: with="Mira" step="end"]',
  "Anselm pours the wine.",
];
const carried = friendsCarry(meta, replies, "Kay");
assert.equal(gameFriendBook(carried).mira?.romance?.stage, "courting", "time with somebody else closes nothing");
assert.equal(gameFriendBook(carried).tobin?.romance, undefined, "a reply starts no romance");
const said = "I give Anselm a gift: a pear.";
const told = friendsForGm({ ...meta, gameFriendTurn: { said, note: "NOTE" } }, { replies, said }, "Kay")!;
assert.match(told, /The player has chosen: Mira, they are courting/u);
assert.match(told, /Anselm trusts Kay enough for part 1 of 3/u);
assert.match(told, /Companions do not fall in love/u);
assert.match(told, /This turn: NOTE/u);
assert.doesNotMatch(
  friendsForGm({ ...meta, gameFriendTurn: { said, note: "NOTE" } }, { replies, said: "I wait." }, "Kay")!,
  /NOTE/u,
);
const pair: GameFriendNow[] = names.map((name) => ({
  name,
  companion: true,
  value: 0,
  told: 0,
  here: true,
  ...(name === "Mira" ? { romance: "interest" as const } : {}),
}));
assert.match(gameFriendsText(pair, "Kay", true), /fall for one another .*but never Mira/u);
console.info("Friends: tastes, steps, adults only, and only the player moves a romance.");

// ── Somebody is there when the story calls them by either end of their name ──
assert.ok(spokenOf("Vantry folds her arms.", "Guildmistress Vantry"));
assert.ok(spokenOf("The baker wipes his hands.", "Baker"));
assert.ok(!spokenOf("You will need rope.", "Will Harrow"), "a word is not a name");
