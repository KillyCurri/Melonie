import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Lazy Gemini client helper
let genAiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!genAiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please ensure it is set in Settings > Secrets.");
    }
    genAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAiClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// AI: Generate Love Letter or Open When Note
app.post("/api/ai/love-letter", async (req, res) => {
  try {
    const {
      letterType = "letter",
      tone = "romantic",
      senderName = "Partner 1",
      receiverName = "Partner 2",
      topicOrReason = "Just because I miss you",
      specialMemories = "",
      distanceInfo = "Miles apart but close in heart",
    } = req.body;

    const ai = getGeminiClient();

    const prompt = `You are an empathetic, articulate romantic writer helping a couple in a long-distance relationship express their deepest feelings.
Generate a heartfelt message based on these parameters:
- Type: ${letterType} (options: "open-when", "letter", "poem", "reassurance", "anniversary")
- Tone: ${tone} (e.g. passionate romantic, playful & sweet, deep & vulnerable, comforting, poetic)
- From: ${senderName}
- To: ${receiverName}
- Context/Topic/Trigger: ${topicOrReason}
- Special Memories/Inside details: ${specialMemories || "None specified, focus on universal romantic warmth"}
- Distance info: ${distanceInfo}

Respond strictly in JSON format with this structure:
{
  "title": "A warm, evocative title or envelope label (e.g. 'Open When the Distance Feels Too Heavy' or 'To My Favorite Person Across the Ocean')",
  "salutation": "Dear Maya / My Darling / etc.",
  "paragraphs": ["Paragraph 1...", "Paragraph 2...", "Paragraph 3..."],
  "signOff": "Forever yours across the miles, / Love always,",
  "romanticQuote": "A short, beautiful 1-line quote or sentence that resonates with long-distance lovers",
  "virtualSurpriseIdea": "A cute, creative 1-sentence mini surprise gesture (e.g. 'Order their favorite dessert via delivery today', 'Send a 10-second voice note singing their name', 'Leave a hidden note in their luggage')"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error generating love letter:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to craft love letter with Gemini API",
    });
  }
});

// AI: Generate Long-Distance Virtual Date Night
app.post("/api/ai/virtual-date", async (req, res) => {
  try {
    const {
      vibe = "cozy & romantic",
      duration = "2 hours",
      interests = "Cooking, movies, deep talks",
      timeZoneDifference = "3 hours difference",
    } = req.body;

    const ai = getGeminiClient();

    const prompt = `Design an unforgettable, immersive virtual date night plan specifically tailored for a long-distance couple.
Parameters:
- Vibe/Theme: ${vibe}
- Available Duration: ${duration}
- Shared Interests/Preferences: ${interests}
- Timezone context: ${timeZoneDifference}

Return strictly JSON matching:
{
  "title": "Creative Date Name (e.g. 'Midnight Paris Bistro: Two Cities, One Recipe')",
  "tagline": "A charming one-liner description",
  "vibeEmoji": "🍷",
  "prepChecklist": [
    "Item/Action 1 for both partners to prepare ahead",
    "Item/Action 2",
    "Item/Action 3"
  ],
  "timeline": [
    { "phase": "Phase 1: Welcome & Toast (15 mins)", "activity": "Pour matching drinks and play the curated song..." },
    { "phase": "Phase 2: Main Activity (45 mins)", "activity": "Step-by-step instructions..." },
    { "phase": "Phase 3: Deep Talks or Play (30 mins)", "activity": "Fun interactive segment..." },
    { "phase": "Phase 4: Goodnight Ritual (15 mins)", "activity": "Sweet closing moment..." }
  ],
  "conversationSpark": "A unique question to ask each other during this date",
  "musicMood": "Suggested background genre or music playlist theme"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error generating virtual date:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate virtual date plan",
    });
  }
});

// AI: Generate Daily Couple Connection Sparks / Questions
app.post("/api/ai/sparks-prompts", async (req, res) => {
  try {
    const { category = "deep", count = 5 } = req.body;
    const ai = getGeminiClient();

    const prompt = `Generate ${count} engaging, authentic, and deep conversation prompts/questions specifically for long-distance couples to stay emotionally connected.
Category: ${category} (options: "deep", "spicy_and_flirty", "future_dreams", "nostalgia_and_memories", "funny_hypotheticals").

Return strictly JSON in this format:
{
  "category": "${category}",
  "questions": [
    {
      "id": "q1",
      "question": "The question text...",
      "followUp": "A gentle follow-up prompt to go even deeper",
      "tag": "E.g. Intimacy, Future, Childhood, Dreams"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error generating sparks:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate connection sparks",
    });
  }
});

// AI: Quick Sweet Reassurance & Good Morning / Good Night Generator
app.post("/api/ai/sweet-checkin", async (req, res) => {
  try {
    const { mood = "missing_you", sender = "Partner", receiver = "Darling", timeOfDay = "evening" } = req.body;
    const ai = getGeminiClient();

    const prompt = `Generate 3 short, sweet, genuine, non-cliché text message ideas from ${sender} to ${receiver} in a long-distance relationship.
Context:
- Current mood/situation: ${mood} (e.g. feeling lonely, missing your touch, celebrating a small win, late night thoughts, morning greeting)
- Time of day: ${timeOfDay}

Return strictly JSON:
{
  "messages": [
    {
      "id": "1",
      "vibe": "Short & Tender",
      "text": "Message content with natural emojis"
    },
    {
      "id": "2",
      "vibe": "Playful & Cheerful",
      "text": "Message content"
    },
    {
      "id": "3",
      "vibe": "Deep & Comforting",
      "text": "Message content"
    }
  ],
  "virtualTouchNote": "A sweet 1-line gesture to send alongside (e.g. 'Press and hold your screen to feel my pulse right now')"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error generating sweet checkin:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate sweet checkin",
    });
  }
});

// AI: Reunion Trip & Bucket List Generator
app.post("/api/ai/reunion-planner", async (req, res) => {
  try {
    const { cityOrLocation = "New York or London", daysCount = 4, style = "romantic & relaxing" } = req.body;
    const ai = getGeminiClient();

    const prompt = `Create an exciting, romantic reunion bucket list and weekend itinerary for a long-distance couple finally reuniting!
Destination/City: ${cityOrLocation}
Duration: ${daysCount} days
Style: ${style}

Return strictly JSON:
{
  "destination": "${cityOrLocation}",
  "headline": "A magical weekend reunion plan",
  "firstHourRitual": "The very first thing to do right after greeting at airport/station",
  "bucketList": [
    { "title": "Activity name", "description": "Short romantic details", "emoji": "🌆" }
  ],
  "packingEssentials": [
    "Shared item or comfort reminder",
    "Special surprise gift for partner"
  ],
  "dayByDay": [
    { "day": "Day 1: Arrival & Cozy Reconnection", "highlights": "Highlights..." },
    { "day": "Day 2: Adventure & Date Night", "highlights": "Highlights..." }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error("Error generating reunion plan:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to generate reunion plan",
    });
  }
});

// Vite middleware & Static files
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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HeartSync Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
