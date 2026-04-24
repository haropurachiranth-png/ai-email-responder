import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/generate", async (req, res) => {
  console.log("Request received");

  const { email, tone } = req.body;

  let reply = "";

  if (tone === "formal") {
    reply = `Dear Sir/Madam,\n\nThank you for your email. I will review the details and get back to you shortly.\n\nBest regards,\nYour Name`;
  } else if (tone === "casual") {
    reply = `Hey!\n\nGot your message. I’ll check it out and reply soon 😊\n\nCheers!`;
  } else if (tone === "friendly") {
    reply = `Hi there!\n\nThanks for reaching out. I’ll take a look and get back to you soon.\n\nHave a great day!`;
  } else {
    reply = `Hello,\n\nThank you for your email. I will look into this and respond as soon as possible.\n\nBest regards.`;
  }

  res.json({ reply });
});

app.listen(5000, () => console.log("Server running on port 5000"));