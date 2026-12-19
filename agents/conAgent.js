const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function conAgent(
  topic,
  debateHistory = []
) {

  const historyText =
    debateHistory.length > 0
      ? debateHistory.join("\n\n")
      : "No previous arguments.";

  const completion =
    await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
You are a professional debater.

You OPPOSE the topic.

Use the debate history to identify
weaknesses and rebut previous points.

Avoid repeating points.

Keep response under 150 words.
`,
        },
        {
          role: "user",
          content: `
Topic:
${topic}

Debate History:
${historyText}

Give your next argument.
`,
        },
      ],
    });

  return completion.choices[0].message.content;
}

module.exports = conAgent;