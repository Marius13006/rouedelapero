import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { premiumStateSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/premium", async (req, res) => {
    try {
      const premiumState = await storage.getPremiumState();
      res.json(premiumState);
    } catch (error) {
      res.status(500).json({ error: "Failed to get premium state" });
    }
  });

  app.post("/api/premium", async (req, res) => {
    try {
      const validatedData = premiumStateSchema.parse(req.body);
      const premiumState = await storage.setPremiumState(validatedData.isPremium);
      res.json(premiumState);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
