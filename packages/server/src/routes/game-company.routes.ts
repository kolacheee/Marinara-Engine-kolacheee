import { createGameFriends } from "../services/game/game-friends.service.js";
import { gameCalendarMonth } from "../services/game/game-calendar.service.js";
import { GAME_ROMANCE_STAGES } from "@marinara-engine/shared";
import { z } from "zod";
import type { FastifyInstance } from "fastify";
import { companyActionSchema, createGameCompany } from "../services/game/game-company.service.js";
import { createCompanyTalk } from "../services/game/company-talk.service.js";
import { GameRouteRefusal } from "../services/game/game-request-results.js";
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
