import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get messages for a session
  app.get("/api/messages/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getMessages(sessionId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Create a new message and get AI response
  app.post("/api/messages", async (req, res) => {
    try {
      const messageData = insertMessageSchema.parse(req.body);
      
      // Save user message
      const userMessage = await storage.createMessage(messageData);
      
      // Generate AI response
      const messages = await storage.getMessages(messageData.sessionId);
      const chatHistory = messages.map(msg => ({
        role: msg.role as "user" | "assistant",
        content: msg.content
      }));

      let aiResponse: string;

      try {
        // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
        const completion = await openai.chat.completions.create({
          model: "gpt-5",
          messages: chatHistory,
          max_tokens: 1000,
          temperature: 0.7,
        });

        aiResponse = completion.choices[0].message.content || "I'm sorry, I couldn't generate a response.";
      } catch (error: any) {
        // Fallback responses when OpenAI API fails (e.g., quota exceeded)
        console.log("OpenAI API failed, using fallback response:", error?.message);
        
        const fallbackResponses = [
          "Thanks for your message! I'm a demo AI assistant. The real AI service is temporarily unavailable, but I can still help test the chat interface.",
          "Hello! I received your message. Currently running in demo mode - add OpenAI credits to enable full AI responses.",
          "I understand you're testing the chat interface. Everything looks great! To get real AI responses, please add credits to your OpenAI account.",
          "Your message came through perfectly! The chat interface is working smoothly. Real AI responses will be available once OpenAI credits are added.",
          "Great to see the chat working! I'm currently in fallback mode due to API limitations, but the interface is functioning beautifully."
        ];
        
        aiResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      }
      
      // Save AI response
      const aiMessage = await storage.createMessage({
        content: aiResponse,
        role: "assistant",
        sessionId: messageData.sessionId
      });
      
      res.json({ userMessage, aiMessage });
    } catch (error) {
      console.error("Error processing message:", error);
      res.status(500).json({ message: "Failed to process message" });
    }
  });

  // Clear messages for a session
  app.delete("/api/messages/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      await storage.clearMessages(sessionId);
      res.json({ message: "Messages cleared successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to clear messages" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
