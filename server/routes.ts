import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { premiumStateSchema, playerSchema, gamePartySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Route pour obtenir une question premium spécifique
  app.get("/api/premium/questions/:id", async (req, res) => {
    try {
      const question = await storage.getPremiumQuestion(req.params.id);
      if (!question) {
        return res.status(404).json({ error: "Question not found" });
      }
      res.json(question);
    } catch (error) {
      res.status(500).json({ error: "Failed to get question" });
    }
  });

  // Route pour obtenir toutes les questions premium
  app.get("/api/premium/questions", async (req, res) => {
    try {
      const questions = await storage.getAllPremiumQuestions();
      res.json(questions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get questions" });
    }
  });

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

  // Game party routes
  app.post("/api/party", async (req, res) => {
    try {
      const validatedData = z.object({
        players: z.array(playerSchema),
        targetChallenges: z.number().min(1).optional(),
      }).parse(req.body);
      
      const party = await storage.createGameParty(validatedData.players, validatedData.targetChallenges);
      res.json(party);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });

  app.get("/api/party/:id", async (req, res) => {
    try {
      const party = await storage.getGameParty(req.params.id);
      if (!party) {
        return res.status(404).json({ error: "Party not found" });
      }
      res.json(party);
    } catch (error) {
      res.status(500).json({ error: "Failed to get party" });
    }
  });

  app.patch("/api/party/:id", async (req, res) => {
    try {
      const updates = req.body;
      const party = await storage.updateGameParty(req.params.id, updates);
      res.json(party);
    } catch (error) {
      res.status(400).json({ error: "Failed to update party" });
    }
  });

  app.delete("/api/party/:id", async (req, res) => {
    try {
      await storage.deleteGameParty(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete party" });
    }
  });

  app.post("/api/party/:id/player/:playerId/drinks", async (req, res) => {
    try {
      const validatedData = z.object({
        drinksCount: z.number().min(0),
      }).parse(req.body);
      
      const party = await storage.updatePlayerDrinks(
        req.params.id,
        req.params.playerId,
        validatedData.drinksCount
      );
      res.json(party);
    } catch (error) {
      res.status(400).json({ error: "Failed to update drinks" });
    }
  });

  app.post("/api/party/:id/player/:playerId/challenge", async (req, res) => {
    try {
      const validatedData = z.object({
        challenge: z.string(),
      }).parse(req.body);
      
      const party = await storage.addChallengeToPlayer(
        req.params.id,
        req.params.playerId,
        validatedData.challenge
      );
      res.json(party);
    } catch (error) {
      res.status(400).json({ error: "Failed to add challenge" });
    }
  });

  app.post("/api/party/:id/challenge-count", async (req, res) => {
    try {
      const party = await storage.incrementChallengeCount(req.params.id);
      res.json(party);
    } catch (error) {
      res.status(400).json({ error: "Failed to increment challenge count" });
    }
  });

  app.post("/api/party/:id/bonus", async (req, res) => {
    try {
      const party = await storage.markBonusUsed(req.params.id);
      res.json(party);
    } catch (error) {
      res.status(400).json({ error: "Failed to mark bonus as used" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
