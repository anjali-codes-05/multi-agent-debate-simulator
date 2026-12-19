import ScoreBar from "./ScoreBar";

function VerdictCard({ judgment }) {
  return (
    <div className="verdict-card">

      <h2>⚖ Judge Verdict</h2>

      <h3>
        Winner: {judgment.winner}
      </h3>

      <ScoreBar
        label="Pro"
        score={judgment.proScore}
        color="#22c55e"
      />

      <ScoreBar
        label="Con"
        score={judgment.conScore}
        color="#ef4444"
      />

      <p className="reason">
        {judgment.reason}
      </p>

    </div>
  );
}

export default VerdictCard;