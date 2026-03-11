import { useState } from "react";

export default function Bowler() {

  const [dotBalls, setDotBalls] = useState(0);
  const [wideBalls, setWideBalls] = useState(0);
  const [boundaries, setBoundaries] = useState(0);
  const [runs, setRuns] = useState(0);

  const handleDotBall = () => {
    const dot = dotBalls + 1;
    setDotBalls(dot);
  };

  const handleWideBall = () => {
    setWideBalls(wideBalls + 1);
    setRuns(runs + 1);
  };

  const handleBoundary = () => {
    setBoundaries(boundaries + 1);
    setRuns(runs + 4); 
  };

  return (
    <div>
      <h2>Bowler: Jemy Nesam</h2>

      <h3>Total Runs: {runs}</h3>

      <p>Dot Balls: {dotBalls}</p>
      <p>Wide Balls: {wideBalls}</p>
      <p>Boundaries: {boundaries}</p>

      <button onClick={handleDotBall}>Dot Ball</button>
      <button onClick={handleWideBall}>Wide Ball</button>
      <button onClick={handleBoundary}>Boundary</button>
    </div>
  );
}