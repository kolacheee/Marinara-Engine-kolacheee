// A ship fight (shared features/ships/fight.ts), the same in every combat mode: the story starts it with
// [vessels: ...] and [state: combat], the screen plays it round by round with no model call, and its end goes to the
// Game Master once, as one line. When ships are side by side and somebody boards, the Engine writes the turn that
// starts the mode's own fight on deck, with the boarders as an ordinary [foes: ...] list.
import {
  applyGameInventoryOps,
  gameInventoryNameKey,
  normalizeGameInventoryStacks,
  rollDieSecurely,
  shipAfterFight,
  shipCalled,
  shipFightLogLines,
  shipFightRound,
  shipFightStart,
  shipFighterOf,
  shipToldRange,
  shipCrewInFight,
  shipEscorts,
  shipUnmannedSkill,
  shipFoePosts,
  shipFoesFromTag,
  shipHullClass,
  shipLineOf,
  shipLossTerms,
  shipMaxHull,
  shipState,
  shipsFromMetadata,
  shipsFromVesselsTag,
  shipRefusers,
  shipLogFromMetadata,
  shipLogWith,
  SHIP_CHASE_CHOICES,
  shipChase,
  shipChaseWeather,
  shipNotorietyAfterFight,
  shipNotorietyFromMetadata,
  shipNotorietyOn,
  shipWatchesFromMetadata,
  shipWatchSkill,
  gameLoyaltyBook,
  SHIP_BOARDING_SHARE,
  worldHomeSaid,
  SHIP_LINE_INFO,
  SHIP_STATIONS,
  gameLifeSkillBook,
  gameLifeSkillLevel,
  gameLifeSkillsOf,
  shipSpaceWeather,
  shipWeatherDown,
  type GameShip,
  type ShipSystem,
  type ShipFightOutcome,
  type ShipLine,
  type ShipPost,
  type GameShipFight,
  gameShipFightFromMetadata,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { loadGameWorld } from "./game-world.service.js";
import { createOverworld } from "./overworld.service.js";
import { gameHomeGatherCoins, gameHomeMoney, gameHomePay } from "./game-homes.service.js";
import { gamePartyLevel } from "./dungeon-spawns.service.js";
import { commitGameInventoryChange, loadGameInventoryItemBook } from "./game-inventory.service.js";

export { gameShipFightOn } from "@marinara-engine/shared";

/** The [vessels: ...] tag of a story turn, or null. */
export function shipVesselsTag(text: string | null | undefined): string | null {
  const found = [...(text ?? "").matchAll(/\[vessels:([^\]]{1,400})\]/giu)].at(-1)?.[1]?.trim();
  return found || null;
}

const order = z
  .object({
    target: z.string().max(80).optional(),
    helm: z.enum(["close", "open", "hold", "flee"]).optional(),
    aim: z.enum(["hull", "drive", "weapons", "defence", "sensors", "life"]).optional(),
    engineering: z.enum(["fix", "boost", "brace"]).optional(),
    fix: z.enum(["drive", "weapons", "defence", "sensors", "life"]).optional(),
    command: z.enum(["rally", "board", "demand", "yield", "none"]).optional(),
  })
  .strict();

export const shipFightActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), messageId: z.string().min(1).max(120) }).strict(),
  z
    .object({
      action: z.literal("round"),
      orders: order,
      posts: z.array(z.object({ station: z.enum(SHIP_STATIONS), name: z.string().min(1).max(120) }).strict()).max(12),
    })
    .strict(),
  z.object({ action: z.literal("close") }).strict(),
  // before the first round (ships/chase.ts): run, close in, or stand and fight; `helm` is who steers
  z
    .object({ action: z.literal("chase"), choice: z.enum(SHIP_CHASE_CHOICES), helm: z.string().max(120).optional() })
    .strict(),
]);
export type ShipFightAction = z.infer<typeof shipFightActionSchema>;

/** How well a person does at a station: the party's level gives everybody a base, Tinkering helps at engineering.
 *  ponytail: one base for every station; a ruleset's own stats (Dex for guns and so on) can feed it later. */
function postSkill(meta: Record<string, unknown>, name: string, station: (typeof SHIP_STATIONS)[number]): number {
  const base = Math.max(1, Math.round((gamePartyLevel(meta) ?? 3) / 2));
  if (station !== "engineering") return base;
  const tinkering = gameLifeSkillLevel(gameLifeSkillsOf(gameLifeSkillBook(meta), name).tinkering);
  return base + Math.floor(tinkering / 2);
}

export function createGameShipFight(db: DB) {
  const chats = createChatsStorage(db);

  async function load(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    return { chat, meta: parseMeta(chat.metadata) };
  }

  /** The party's ship that fights: the first one that is not crippled, else a crippled one (dead in the water, it is
   *  boarded at once rather than the ships turning into people on dry land). */
  const fightingShip = (ships: readonly GameShip[]) => {
    // a ship sailing for the trade is not with the party; an escort follows the ship that leads (crew.ts)
    const near = ships.filter((ship) => !ship.trader);
    return (
      near.find((ship) => !ship.escort && shipState(ship) !== "crippled") ??
      near.find((ship) => shipState(ship) !== "crippled") ??
      near[0]
    );
  };

  /** What the story turn asks: a fight between vessels, when the company has a ship to fight it with. */
  async function offered(chatId: string, messageId: string) {
    const loaded = await load(chatId);
    if (!loaded) return null;
    const message = await chats.getMessage(messageId);
    if (!message || message.chatId !== chatId) return null;
    // a turn whose ship fight was fought and closed never starts another
    if (gameShipFightFromMetadata(loaded.meta)?.anchor === messageId) return null;
    const tag = shipVesselsTag(message.content);
    const ship = fightingShip(shipsFromMetadata(loaded.meta));
    return tag && ship ? { ...loaded, tag, ship, told: message.content ?? "" } : null;
  }

  async function view(chatId: string, messageId?: string) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const held = gameShipFightFromMetadata(loaded.meta);
    // those refusing orders or in the brig man no station (ships/mutiny.ts)
    const day = Math.floor((loaded.meta.gameTime as { day?: number } | undefined)?.day ?? 0);
    const workers = await createOverworld(db).overworldWorkers(chatId, loaded.meta);
    const refusing = shipRefusers(loaded.meta, gameLoyaltyBook(loaded.meta), workers, day);
    const party = workers.filter((name) => !refusing.has(name));
    const offer = messageId && (!held || held.anchor !== messageId) ? await offered(chatId, messageId) : null;
    return {
      fight: held && !held.closed ? shown(held) : null,
      // the turn's ship fight is over and closed: nothing to start, nothing to hand back
      done: !!held?.closed && held.anchor === messageId,
      offer: offer ? { messageId, ship: shipCalled(offer.ship), vessels: offer.tag } : null,
      line: (() => {
        const ship = fightingShip(shipsFromMetadata(loaded.meta));
        return ship ? (shipHullClass(ship.hullClass)?.line ?? null) : null;
      })(),
      crew: party.map((name) => ({
        name,
        skills: Object.fromEntries(SHIP_STATIONS.map((station) => [station, postSkill(loaded.meta, name, station)])),
      })),
    };
  }

  function shown(held: GameShipFight) {
    const info = SHIP_LINE_INFO[held.fight.line];
    return {
      anchor: held.anchor,
      round: held.fight.round,
      line: held.fight.line,
      gun: info.gun,
      ships: held.fight.ships.map((ship) => {
        const hull = shipHullClass(ship.hullClass)!;
        return { ...ship, label: hull.label, mounts: hull.mounts, speed: hull.speed, armour: hull.armour };
      }),
      log: held.log.slice(-40),
      outcome: held.fight.outcome ?? null,
      settled: !!held.settled,
      // the chase comes first, before the first round (ships/chase.ts)
      chase: !held.chased && held.fight.round === 0 && !held.fight.outcome,
    };
  }

  async function act(chatId: string, action: ShipFightAction) {
    if (action.action === "start") return start(chatId, action.messageId);
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const held = gameShipFightFromMetadata(loaded.meta);
    if (!held) return new GameRouteRefusal(409, { error: "There is no ship fight." });
    if (action.action === "close") {
      if (!held.fight.outcome) return new GameRouteRefusal(409, { error: "The ship fight is not over." });
      await chats.patchMetadata(chatId, { gameShipFight: { ...held, closed: true } });
      return { closed: true };
    }
    if (held.fight.outcome) return new GameRouteRefusal(409, { error: "The ship fight is over." });
    if (action.action === "chase") {
      if (held.chased || held.fight.round > 0)
        return new GameRouteRefusal(409, { error: "The chase is already over." });
      const weather = shipChaseWeather(
        (loaded.meta.gameWeather as { type?: string } | undefined)?.type,
        held.fight.line,
      );
      const helm = action.helm ? postSkill(loaded.meta, action.helm, "helm") : 0;
      const roll =
        ([...`${held.anchor}:chase`].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7) % 1000) / 1000;
      const chased = shipChase(held.fight, action.choice, { helm, weather, roll });
      const words = {
        escaped: "The chase: the ship outran them and got clean away before a shot was fired.",
        caught: "The chase: they ran them down, and the fight begins at long range.",
        closed: "The chase: the ship closed in fast, and the fight begins at close range.",
        "held-off": "The chase: the enemy kept their distance, and the fight begins at medium range.",
        stood: "The ship stays to fight.",
      }[chased.result];
      const next: GameShipFight = { ...held, fight: chased.fight, chased: true, log: [...held.log, words].slice(-200) };
      await chats.patchMetadata(chatId, { gameShipFight: next });
      if (next.fight.outcome) return { fight: shown(await settle(chatId, next)) };
      return { fight: shown(next) };
    }
    // the watches (ships/watches.ts): a single watch is tired; at night those off duty are asleep for the first round
    const watches = shipWatchesFromMetadata(loaded.meta);
    const crew = await createOverworld(db).overworldWorkers(chatId, loaded.meta);
    const hour = Number((loaded.meta.gameTime as { hour?: number } | undefined)?.hour ?? 12);
    const posts: ShipPost[] = action.posts
      .map((post) => ({
        ...post,
        skill: shipWatchSkill(postSkill(loaded.meta, post.name, post.station), watches, crew, post.name, {
          hour,
          round: held.fight.round + 1,
        }),
      }))
      .filter((post) => post.skill >= 0);
    const fight = shipFightRound(held.fight, action.orders, posts, { posts: shipFoePosts(held.level) });
    const next: GameShipFight = {
      ...held,
      fight,
      log: [...held.log, `Round ${fight.round}`, ...shipFightLogLines(fight)].slice(-200),
    };
    await chats.patchMetadata(chatId, { gameShipFight: next });
    if (fight.outcome) return { fight: shown(await settle(chatId, next)) };
    return { fight: shown(next) };
  }

  async function start(chatId: string, messageId: string) {
    const offer = await offered(chatId, messageId);
    if (!offer) return new GameRouteRefusal(409, { error: "This turn doesn't start a ship fight." });
    const held = gameShipFightFromMetadata(offer.meta);
    if (held && held.anchor === messageId && !held.closed) return { fight: shown(held) };
    if (held && !held.fight.outcome && !held.closed)
      return new GameRouteRefusal(409, { error: "Another ship fight is going on." });
    const world = await loadGameWorld(db, chatId, offer.meta);
    const line: ShipLine = shipLineOf(world?.kit ?? null);
    const own = shipsFromMetadata(offer.meta).map((ship) => ship.name);
    const foes = shipFoesFromTag(shipsFromVesselsTag(offer.tag, line, own));
    if (!foes.length) return new GameRouteRefusal(409, { error: "This turn doesn't name any ships." });
    const level = Math.max(1, Math.round(gamePartyLevel(offer.meta) ?? 3));
    const seed = [...messageId].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);
    // space weather out there knocks the same systems out on every ship in it while it lasts (ships/space-weather.ts)
    const weather = shipSpaceWeather(offer.meta)?.effects ?? null;
    const weathered = <F extends { down: ShipSystem[] }>(fighter: F, ship: Pick<GameShip, "hullClass">): F => ({
      ...fighter,
      down: [...new Set([...fighter.down, ...shipWeatherDown(ship, weather)])],
    });
    // hired sailors fill the crew and serve the stations nobody of the party takes; escorts sail with the party
    // (ships/crew.ts)
    const day = Math.floor((offer.meta.gameTime as { day?: number } | undefined)?.day ?? 0);
    const aboard = (await createOverworld(db).overworldWorkers(chatId, offer.meta)).length;
    const party = weathered(
      shipFighterOf(offer.ship, "party", {
        crew: shipCrewInFight(offer.ship, aboard, day),
        unmanned: shipUnmannedSkill(offer.ship, aboard, day),
      }),
      offer.ship,
    );
    const escorts = shipEscorts(shipsFromMetadata(offer.meta), offer.ship.id, day).map((escort) =>
      weathered(
        shipFighterOf(escort, "party", {
          escort: true,
          crew: shipCrewInFight(escort, 0, day),
          unmanned: shipUnmannedSkill(escort, 0, day),
        }),
        escort,
      ),
    );
    // the story's own distance: grapnels on the rail or a ship alongside starts the fight at close range (playtest
    // 2027-01-02: the story had grapnels flying and the fight opened at long range)
    const range = shipToldRange(offer.told.replace(/\[[^\]]*\]/g, " "));
    const fight = shipFightStart(
      line,
      party,
      foes.map((foe) => ({ ...weathered(foe, foe), ...(range ? { range } : {}) })),
      seed,
      escorts,
    );
    // a ship already dead in the water cannot fight: the first foe comes alongside and boards
    if (shipState(offer.ship) === "crippled") {
      const boarder = fight.ships.find((ship) => ship.side === "foe")!;
      fight.ships[0] = { ...fight.ships[0]!, hull: 0, out: "crippled" };
      fight.events = [{ kind: "crippled", ship: fight.ships[0]!.id }];
      fight.outcome = {
        kind: "crippled",
        ship: boarder.id,
        boarders: Math.ceil(boarder.crew * SHIP_BOARDING_SHARE),
        ...(boarder.role ? { role: boarder.role } : {}),
      };
    }
    const made: GameShipFight = {
      anchor: messageId,
      shipId: offer.ship.id,
      level,
      // grapnels already on the rail leave no chase to run
      ...(range === "close" ? { chased: true } : {}),
      fight,
      log: [
        `The ${shipCalled(offer.ship)}${escorts.length ? ` with ${escorts.map((escort) => `the ${escort.name}`).join(" and ")}` : ""} against ${foes.map((foe) => foe.name).join(", ")}.`,
      ],
    };
    await chats.patchMetadata(chatId, { gameShipFight: made });
    if (fight.outcome) return { fight: shown(await settle(chatId, made)) };
    return { fight: shown(made) };
  }

  /** The end of a ship fight: the ship keeps the damage, prizes join the company, a lost fight costs what the foe
   *  takes (never a life), and the Game Master hears it once. A boarding writes the turn that starts the deck fight. */
  async function settle(chatId: string, held: GameShipFight): Promise<GameShipFight> {
    const outcome = held.fight.outcome!;
    const loaded = await load(chatId);
    if (!loaded || held.settled) return held;
    const world = await loadGameWorld(db, chatId, loaded.meta);
    const money = await gameHomeMoney(db, chatId);
    const dayFood =
      world && money
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, loaded.meta, world)) ?? money.everyday)
        : null;
    const name = (id: string) => held.fight.ships.find((ship) => ship.id === id)?.name ?? "the foe";
    const role = "role" in outcome ? outcome.role : undefined;
    const mine = shipsFromMetadata(loaded.meta).find((ship) => ship.id === held.shipId);
    const called = mine ? shipCalled(mine) : "the party's ship";
    const line = shipOutcomeLine(outcome, called, name, held.fight.line, money, dayFood);
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    await commitGameInventoryChange(db, chatId, (stacks, current) => {
      let ships = shipsFromMetadata(current).map((ship) =>
        // the ship that led and every escort keep their damage
        held.fight.ships.some((one) => one.side === "party" && one.id === ship.id)
          ? shipAfterFight(ship, held.fight)
          : ship,
      );
      let next = stacks;
      const journal: Array<{ item: string; action: "used"; quantity: number }> = [];
      if (outcome.kind === "won") {
        // A prize joins the company battered: keep it or sell it at a port (the plan's open question, settled so the
        // player chooses).
        const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
        for (const id of outcome.prizes) {
          const foe = held.fight.ships.find((ship) => ship.id === id)!;
          const hull = shipHullClass(foe.hullClass)!;
          ops.push({ op: "add", name: hull.label, count: 1, log: true });
          ships = [
            ...ships,
            {
              id: `prize-${held.anchor.slice(-6)}-${id}`,
              item: hull.label,
              name: "",
              hullClass: hull.id,
              hull: Math.max(1, Math.round(shipMaxHull({ hullClass: hull.id }) * 0.25)),
              ...(foe.down.length ? { down: [...foe.down] } : {}),
            },
          ];
        }
        const added = applyGameInventoryOps(next, ops, undefined, book ?? undefined, rollDieSecurely);
        if (added.results.every((result) => result.ok)) next = added.stacks;
      }
      if ((outcome.kind === "yielded" || outcome.kind === "crippled") && money) {
        const terms = shipLossTerms(role, held.fight.line);
        const purse = normalizeGameInventoryStacks(next)
          .filter((stack) =>
            money.family.some((coin) => gameInventoryNameKey(coin.name) === gameInventoryNameKey(stack.name)),
          )
          .reduce((sum, stack) => {
            const coin = money.family.find(
              (one) => gameInventoryNameKey(one.name) === gameInventoryNameKey(stack.name),
            )!;
            return sum + coin.value * stack.quantity;
          }, 0);
        const owed = Math.round(purse * terms.cargo) + (dayFood ? Math.round(terms.fineDays * dayFood) : 0);
        if (owed > 0 && outcome.kind === "yielded") {
          const paid = gameHomePay(next, money, Math.min(owed, purse));
          if (paid.ok) {
            next = gameHomeGatherCoins(paid.stacks, money);
            for (const each of paid.paid) journal.push({ item: each.name, action: "used", quantity: each.count });
          }
        }
      }
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameShips: ships,
          gameShipFight: { ...held, settled: true },
          // the ship's log (ships/character.ts): what the crew will talk about
          gameShipLog: shipLogWith(
            shipLogFromMetadata(current),
            held.shipId,
            Math.floor((current.gameTime as { day?: number } | undefined)?.day ?? 0),
            line.charAt(0).toUpperCase() + line.slice(1),
          ),
          // the company's name, from whichever side of the law it sails (ships/notoriety.ts)
          gameShipNotoriety: shipNotorietyAfterFight(
            shipNotorietyOn(
              shipNotorietyFromMetadata(current),
              Math.floor((current.gameTime as { day?: number } | undefined)?.day ?? 0),
            ),
            held.fight.line,
            outcome,
            held.fight.ships.filter((ship) => ship.side === "foe"),
          ).held,
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60), notable: true },
        },
      };
    });
    if (outcome.kind === "boarding" || outcome.kind === "crippled") {
      // The deck fight: an ordinary fight of the mode, started by an Engine-written turn the fight starts read.
      const foe = name(outcome.ship);
      const boarders = Math.max(1, outcome.boarders);
      const who = role ? `${role} ` : "";
      const onDeck =
        outcome.kind === "boarding" && outcome.by === "party"
          ? `The party goes across onto the deck of the ${foe}. ${boarders} of its ${who}crew stand to meet them.`
          : `The ${foe} comes alongside the ${called}, and ${boarders} ${who}boarders swarm over the rail onto its deck.`;
      // while this turn is the last reply, the crew living aboard fight beside the party (lodgings.ts shipCrewAboard)
      // each boarder by a name of its own: "2 raider boarders" came out as "boarders" and "boarders 2" (playtest
      // 2027-01-02)
      const one = `${role ? `${role[0]!.toUpperCase()}${role.slice(1)} ` : "Enemy "}boarder`;
      const list =
        boarders <= 8
          ? Array.from({ length: boarders }, (_, n) => (boarders === 1 ? one : `${one} ${n + 1}`)).join("; ")
          : `${boarders} ${who}boarders`;
      const deckTurn = `${onDeck}\n\n[foes: ${list}]\n[state: combat]`;
      await chats.patchMetadata(chatId, (current) => ({
        gameShipFight: { ...(gameShipFightFromMetadata(current) ?? held), settled: true, deckTurn },
      }));
      await chats.createMessage({ chatId, role: "assistant", characterId: null, content: deckTurn });
      return { ...held, settled: true, deckTurn };
    }
    return { ...held, settled: true };
  }

  return { view, act, offered };
}

/** The one line the Game Master hears about a ship fight's end. */
export function shipOutcomeLine(
  outcome: ShipFightOutcome,
  called: string,
  name: (id: string) => string,
  line: ShipLine,
  money: { family: ReadonlyArray<{ name: string; value: number }> } | null,
  dayFood: number | null,
): string {
  if (outcome.kind === "won")
    return `won a fight ${line === "space" ? "in space" : "at sea"}: ${outcome.prizes.map(name).join(", ")} struck and ${outcome.prizes.length > 1 ? "were" : "was"} taken as a prize, badly damaged (the ${called} keeps its own damage until repaired)`;
  if (outcome.kind === "foes-fled") return `drove off the ships that attacked the ${called}`;
  if (outcome.kind === "escaped") return `got the ${called} away from the ships that attacked it`;
  if (outcome.kind === "boarding")
    return outcome.by === "party"
      ? `brought the ${called} alongside the ${name(outcome.ship)} and boarded it`
      : `were boarded by the ${name(outcome.ship)}`;
  const terms = shipLossTerms("role" in outcome ? outcome.role : undefined, line);
  const what = terms.towed
    ? `they tow the ${called} to port, and the company owes a fine${money && dayFood ? ` of about ${worldHomeSaid(Math.round(terms.fineDays * dayFood), money.family as never)}` : ""}`
    : `they take ${Math.round(terms.cargo * 100)}% of the money aboard${terms.adrift ? ` and leave the ${called} adrift` : ""}`;
  if (outcome.kind === "yielded")
    return `struck the ${called}'s colours to the ${name(outcome.ship)}: ${what}, and nobody is killed`;
  return `the ${called} lies dead in the water and the ${name(outcome.ship)} boards it; if the party loses on deck, ${what}`;
}
