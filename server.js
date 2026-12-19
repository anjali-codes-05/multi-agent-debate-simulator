require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const proAgent = require("./agents/proAgent");
const conAgent = require("./agents/conAgent");
const runDebate = require("./controllers/debateController");

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Server Running");
});

// Normal Chat Endpoint
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

// Pro Agent Endpoint
app.post("/pro", async (req, res) => {
  try {
    const { topic } = req.body;

    const response = await proAgent(topic);

    res.json({
      argument: response,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Agent failed",
    });
  }
});

// Con Agent Endpoint
app.post("/con", async (req, res) => {
  try {
    const { topic } = req.body;

    const response = await conAgent(topic);

    res.json({
      argument: response,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Agent failed",
    });
  }
});

// Dynamic Debate Endpoint
app.post("/debate", async (req, res) => {
  try {
    const {
      topic,
      rounds = 5,
    } = req.body;

    const debate = await runDebate(
      topic,
      Number(rounds)
    );

    res.json(debate);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Debate failed",
    });

  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});