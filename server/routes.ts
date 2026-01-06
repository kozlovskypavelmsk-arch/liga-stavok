import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertMessageSchema } from "@shared/schema";
import { z } from "zod";
import { sendAccessConfirmation } from "./bot";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth - Get or create user by Telegram ID
  app.post("/api/auth/telegram", async (req, res) => {
    try {
      const { telegramId, firstName, lastName, username } = req.body;
      
      if (!telegramId) {
        return res.status(400).json({ error: "telegramId is required" });
      }

      // Check if user exists
      let user = await storage.getUserByTelegramId(telegramId);
      
      // Create user if doesn't exist
      if (!user) {
        user = await storage.createUser({
          telegramId,
          firstName: firstName || null,
          lastName: lastName || null,
          username: username || null,
          status: "BLACK", // Default status for new users
        });
      }

      return res.json(user);
    } catch (error) {
      console.error("Auth error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get current user
  app.get("/api/user/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      return res.json(user);
    } catch (error) {
      console.error("Get user error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Messages - Get all messages for a user
  app.get("/api/messages/:userId", async (req, res) => {
    try {
      const messages = await storage.getMessagesByUserId(req.params.userId);
      return res.json(messages);
    } catch (error) {
      console.error("Get messages error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Messages - Create a new message
  app.post("/api/messages", async (req, res) => {
    try {
      const validatedData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedData);
      return res.json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid message data", details: error.errors });
      }
      console.error("Create message error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  // Verify user with code
  app.post("/api/verify", async (req, res) => {
    try {
      const { userId, code, telegramId, firstName } = req.body;
      
      if (!userId || !code) {
        return res.status(400).json({ error: "userId and code are required" });
      }

      const user = await storage.verifyUser(userId, code);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // Send confirmation to Telegram bot
      if (telegramId) {
        await sendAccessConfirmation(telegramId, firstName || "Участник");
      }

      return res.json(user);
    } catch (error) {
      console.error("Verify error:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
