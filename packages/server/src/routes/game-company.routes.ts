import { z } from "zod";
import type { FastifyInstance } from "fastify";
import { companyActionSchema, createGameCompany } from "../services/game/game-company.service.js";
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
}
