import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
const port = process.env.PORT || 3000;

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.get("/api/review", async (req, res) => {
  try {
    const game = req.query.game || "Unknown Game";
    const prompt = `Write a concise, engaging, professional review for the video game "${game}". Include overview, gameplay, pros and cons, and a 1–10 score. Format with <h2>, <h3>, <ul>, and <p> tags.`;
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [{ role: "user", content: prompt }]
    });
    const review = response.choices[0].message.content;
    res.json({ game, review });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI backend failed", detail: String(err) });
  }
});

app.get("/", (req, res) => res.send("Kit Kat Gamer AI Backend is live ✅"));

app.listen(port, () => console.log(`✅ Running on port ${port}`));
