function ScoreBar({
  label,
  score,
  color,
}) {
  return (
    <div className="score-container">

      <div className="score-label">
        {label}: {score}/10
      </div>

      <div className="score-track">
        <div
          className="score-fill"
          style={{
            width: `${score * 10}%`,
            background: color,
          }}
        />
      </div>

    </div>
  );
}

export default ScoreBar;