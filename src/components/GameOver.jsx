function GameOver({ score, accuracy, highScore, onRestart }) {
  return (
    <div className="gameover">
      <h1>Game Over</h1>
      <p>Score: {score}</p>
      <p>Accuracy: {accuracy}%</p>
      <p>High Score: {highScore}</p>
      <button onClick={onRestart}>Play Again</button>
    </div>
  );
}

export default GameOver;