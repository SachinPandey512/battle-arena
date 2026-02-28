import { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import HUD from "./components/HUD";
import StartScreen from "./components/StartScreen";
import GameOver from "./components/GameOver";

function App() {
  const [gameState, setGameState] = useState("start");
  const [difficulty, setDifficulty] = useState("medium");

  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [level, setLevel] = useState(1);

  const highScore = Number(localStorage.getItem("reflexHighScore")) || 0;

  /* TIMER */
  useEffect(() => {
    if (gameState !== "playing") return;

    if (timeLeft <= 0) {
      if (score > highScore) {
        localStorage.setItem("reflexHighScore", score);
      }
      setGameState("gameover");
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, gameState]);

  const startGame = (mode) => {
    setDifficulty(mode);
    setScore(0);
    setCombo(0);
    setHits(0);
    setMisses(0);
    setLevel(1);
    setTimeLeft(30);
    setGameState("playing");
  };

  /* HANDLE HIT */
  const handleHit = (type) => {
  if (type === "hit") {
  setHits((prevHits) => {
    const newHits = prevHits + 1;

    if (newHits % 8 === 0) {
      setLevel((lvl) => lvl + 1);
    }

    return newHits;
  });

  setCombo((prevCombo) => {
    const newCombo = prevCombo + 1;
    setScore((prevScore) => prevScore + 10 + newCombo * 2);
    return newCombo;
  });
}

    if (type === "fake") {
      setMisses((m) => m + 1);
      setCombo(0);
      setScore((s) => Math.max(0, s - 15));
    }

    if (type === "miss") {
      setMisses((m) => m + 1);
      setCombo(0);
    }
  };

  const accuracy =
    hits + misses === 0
      ? 0
      : Math.round((hits / (hits + misses)) * 100);

  if (gameState === "start")
    return <StartScreen onStart={startGame} highScore={highScore} />;

  if (gameState === "gameover")
    return (
      <GameOver
        score={score}
        accuracy={accuracy}
        highScore={localStorage.getItem("reflexHighScore")}
        onRestart={() => setGameState("start")}
      />
    );

  return (
    <div className="game-container">
      <HUD
        score={score}
        combo={combo}
        accuracy={accuracy}
        time={timeLeft}
        difficulty={difficulty}
      />
      <GameBoard
         onHit={handleHit}
  difficulty={difficulty}
  level={level}
      />
    </div>
  );
}

export default App;