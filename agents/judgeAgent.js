const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function judgeAgent(topic, debateData) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content: `
You are a neutral debate judge.

Analyze both sides fairly.

Return ONLY raw JSON.

Do NOT use markdown.
Do NOT use code blocks.
Do NOT wrap the JSON in \`\`\`json.

Example:

{
  "winner": "Pro",
  "proScore": 8,
  "conScore": 7,
  "reason": "Pro provided stronger rebuttals."
}
`,
      },
      {
        role: "user",
        content: `
Topic:
${topic}

Debate:
${JSON.stringify(debateData, null, 2)}
`,
      },
    ],
  });

  const result =
    completion.choices[0].message.content;

  let cleaned = result
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    console.log(
      "Judge JSON Parse Error:",
      cleaned
    );

    return {
      winner: "Unknown",
      proScore: 0,
      conScore: 0,
      reason: cleaned,
    };
  }
}

module.exports = judgeAgent;