import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Chat route for physical coach queries
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Missing or invalid 'messages' array in request body." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Safe mock fallback for when key is empty so the user can still test the interface
        return res.json({
          message: {
            role: "model",
            content: "⚠️ **APEX AI COACH (MOCK MODE)**\n\nIt looks like the `GEMINI_API_KEY` is not configured in the settings.\n\nHere is a high-intensity customized workout plan for you:\n\n### APEX ATHLETIC LEVEL 1 PROGRAM\n* **Primary Conditioning (3 Rounds):**\n  * 15 Kettlebell Swings (High hip-snap intensity)\n  * 10 Dumbbell Thrusters\n  * 8 Hanging Leg Raises\n* **Hypertrophy Accent (Power-Chain focus):**\n  * Bulgerian Split Squat: 3 sets x 10 reps per leg\n  * High-Incline Bench Press: 4 sets x 8 reps\n* **Active Contrast Recovery:**\n  * 3 Minutes Cold Plunge (3°C) direct transition to 15 Min Infrared Sauna (70°C).\n\n*Configure your `GEMINI_API_KEY` to unlock live, customized artificial physical intelligence!*"
          }
        });
      }

      // Lazy initialization of GoogleGenAI
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Filter and format messages for the Gemini contents structure
      const geminiContents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: geminiContents,
        config: {
          systemInstruction: "You are the premium Head Coach AI at APEX ATHLETIC CLUB. You specialize in scientific physical training, sports biomechanics, advanced nutrition, bodybuilding, CrossFit, and cold-plunge recovery contrast protocols. Design custom workout plans, meal structures, and recovery schedules when requested. Speak with passion, expertise, extreme structure, and a highly motivational coaching tone. Always end with high-impact encouragement. Remind the user to follow APEX on Instagram at @ApexAthleticClub (with link) for daily physical hacks!",
          temperature: 0.7,
          tools: [{ googleSearch: {} }],
        },
      });

      const reply = response.text || "I was unable to formulate a plan. Please restate your parameters.";
      
      // Extract Google search grounding references
      let sources: { title: string; url: string }[] = [];
      try {
        const metadata = response.candidates?.[0]?.groundingMetadata;
        if (metadata && metadata.groundingChunks) {
          sources = metadata.groundingChunks
            .map((chunk: any) => {
              if (chunk.web) {
                return {
                  title: chunk.web.title || chunk.web.uri || "Search Source",
                  url: chunk.web.uri || "#"
                };
              }
              return null;
            })
            .filter((item: any) => item !== null && item.url !== "#");
        }
      } catch (err) {
        console.error("Error extracting search sources from Gemini response:", err);
      }

      return res.json({
        message: {
          role: "model",
          content: reply,
          sources: sources
        }
      });
    } catch (err: any) {
      console.error("AI dynamic coach error:", err);
      return res.status(500).json({ error: err.message || "Internal server error during chatbot query." });
    }
  });

  // Health check API point
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Serve Vite assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server boots on http://0.0.0.0:${PORT}`);
  });
}

startServer();
