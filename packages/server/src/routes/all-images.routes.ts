// ──────────────────────────────────────────────
// Routes: Library › Assets › All images (QC panel 7 p10-12)
// One list of every picture; each row points at the existing routes that serve and delete it.
// ──────────────────────────────────────────────
import type { FastifyInstance } from "fastify";
import { listAllImages } from "../services/image/all-images.js";

export async function allImagesRoutes(app: FastifyInstance) {
  app.get("/", async () => listAllImages(app.db));
}
