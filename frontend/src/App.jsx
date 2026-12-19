import { useState } from "react";
import axios from "axios";

import RoundCard from "./components/RoundCard";
import VerdictCard from "./components/VerdictCard";

import "./App.css";

function App() {
  const [topic, setTopic] = useState("");
  const [rounds, setRounds] = useState(5);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState("");

  const startDebate = async () => {
    if (!topic) return;

    setResult(null);

    try {
      setLoading(true);

      setStage("🟢 Pro Agent preparing argument...");

      await new Promise((resolve) =>
        setTimeout(resolve, 800)
      );

      setStage("🔴 Con Agent preparing rebuttal...");

      await new Promise((resolve) =>
        setTimeout(resolve, 800)
      );

      setStage("⚖ Judge evaluating...");

      const response = await axios.post(
        "http://localhost:5000/debate",
        {
          topic,
          rounds,
        }
      );

      setResult(response.data);

      setStage("✅ Debate Complete");
    } catch (error) {
      console.error(error);
      alert("Debate failed");
    }

    setLoading(false);
  };

  return (
    <div className="app">

      <h1>
        Multi-Agent AI Debate Simulator
      </h1>

      <div className="topic-box">

        <input
          value={topic}
          onChange={(e) =>
            setTopic(e.target.value)
          }
          placeholder="Enter debate topic..."
        />

        <input
          type="number"
          min="1"
          max="15"
          value={rounds}
          onChange={(e) =>
            setRounds(e.target.value)
          }
          style={{ width: "120px" }}
        />

        <button onClick={startDebate}>
          Start Debate
        </button>

      </div>

      {loading && (
        <div className="loading">
          {stage}
        </div>
      )}

      {result && (
        <>
          <h2 className="topic-title">
            {result.topic}
          </h2>

          <p
            style={{
              textAlign: "center",
              marginBottom: "25px",
            }}
          >
            Total Rounds: {result.rounds}
          </p>

          {result.debateRounds.map(
            (roundData) => (
              <RoundCard
                key={roundData.round}
                roundData={roundData}
              />
            )
          )}

          <VerdictCard
            judgment={result.judgment}
          />
        </>
      )}

    </div>
  );
}

export default App;