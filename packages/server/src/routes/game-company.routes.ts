import { gameCalendarMonth } from "../services/game/game-calendar.service.js";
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
