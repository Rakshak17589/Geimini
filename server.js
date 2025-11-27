const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"; // <<< Replace with your actual API key

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

app.post("/api/chat", async (req, res) => {
  const userMessage = req.body.message;
  if (!userMessage) {
    return res.status(400).json({ error: "Missing message." });
  }
  try {
    const result = await model.generateContent(userMessage);
    const response = result.response.text();
    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Gemini chatbot server running on http://localhost:${PORT}`);
});