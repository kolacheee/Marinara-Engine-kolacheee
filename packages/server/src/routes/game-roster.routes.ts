// Game: the companion roster (hookup plan, phase 9).
import type { FastifyInstance } from "fastify";
import { gameRosterMoveSchema, moveGameRoster } from "../services/game/game-roster.service.js";

export async function gameRosterRoutes(app: FastifyInstance) {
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
