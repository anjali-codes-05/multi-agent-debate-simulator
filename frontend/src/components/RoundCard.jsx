function RoundCard({ roundData }) {
  return (
    <div className="round-container">
      <h2>Round {roundData.round}</h2>

      <div className="round-grid">

        <div className="speaker-card pro">
          <h3>🟢 Pro</h3>
          <p>{roundData.pro}</p>
        </div>

        <div className="speaker-card con">
          <h3>🔴 Con</h3>
          <p>{roundData.con}</p>
        </div>

      </div>
    </div>
  );
}

export default RoundCard;