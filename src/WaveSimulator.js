import React, { useRef, useEffect } from "react";

const WaveSimulator = ({ amplitude, frequency }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);

      for (let x = 0; x < canvas.width; x++) {
        let y =
          canvas.height / 2 +
          amplitude * Math.sin(x * frequency * 0.02 + t);
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "blue";
      ctx.lineWidth = 2;
      ctx.stroke();
      t += 0.05;

      requestAnimationFrame(draw);
    };

    draw();
  }, [amplitude, frequency]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={300}
      className="wave-canvas"
    />
  );
};

export default WaveSimulator;