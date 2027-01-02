// A fight between ships through the server (game-ship-fight.service.ts): the story's [vessels: ...] turn offers it, it
// keeps rests and trade closed while it lasts, the ship keeps its damage, the Game Master hears the end once, and a
// boarding writes the turn that starts the deck fight with the boarders as foes.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { WORLD_STARTER_KITS, parseWorldKit, shipsFromMetadata } from "../../../packages/shared/src/index.js";

const dir = mkdtempSync(join(tmpdir(), "ship-fight-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createGameShipFight } = await import("../../../packages/server/src/services/game/game-ship-fight.service.js");
const { gameFightOn } = await import("../../../packages/server/src/services/game/game-roster-place.js");
const { GameRouteRefusal } = await import("../../../packages/server/src/services/game/game-request-results.js");
try {
  const db = await getDB();
  const chats = createChatsStorage(db);
  const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "pirate_isles")!);
  assert.ok(read.ok);
  const meta = async (id: string) => JSON.parse((await chats.getById(id))!.metadata) as Record<string, unknown>;
  const game = async (ships: unknown[]) => {
    const chat = (await chats.create({ name: "sea", mode: "game", characterIds: [] }))!;
    await chats.patchMetadata(chat.id, {
      gameWorldKit: read.kit,
      gameSetupConfig: { genre: "pirate", partyCharacterIds: [] },
      gameCharacterCards: [{ name: "Hero" }],
      gameTime: { day: 1, hour: 9, minute: 0 },
      gameInventory: [{ name: "Brig", quantity: 1 }],
      gameShips: ships,
    });
    return chat.id;
  };
  const brig = { id: "brig", item: "Brig", name: "Gull", hullClass: "sail.brig", hull: 80 };
  const fights = createGameShipFight(db);

  // A turn without [vessels: ...] starts no ship fight; one with it does, once.
  const chatId = await game([brig]);
  const plain = (await chats.createMessage({ chatId, role: "assistant", characterId: null, content: "Calm seas." }))!;
  assert.ok((await fights.act(chatId, { action: "start", messageId: plain.id })) instanceof GameRouteRefusal);
  const told = (await chats.createMessage({
    chatId,
    role: "assistant",
    characterId: null,
    content: "A sail on the horizon!\n[vessels: pirate sloop Black Gull]\n[state: combat]",
  }))!;
  const view = (await fights.view(chatId, told.id)) as { offer: { ship: string } | null };
  assert.equal(view.offer?.ship, "Gull");
  const started = (await fights.act(chatId, { action: "start", messageId: told.id })) as {
    fight: { ships: Array<{ name: string }> };
  };
  assert.deepEqual(
    started.fight.ships.map((ship) => ship.name),
    ["Gull", "Pirate sloop Black Gull"],
  );
  assert.equal(await gameFightOn(db, chatId, await meta(chatId)), true, "rests and trade wait for the ship fight");

  // Played to its end: the brig keeps what it lost, and the Game Master gets one line.
  const posts = (["helm", "guns", "engineering", "command"] as const).map((station) => ({ station, name: "Hero" }));
  let outcome: { kind: string } | null = null;
  for (let round = 0; round < 40 && !outcome; round++) {
    const got = (await fights.act(chatId, {
      action: "round",
      orders: { helm: "close", engineering: "brace", command: "demand" },
      posts,
    })) as { fight: { outcome: { kind: string } | null } };
    outcome = got.fight.outcome;
  }
  assert.ok(outcome, "the fight ends");
  const after = await meta(chatId);
  assert.equal(await gameFightOn(db, chatId, after), true, "nothing moves behind the fight screen until it is closed");
  if (outcome!.kind === "boarding" || outcome!.kind === "crippled")
    assert.ok((after.gameShipFight as { deckTurn?: string }).deckTurn, "the deck fight's turn is kept");
  const ship = shipsFromMetadata(after).find((each) => each.id === "brig")!;
  const fought = (after.gameShipFight as { fight: { ships: Array<{ id: string; hull: number }> } }).fight;
  assert.equal(ship.hull, fought.ships.find((each) => each.id === "brig")!.hull, "no regen after the fight");
  const lines = (after.gameActsPending as { lines: string[] }).lines;
  assert.equal((after.gameShipLog as Record<string, unknown[]>).brig!.length, 1, "the fight goes into the ship's log");
  assert.equal(lines.length, 1, lines.join(" | "));
  if (outcome!.kind === "won") {
    assert.ok(
      shipsFromMetadata(after).some((each) => each.id.startsWith("prize-")),
      "the prize joins the company",
    );
    assert.match(lines[0]!, /prize/);
  }
  if (outcome!.kind === "boarding" || outcome!.kind === "crippled") {
    const last = (await chats.listMessages(chatId)).at(-1)!;
    assert.match(last.content, /\[foes: Pirate boarder( \d+)?(; Pirate boarder \d+)*\]\n\[state: combat\]/);
  }

  // Yielding costs money, never a life, and the fight closes.
  const second = await game([brig]);
  const turn = (await chats.createMessage({
    chatId: second,
    role: "assistant",
    characterId: null,
    content: "[vessels: 2 navy frigates]\n[state: combat]",
  }))!;
  await fights.act(second, { action: "start", messageId: turn.id });
  const yielded = (await fights.act(second, { action: "round", orders: { command: "yield" }, posts })) as {
    fight: { outcome: { kind: string } };
  };
  assert.equal(yielded.fight.outcome.kind, "yielded");
  const yieldLine = ((await meta(second)).gameActsPending as { lines: string[] }).lines[0]!;
  assert.match(yieldLine, /tow .* to port/);
  assert.match(yieldLine, /nobody is killed/);
  assert.deepEqual(await fights.act(second, { action: "close" }), { closed: true });
  assert.equal((await meta(second)).gameShipFight?.closed, true);
  // the same turn never starts it again, and says it is done
  assert.ok((await fights.act(second, { action: "start", messageId: turn.id })) instanceof GameRouteRefusal);
  assert.equal(((await fights.view(second, turn.id)) as { done: boolean }).done, true);

  await fights.act(chatId, { action: "close" });
  assert.equal(await gameFightOn(db, chatId, await meta(chatId)), false);

  {
    const named = await game([brig]);
    const { createGameShips: makeShips } =
      await import("../../../packages/server/src/services/game/game-ships.service.js");
    await makeShips(db).act(named, { action: "character", shipId: "brig", mascot: "a parrot called Cap" });
    const seen = (await makeShips(db).view(named)) as { ships: Array<{ character: { mascot: string } }> };
    assert.equal(seen.ships[0]!.character.mascot, "a parrot called Cap", "the player names the ship's animal");
  }

  // A chase comes first, once, before the first round.
  {
    const chaseGame = await game([brig]);
    const chaseTurn = (await chats.createMessage({
      chatId: chaseGame,
      role: "assistant",
      characterId: null,
      content: "[vessels: pirate sloop Red Biter]\n[state: combat]",
    }))!;
    const opened = (await fights.act(chaseGame, { action: "start", messageId: chaseTurn.id })) as {
      fight: { chase: boolean };
    };
    assert.equal(opened.fight.chase, true, "the chase is offered first");
    const ran = (await fights.act(chaseGame, { action: "chase", choice: "close", helm: "Hero" })) as {
      fight: { chase: boolean; log: string[] };
    };
    assert.equal(ran.fight.chase, false);
    assert.match(ran.fight.log.at(-1)!, /^The chase/);
    assert.ok(
      (await fights.act(chaseGame, { action: "chase", choice: "run" })) instanceof GameRouteRefusal,
      "only once",
    );
    await fights.act(chaseGame, { action: "round", orders: { command: "yield" }, posts });
    await fights.act(chaseGame, { action: "close" });
  }

  // The Game Master lists the company's own ship too: it is never a foe.
  const ownTold = await game([brig]);
  const ownTurn = (await chats.createMessage({
    chatId: ownTold,
    role: "assistant",
    characterId: null,
    content: "[vessels: 1 player-owned two-masted brig Gull sailed by Hero; 1 pirate sloop Red Biter]\n[state: combat]",
  }))!;
  const ownStart = (await fights.act(ownTold, { action: "start", messageId: ownTurn.id })) as {
    fight: { ships: Array<{ name: string; side: string }> };
  };
  assert.deepEqual(
    ownStart.fight.ships.filter((one) => one.side === "foe").map((one) => one.name),
    ["Pirate sloop Red Biter"],
    "the party's own ship is not among the foes",
  );

  // A ship already dead in the water is boarded at once, and the crew living aboard fight on deck.
  const third = await game([{ ...brig, hull: 0 }]);
  await chats.patchMetadata(third, {
    gameReserves: [{ id: "npc:bo", name: "Bo", post: { kind: "camp" }, card: { name: "Bo" } }],
  });
  const again = (await chats.createMessage({
    chatId: third,
    role: "assistant",
    characterId: null,
    content: "[vessels: a pirate cutter]\n[state: combat]",
  }))!;
  assert.ok(((await fights.view(third, again.id)) as { offer: unknown }).offer, "a crippled ship is still offered");
  const sunk = (await fights.act(third, { action: "start", messageId: again.id })) as {
    fight: { outcome: { kind: string } | null };
  };
  assert.equal(sunk.fight.outcome?.kind, "crippled");
  const deckTurn = (await chats.listMessages(third)).at(-1)!.content;
  assert.match(deckTurn, /\[foes: Pirate boarder( \d+)?(; Pirate boarder \d+)*\]/);
  const { shipCrewAboard } = await import("../../../packages/shared/src/index.js");
  assert.deepEqual(
    shipCrewAboard(await meta(third), deckTurn).map((one) => one.name),
    ["Bo"],
    "the crew aboard join the deck fight",
  );
  assert.deepEqual(shipCrewAboard(await meta(third), "Later that day."), [], "only while that turn is the last");
  await fights.act(third, { action: "close" });
  // Upgrades are researched in a settlement and built at a port: neither is possible out at sea.
  const { createGameShips } = await import("../../../packages/server/src/services/game/game-ships.service.js");
  const shipsService = createGameShips(db);
  const atSea = await shipsService.act(third, { action: "research", upgrade: "guns" });
  assert.ok(atSea instanceof GameRouteRefusal && /settlement/.test(JSON.stringify(atSea.body)));
  const noPort = await shipsService.act(third, { action: "build", shipId: "brig", upgrade: "guns" });
  assert.ok(noPort instanceof GameRouteRefusal && /port/.test(JSON.stringify(noPort.body)));
  const shown = (await shipsService.view(third)) as { research: Array<{ id: string; known: boolean }> };
  assert.equal(shown.research.length, 8);
  const deckShown = (await shipsService.view(third)) as { ships: Array<{ deck: { names: string[] } }> };
  assert.ok(deckShown.ships[0]!.deck.names.includes("Captain's cabin"));

  // The flag: a navy crew, then its name after a fight it wins against pirates.
  {
    const flagged = await game([brig]);
    await shipsService.act(flagged, { action: "flag", flag: "service", serves: "the Royal Navy" });
    const view = (await shipsService.view(flagged)) as { notoriety: { flag: string; rank: string } };
    assert.equal(view.notoriety.flag, "service");
    assert.equal(view.notoriety.rank, "Lieutenant");
    assert.ok(
      ((await meta(flagged)).gameActsPending as { lines: string[] }).lines.some((one) => /Royal Navy/.test(one)),
    );
  }

  // Mutiny: the nights aboard sour an unhappy crew, and the captain answers from the Ships tab once a day.
  {
    const { loyaltyDayPatch } = await import("../../../packages/server/src/services/game/game-loyalty.service.js");
    const sour = await game([brig]);
    await chats.patchMetadata(sour, {
      gameReserves: [{ id: "npc:bo", name: "Bo", post: { kind: "camp" }, card: { name: "Bo" } }],
      gameLoyalty: { bo: { value: 12 } },
      gameLoyaltyDay: 1,
    });
    const patch = loyaltyDayPatch(await meta(sour), {
      day: 2,
      hungry: false,
      memberIds: new Map(),
      characterIds: [],
    })!;
    assert.equal((patch.metadata.gameShipMutiny as { mood: string }).mood, "grumbling");
    assert.ok(
      (patch.metadata.gameActsPending as { lines: string[] }).lines.some((one) => /grumbling aboard/.test(one)),
      "the Game Master hears the crew grumble",
    );
    await chats.patchMetadata(sour, {
      gameShipMutiny: patch.metadata.gameShipMutiny,
      gameTime: { day: 2, hour: 9, minute: 0 },
    });
    const mood = ((await shipsService.view(sour)) as { crewMood: { mood: string; answers: unknown[] } }).crewMood;
    assert.equal(mood.mood, "grumbling");
    const talked = (await shipsService.act(sour, { action: "answer", answer: "talk" })) as { line: string };
    assert.match(talked.line, /talk/);
    assert.ok(
      (await shipsService.act(sour, { action: "answer", answer: "brig" })) instanceof GameRouteRefusal,
      "once a day",
    );
  }

  // Beds aboard: the server shows who sleeps where, moves one person and places everybody automatically.
  const { createGameBerths } = await import("../../../packages/server/src/services/game/game-berths.service.js");
  const beds = createGameBerths(db);
  const bunks = await game([brig]);
  await chats.patchMetadata(bunks, {
    gameReserves: [
      { id: "npc:bo", name: "Bo", post: { kind: "camp" } },
      { id: "npc:cy", name: "Cy", post: { kind: "camp" } },
    ],
  });
  type Shown = { lodgings: Array<{ id: string; kind: string; people: Array<{ name: string; bed: string }> }> };
  const aboard = (await beds.view(bunks)) as Shown;
  assert.equal(aboard.lodgings[0]?.kind, "ship");
  assert.ok(["Hero", "Bo", "Cy"].every((name) => aboard.lodgings[0]!.people.some((one) => one.name === name)));
  const moved = (await beds.act(bunks, {
    action: "move",
    lodging: "ship:brig",
    name: "Bo",
    space: "ship:brig",
    room: "captain",
  })) as Shown;
  assert.ok(moved.lodgings);
  assert.deepEqual(((await meta(bunks)).gameBerths as Record<string, Record<string, string[]>>)["ship:brig"]!.captain, [
    "Bo",
  ]);
  const full = await beds.act(bunks, {
    action: "move",
    lodging: "ship:brig",
    name: "Cy",
    space: "ship:brig",
    room: "nope",
  });
  assert.ok(full instanceof GameRouteRefusal);
  const auto = (await beds.act(bunks, { action: "auto", lodging: "ship:brig" })) as Shown;
  assert.ok(auto.lodgings[0]!.people.every((one) => one.bed !== "none"));

  // Voyage events: a crossing by the company's ship meets something once per walk, and its outcome is told once.
  const { createGameVoyage } = await import("../../../packages/server/src/services/game/game-voyage.service.js");
  const { worldWayVehicle, shipMeansNames, voyageEventFor } = await import("../../../packages/shared/src/index.js");
  const voyages = createGameVoyage(db);
  const seaWay = read.kit.travel.find((way) => worldWayVehicle(read.kit, way.id, shipMeansNames([brig])))!;
  assert.ok(seaWay, "the kit has a way the brig sails");
  let walkId = "";
  for (let n = 0; n < 50 && !walkId; n++) if (voyageEventFor(`v${n}`, 3, "sail")) walkId = `v${n}`;
  const sea = await game([brig]);
  await chats.patchMetadata(sea, {
    gameWorldWalk: { id: walkId, from: "a", to: "b", days: 3, ways: [seaWay.id] },
  });
  type Voyage = { voyage: { event: string; choices: Array<{ id: string; skill?: string }>; chosen?: string } | null };
  const met = (await voyages.act(sea, { action: "check" })) as Voyage;
  assert.ok(met.voyage, "the crossing met something");
  assert.deepEqual(((await voyages.act(sea, { action: "check" })) as Voyage).voyage?.event, met.voyage!.event);
  const sure = met.voyage!.choices.find((choice) => !choice.skill && choice.id !== "board")!;
  const done = (await voyages.act(sea, { action: "choose", choice: sure.id })) as Voyage;
  assert.equal(done.voyage?.chosen, sure.id);
  const pendingLines = ((await meta(sea)).gameActsPending as { lines: string[] }).lines;
  assert.ok(pendingLines.some((one) => one.startsWith("on the voyage")));
  assert.ok((await voyages.act(sea, { action: "choose", choice: sure.id })) instanceof GameRouteRefusal);
  assert.deepEqual(await voyages.act(sea, { action: "close" }), { voyage: null });
  // the hours a result costs move the scene's clock too, which the header shows
  let stormWalk = "";
  for (let n = 0; n < 400 && !stormWalk; n++)
    if (voyageEventFor(`s${n}`, 3, "sail")?.id === "storm") stormWalk = `s${n}`;
  const stormy = await game([brig]);
  await chats.patchMetadata(stormy, {
    gameTime: { day: 2, hour: 21, minute: 12 },
    gameWorldWalk: { id: stormWalk, from: "a", to: "b", days: 3, ways: [seaWay.id] },
  });
  const { createGameStateStorage } =
    await import("../../../packages/server/src/services/storage/game-state.storage.js");
  const states = createGameStateStorage(db);
  await states.create({ chatId: stormy, messageId: "", swipeIndex: 0, time: "21:18" } as never);
  await voyages.act(stormy, { action: "check" });
  const around = (await voyages.act(stormy, { action: "choose", choice: "around" })) as { voyage: { time: string } };
  assert.match(around.voyage.time, /15:12/);
  assert.equal((await states.getLatest(stormy))?.time, around.voyage.time);
  // a walk on foot meets nothing at sea
  const land = await game([brig]);
  await chats.patchMetadata(land, { gameWorldWalk: { id: walkId, from: "a", to: "b", days: 3, ways: [] } });
  assert.equal(((await voyages.act(land, { action: "check" })) as Voyage).voyage, null);
  // a derelict boarded: each room searched once, its finds kept, and the Game Master told once on leaving
  let wreckWalk = "";
  for (let n = 0; n < 400 && !wreckWalk; n++)
    if (voyageEventFor(`w${n}`, 3, "sail")?.id === "derelict") wreckWalk = `w${n}`;
  assert.ok(wreckWalk, "some walk meets a derelict");
  const wreck = await game([brig]);
  await chats.patchMetadata(wreck, {
    gameWorldWalk: { id: wreckWalk, from: "a", to: "b", days: 3, ways: [seaWay.id] },
  });
  type Aboard = {
    voyage: { derelict?: { deck: { rooms: unknown[] }; searched: Record<string, { kind: string }>; left: boolean } };
  };
  await voyages.act(wreck, { action: "check" });
  assert.ok((await voyages.act(wreck, { action: "search", room: 1 })) instanceof GameRouteRefusal, "not aboard yet");
  const boarded = (await voyages.act(wreck, { action: "choose", choice: "board" })) as Aboard;
  assert.ok(boarded.voyage.derelict && boarded.voyage.derelict.deck.rooms.length > 3, "the wreck has rooms to walk");
  assert.equal(((await meta(wreck)).gameActsPending as { lines: string[] } | undefined)?.lines.length ?? 0, 0);
  let searchedView = boarded;
  for (let room = 0; room < boarded.voyage.derelict!.deck.rooms.length; room++)
    searchedView = (await voyages.act(wreck, { action: "search", room })) as Aboard;
  const kinds = Object.values(searchedView.voyage.derelict!.searched).map((one) => one.kind);
  assert.equal(kinds.length, boarded.voyage.derelict!.deck.rooms.length);
  assert.equal(kinds[0], "empty", "nothing waits where the party comes aboard");
  const searchedTwice = (await voyages.act(wreck, { action: "search", room: 1 })) as Aboard;
  assert.deepEqual(
    searchedTwice.voyage.derelict!.searched,
    searchedView.voyage.derelict!.searched,
    "a room is searched once",
  );
  const left = (await voyages.act(wreck, { action: "leave" })) as Aboard;
  assert.equal(left.voyage.derelict!.left, true);
  const wreckLines = ((await meta(wreck)).gameActsPending as { lines: string[] }).lines;
  assert.equal(wreckLines.filter((one) => one.includes("derelict")).length, 1);
  assert.ok((await voyages.act(wreck, { action: "leave" })) instanceof GameRouteRefusal, "told once");
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
console.log("ship fight regression passed");
