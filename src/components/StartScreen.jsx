function StartScreen({ onStart, highScore }) {
  return (
    <div className="start-screen">
      <h1>Reflex Arena</h1>
      <p>High Score: {highScore}</p>

      <button onClick={() => onStart("easy")}>Easy</button>
      <button onClick={() => onStart("medium")}>Medium</button>
      <button onClick={() => onStart("hard")}>Hard</button>
    </div>
  );
}

export default StartScreen;