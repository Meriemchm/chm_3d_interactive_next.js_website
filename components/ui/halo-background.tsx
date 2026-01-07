"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HaloBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationFrameId: number;

    const circles = [
      { x: 500, y: 250, r: 80, color: "rgba(0, 128, 255, 0.6)" },
      { x: 800, y: 500, r: 150, color: "rgba(0, 128, 255, 0.4)" },
      { x: 1200, y: 200, r: 100, color: "rgba(0, 128, 255, 0.5)" },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.filter = "blur(100px)"; // <-- blur ajouté ici

      circles.forEach((c) => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 100;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    circles.forEach((c, i) => {
      gsap.to(c, {
        x: "+=200",
        y: "+=200",
        duration: 5 + i * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(c, {
        r: "+=50",
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full blur-2xl"
    />
  );
}
