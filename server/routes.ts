import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/poems", async (_req, res) => {
    const poems = await storage.getPoems();
    res.json(poems);
  });

  app.get("/api/poems/:id", async (req, res) => {
    const poem = await storage.getPoem(req.params.id);
    if (!poem) {
      return res.status(404).json({ message: "Poem not found" });
    }
    res.json(poem);
  });

  app.get("/api/writings", async (_req, res) => {
    const writings = await storage.getWritings();
    res.json(writings);
  });

  app.get("/api/writings/:id", async (req, res) => {
    const writing = await storage.getWriting(req.params.id);
    if (!writing) {
      return res.status(404).json({ message: "Writing not found" });
    }
    res.json(writing);
  });

  return httpServer;
}
