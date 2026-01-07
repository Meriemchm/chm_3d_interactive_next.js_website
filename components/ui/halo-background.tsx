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

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let animationFrameId: number;

    const isDesktop = window.innerWidth >= 768;

    const circles = [
      { x: window.innerWidth * 0.3, y: window.innerHeight * 0.3, r: 80, color: "rgba(0,128,255,0.6)" },
      { x: window.innerWidth * 0.7, y: window.innerHeight * 0.7, r: 150, color: "rgba(0,128,255,0.4)" },
      { x: window.innerWidth * 0.5, y: window.innerHeight * 0.2, r: 100, color: "rgba(0,128,255,0.5)" },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Blur adapté selon device
      const blurValue = isDesktop ? 100 : 50;
      ctx.filter = `blur(${blurValue}px)`;

      circles.forEach((c) => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.shadowColor = c.color;
        ctx.shadowBlur = blurValue;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    circles.forEach((c, i) => {
      // Déplacements différents selon device
      const xRange = isDesktop ? 600 : 200; // desktop = plus large
      const yRange = isDesktop ? 400 : 100; // desktop = plus large

      gsap.to(c, {
        x: `+=${xRange}`,
        y: `+=${yRange}`,
        duration: 5 + i * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(c, {
        r: `+=${isDesktop ? 50 : 30}`,
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-screen blur-2xl"
    />
  );
}
