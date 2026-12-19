const proAgent = require("../agents/proAgent");
const conAgent = require("../agents/conAgent");
const judgeAgent = require("../agents/judgeAgent");

async function runDebate(
  topic,
  rounds = 5
) {
  const debateHistory = [];

  const debateRounds = [];

  for (let round = 1; round <= rounds; round++) {

    const proResponse =
      await proAgent(
        topic,
        debateHistory
      );

    debateHistory.push(
      `Round ${round} - Pro:\n${proResponse}`
    );

    const conResponse =
      await conAgent(
        topic,
        debateHistory
      );

    debateHistory.push(
      `Round ${round} - Con:\n${conResponse}`
    );

    debateRounds.push({
      round,
      pro: proResponse,
      con: conResponse,
    });
  }

  const judgment =
    await judgeAgent(
      topic,
      debateRounds
    );

  return {
    topic,
    rounds,
    debateRounds,
    judgment,
  };
}

module.exports = runDebate;