import { gameCompanyRoutes } from "./game-company.routes.js";
import { z } from "zod";
import { createGameHiring } from "../services/game/game-hiring.service.js";
import { GameRouteRefusal } from "../services/game/game-request-results.js";
// Game: the companion roster (hookup plan, phase 9).
import type { FastifyInstance } from "fastify";
import { gameRosterMoveSchema, moveGameRoster } from "../services/game/game-roster.service.js";

export async function gameRosterRoutes(app: FastifyInstance) {
  await app.register(gameCompanyRoutes);
  const hiring = createGameHiring(app.db);
  const chatQuery = z.object({ chatId: z.string().min(1) });
  app.get("/hiring-board", async (req, reply) => {
    const result = await hiring.board(chatQuery.parse(req.query).chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  app.post("/hire", async (req, reply) => {
    const input = chatQuery.extend({ offerId: z.string().min(1) }).parse(req.body);
    const result = await hiring.hire(input.chatId, input.offerId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // The group the player serves sends its unit somebody (shared world/service.ts).
  app.post("/muster", async (req, reply) => {
    const result = await hiring.muster(chatQuery.parse(req.body).chatId);
    return result instanceof GameRouteRefusal ? reply.status(result.status).send(result.body) : result;
  });
  // A companion goes to the reserve, joins from it, or the two change places. No model call.
  app.post("/move", async (req, reply) => {
    const moved = await moveGameRoster(app.db, gameRosterMoveSchema.parse(req.body));
    if (!moved.ok)
      return reply
        .status(moved.why === "no-game" ? 404 : 409)
        .send({ error: `The party could not be changed (${moved.why}).`, why: moved.why });
    return { sessionChat: moved.sessionChat };
  });
}
