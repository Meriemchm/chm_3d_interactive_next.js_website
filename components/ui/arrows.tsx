"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { WhyUsData } from "@/data/WhyUsData";

export default function Arrows() {
  const pathsRef = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const path = entry.target as SVGPathElement;
            const i = pathsRef.current.indexOf(path);
            if (i === -1) return;

            const length = path.getTotalLength();
            gsap.fromTo(
              path,
              { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
              { strokeDashoffset: 0, opacity: 1, duration: 0.8, delay: i * 0.25, ease: "power2.out" }
            );

            observer.unobserve(path);
          }
        });
      },
      { threshold: 0.2 }
    );

    pathsRef.current.forEach((path) => {
      if (path) observer.observe(path);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <svg
      className="hidden md:block  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      width="600"
      height="600"
      viewBox="-300 -300 600 600"
      fill="none"
    >
      {WhyUsData.map((item, i) => (
        <path
          key={i}
          ref={(el) => {
            pathsRef.current[i] = el;
          }}
          d={`M 0 0 C 0 ${item.y / 2}, ${item.x / 2} ${item.y / 2}, ${item.x} ${item.y}`}
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          fill="none"
        />
      ))}
    </svg>
  );
}
