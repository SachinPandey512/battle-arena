import { useState, useEffect } from "react";

function GameBoard({ onHit, difficulty, level }) {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    let baseSpeed = 700;
    let fakeChance = 0.25;

    if (difficulty === "easy") {
      baseSpeed = 950;
      fakeChance = 0.15;
    }

    if (difficulty === "medium") {
      baseSpeed = 700;
      fakeChance = 0.25;
    }

    if (difficulty === "hard") {
      baseSpeed = 500;
      fakeChance = 0.35;
    }

    const spawnSpeed = Math.max(baseSpeed - level * 40, 250);

    const interval = setInterval(() => {
      const newTarget = {
        id: Math.random(),
        x: Math.random() * 85,
        y: Math.random() * 75,
        fake: Math.random() < fakeChance,
      };

      setTarget(newTarget);

      setTimeout(() => {
        setTarget((current) => {
          if (current?.id === newTarget.id) {
            if (!newTarget.fake) {
              onHit("miss");
            }
            return null;
          }
          return current;
        });
      }, spawnSpeed - 80);

    }, spawnSpeed);

    return () => clearInterval(interval);
  }, [difficulty, level]); // ❗ NO onHit here

  const size = Math.max(65 - level * 3, 28);

  return (
    <div className="board">
      {target && (
        <div
          key={target.id}
          className={`target ${target.fake ? "fake" : ""}`}
          style={{
            left: `${target.x}%`,
            top: `${target.y}%`,
            width: `${size}px`,
            height: `${size}px`,
          }}
          onClick={() => {
            if (target.fake) {
              onHit("fake");
            } else {
              onHit("hit");
            }
            setTarget(null);
          }}
        />
      )}
    </div>
  );
}

export default GameBoard;