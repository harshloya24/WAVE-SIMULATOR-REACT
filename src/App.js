import React, { useState } from "react";
import WaveSimulator from "./WaveSimulator";
import "./App.css";

function App() {
  const [amplitude, setAmplitude] = useState(50);
  const [frequency, setFrequency] = useState(2);

  return (
    <div className="app">
      <header className="navbar">
        <h1>Interactive Waves Learning Module</h1>
      </header>

      <section className="controls">
        <h2>Wave Simulator</h2>
        <label>
          Amplitude: {amplitude}
          <input
            type="range"
            min="10"
            max="100"
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
          />
        </label>
        <label>
          Frequency: {frequency}
          <input
            type="range"
            min="1"
            max="10"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
          />
        </label>
      </section>

      <WaveSimulator amplitude={amplitude} frequency={frequency} />

      <section className="content">
        <h2>About Waves</h2>
        <p>
          A wave is a disturbance that transfers energy from one place to another
          without the transfer of matter. Waves can be classified mainly as
          <b> transverse waves</b> (particles move perpendicular to wave
          direction) and <b>longitudinal waves</b> (particles move parallel).
        </p>
      </section>

      <section className="quiz">
        <h2>Quick Quiz</h2>
        <p>
          Q: In a transverse wave, the particles move ______ to the direction of
          wave propagation.
        </p>
        <ul>
          <li>Parallel</li>
          <li>Perpendicular ✅</li>
          <li>Random</li>
        </ul>
      </section>
    </div>
  );
}

export default App;