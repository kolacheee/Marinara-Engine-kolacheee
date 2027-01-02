import { createGameFriends } from "../services/game/game-friends.service.js";
import { gameCalendarMonth } from "../services/game/game-calendar.service.js";
import { GAME_PERFORM_PLACES, GAME_ROMANCE_STAGES } from "@marinara-engine/shared";
import { z } from "zod";
import type { FastifyInstance } from "fastify";
import { companyActionSchema, createGameCompany } from "../services/game/game-company.service.js";
import { createGameMusic } from "../services/game/game-music.service.js";
import { createGameTavern } from "../services/game/game-tavern.service.js";
import { createGameWorldRules } from "../services/game/game-world-rules.service.js";
import { createCompanyTalk } from "../services/game/company-talk.service.js";
import { GameRouteRefusal } from "../services/game/game-request-results.js";
import { createGameShips, shipActionSchema } from "../services/game/game-ships.service.js";
import { createGameShipFight, shipFightActionSchema } from "../services/game/game-ship-fight.service.js";
import { berthActionSchema, createGameBerths } from "../services/game/game-berths.service.js";
import { createGameVoyage, voyageActionSchema } from "../services/game/game-voyage.service.js";
export async function gameCompanyRoutes(app: FastifyInstance) {
  const service = createGameCompany(app.db);
  app.get("/company", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await service.view(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company", async (req, reply) => {
    const body = z
      .object({ chatId: z.string().min(1), change: companyActionSchema })
      .strict()
      .parse(req.body);
    const result = await service.act(body.chatId, body.change);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // The company's ships (ships.ts): what each is, naming one, selling one at a port. No model call.
  const ships = createGameShips(app.db);
  app.get("/ships", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await ships.view(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/ships", async (req, reply) => {
    const body = z
      .object({ chatId: z.string().min(1), change: shipActionSchema })
      .strict()
      .parse(req.body);
    const result = await ships.act(body.chatId, body.change);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // A fight between ships (game-ship-fight.service.ts), the same in every combat mode. No model call.
  const shipFight = createGameShipFight(app.db);
  app.get("/ships/fight", async (req, reply) => {
    const { chatId, messageId } = z
      .object({ chatId: z.string().min(1), messageId: z.string().min(1).max(120).optional() })
      .parse(req.query);
    const result = await shipFight.view(chatId, messageId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/ships/fight", async (req, reply) => {
    const body = z
      .object({ chatId: z.string().min(1), change: shipFightActionSchema })
      .strict()
      .parse(req.body);
    const result = await shipFight.act(body.chatId, body.change);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // Who sleeps where, aboard the company's ship and in its buildings (game-berths.service.ts). No model call.
  const berths = createGameBerths(app.db);
  app.get("/berths", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await berths.view(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/berths", async (req, reply) => {
    const body = z
      .object({ chatId: z.string().min(1), change: berthActionSchema })
      .strict()
      .parse(req.body);
    const result = await berths.act(body.chatId, body.change);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // What a crossing in the company's own ship meets on the way (game-voyage.service.ts). No model call.
  const voyages = createGameVoyage(app.db);
  app.get("/voyage", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await voyages.view(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/voyage", async (req, reply) => {
    const body = z
      .object({ chatId: z.string().min(1), change: voyageActionSchema })
      .strict()
      .parse(req.body);
    const result = await voyages.act(body.chatId, body.change);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  const worldRules = createGameWorldRules(app.db);
  app.get("/world-rules", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await worldRules.view(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/world-rules/feed", async (req, reply) => {
    const { chatId, ...body } = z
      .object({ chatId: z.string().min(1), way: z.string().min(1).max(64), who: z.string().min(1).max(200).optional() })
      .strict()
      .parse(req.body);
    const result = await worldRules.feed(chatId, body);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  const talk = createCompanyTalk(app.db);
  app.get("/company/bonds", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await talk.bonds(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.get("/company/quests", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await talk.quests(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company/quests/drop", async (req, reply) => {
    const { chatId, name } = z
      .object({ chatId: z.string().min(1), name: z.string().min(1).max(200) })
      .strict()
      .parse(req.body);
    const result = await talk.dropQuest(chatId, name);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.get("/company/calendar", async (req, reply) => {
    const { chatId, month } = z
      .object({ chatId: z.string().min(1), month: z.coerce.number().int().min(-24).max(24).default(0) })
      .parse(req.query);
    const result = await gameCalendarMonth(app.db, chatId, month);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  const friends = createGameFriends(app.db);
  app.get("/company/friends", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await friends.list(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company/friends/gift", async (req, reply) => {
    const { chatId, ...body } = z
      .object({
        chatId: z.string().min(1),
        to: z.string().min(1).max(200),
        stackId: z.string().min(1).max(80),
        said: z.string().trim().min(1).max(400),
      })
      .strict()
      .parse(req.body);
    const result = await friends.gift(chatId, body);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company/friends/romance", async (req, reply) => {
    const { chatId, ...body } = z
      .union([
        z
          .object({
            chatId: z.string().min(1),
            with: z.string().min(1).max(200),
            step: z.enum([...GAME_ROMANCE_STAGES, "end", "only"]),
            said: z.string().trim().min(1).max(400),
          })
          .strict(),
        z.object({ chatId: z.string().min(1), pairing: z.boolean() }).strict(),
      ])
      .parse(req.body);
    const result = await friends.romance(chatId, body);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // Dice and cards at the inn.
  const tavern = createGameTavern(app.db);
  app.get("/company/tavern", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await tavern.state(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company/tavern", async (req, reply) => {
    const { chatId, move } = z
      .object({
        chatId: z.string().min(1),
        move: z.discriminatedUnion("kind", [
          z
            .object({
              kind: z.literal("start"),
              game: z.enum(["dice", "cards"]),
              stake: z.number().int().min(0),
              with: z.string().min(1).max(200).optional(),
            })
            .strict(),
          z
            .object({
              kind: z.literal("dice"),
              keep: z.array(z.number().int().min(0).max(5)).min(1).max(6),
              then: z.enum(["throw", "stop"]),
            })
            .strict(),
          z.object({ kind: z.literal("cards"), then: z.enum(["card", "stop"]) }).strict(),
          z.object({ kind: z.literal("leave") }).strict(),
        ]),
      })
      .strict()
      .parse(req.body);
    const result = await tavern.act(chatId, move);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  const music = createGameMusic(app.db);
  app.get("/company/music", async (req, reply) => {
    const { chatId } = z.object({ chatId: z.string().min(1) }).parse(req.query);
    const result = await music.state(chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company/music", async (req, reply) => {
    const { chatId, move } = z
      .object({
        chatId: z.string().min(1),
        move: z.discriminatedUnion("kind", [
          z
            .object({
              kind: z.literal("perform"),
              place: z.enum(GAME_PERFORM_PLACES),
              names: z.array(z.string().min(1).max(200)).min(1).max(12),
              song: z.string().trim().min(1).max(120).optional(),
            })
            .strict(),
          z.object({ kind: z.literal("request"), song: z.string().trim().min(1).max(120) }).strict(),
        ]),
      })
      .strict()
      .parse(req.body);
    const result = await music.act(chatId, move);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/company/talk", async (req, reply) => {
    const { chatId, ...body } = z
      .object({
        chatId: z.string().min(1),
        said: z.string().trim().min(1).max(400),
        placeId: z.string().max(64).nullish(),
        where: z.enum(["camp", "inn", "home"]),
      })
      .strict()
      .parse(req.body);
    const result = await talk.talk(chatId, body);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
}
