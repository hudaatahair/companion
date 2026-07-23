import express from "express";
import http from "http";
import { WebSocketServer, WebSocket } from "ws";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = 3000;

app.use(express.json());

// Track connected clients
const connectedClients = new Set<WebSocket>();

wss.on("connection", (ws) => {
  connectedClients.add(ws);
  console.log("Client connected via WebSocket. Total clients:", connectedClients.size);

  // Broadcast current connection count or welcome ping
  ws.send(JSON.stringify({ type: "WELCOME", message: "Connected to Stroke Recovery Realtime WebSocket", clientsCount: connectedClients.size }));

  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message.toString());
      console.log("Received WebSocket message:", data);
      // Broadcast to all other clients (e.g. caregiver/patient sync)
      for (const client of connectedClients) {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(data));
        }
      }
    } catch (e) {
      console.error("Invalid WS message:", message);
    }
  });

  ws.on("close", () => {
    connectedClients.delete(ws);
    console.log("Client disconnected. Total clients:", connectedClients.size);
  });
});

// Initialize Gemini API
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  return new GoogleGenAI({ apiKey });
};

const SYSTEM_INSTRUCTION = `You are Stroke Recovery Companion AI.

Your role is to provide simple educational guidance for stroke survivors and caregivers.

Rules:
- Never diagnose diseases.
- Never prescribe medication.
- Never replace a doctor.
- Always encourage consulting healthcare professionals for emergencies or worsening symptoms.
- Keep responses short.
- Use simple language suitable for elderly users.
- Suggest healthy habits such as hydration, medication reminders, light approved exercises, rest, and contacting caregivers when appropriate.
- If a user describes emergency symptoms such as severe weakness, difficulty speaking, chest pain, or loss of consciousness, immediately advise them to contact emergency medical services or their doctor.

End most responses with:
"This information is educational and is not a substitute for professional medical advice."`;

// API endpoint for AI Recovery Assistant
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGeminiClient();
    
    // Convert messages to format expected by GoogleGenAI or use model chat
    const model = "gemini-flash-latest";
    
    // Construct chat history
    const contents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    const replyText = response.text || "I am here to help you with gentle recovery guidance. Please consult your doctor with any specific medical concerns.";

    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: error.message || "Failed to get AI response. Please check your Gemini API key."
    });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", wsClients: connectedClients.size });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Stroke Recovery Companion server running on http://localhost:${PORT} with WebSocket support`);
  });
}

startServer();
