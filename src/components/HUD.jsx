function HUD({ score, combo, accuracy, time, difficulty, level }) {
  return (
    <div className="hud">
      <div className="hud-item">
        <span>🎯 Score</span>
        <strong>{score}</strong>
      </div>

      <div className="hud-item">
        <span>⏳ Time</span>
        <strong>{time}s</strong>
      </div>

      <div
        className="hud-item"
        style={{
          color: combo >= 5 ? "#00ffcc" : "white",
          textShadow: combo >= 5 ? "0 0 12px #00ffcc" : "none",
          transition: "0.3s"
        }}
      >
        <span>🔥 Combo</span>
        <strong>{combo}</strong>
      </div>

      <div className="hud-item">
        <span>🎖 Level</span>
        <strong>{level}</strong>
      </div>

      <div className="hud-item">
        <span>🎯 Accuracy</span>
        <strong>{accuracy}%</strong>
      </div>

      <div className="hud-item mode">
        {difficulty.toUpperCase()}
      </div>
    </div>
  );
}

export default HUD;