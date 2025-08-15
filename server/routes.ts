import { insertContactSchema, insertUserSchema, loginSchema } from "@shared/schema";
import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // User registration
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ 
          message: "User with this email already exists" 
        });
      }

      const user = await storage.createUser(userData);
      
      // In production, you would hash the password and set up proper sessions
      res.status(201).json({ 
        message: "User registered successfully",
        user: { 
          id: user.id, 
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          targetScore: user.targetScore
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // User login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const loginData = loginSchema.parse(req.body);
      
      const user = await storage.getUserByEmail(loginData.email);
      if (!user || user.password !== loginData.password) {
        return res.status(401).json({ 
          message: "Invalid email or password" 
        });
      }

      // In production, you would verify hashed password and set up proper sessions
      res.json({ 
        message: "Login successful",
        user: { 
          id: user.id, 
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          targetScore: user.targetScore
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      
      const contact = await storage.createContact(contactData);
      
      res.status(201).json({ 
        message: "Message sent successfully! We'll get back to you soon.",
        contact: { id: contact.id }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Development route to view all database data
  app.get("/api/debug/data", async (req, res) => {
    try {
      await storage.getAllData();
      res.json({ 
        message: "Database data logged to console. Check your terminal for details.",
        note: "This is in-memory storage, data will be lost when server restarts."
      });
    } catch (error) {
      res.status(500).json({ message: "Error viewing database data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
