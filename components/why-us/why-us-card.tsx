"use client";

import { useRef, useEffect, useState } from "react";
import { WhyUsData } from "@/data/WhyUsData";
import { useWhyUsAnimation } from "@/hooks/useWhyUsAnimation";

export const Card = () => {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  // Hook appelé toujours, il gère la distinction desktop/mobile
  useWhyUsAnimation(refs);

  return (
    <div className="flex flex-col items-center w-full">
      {WhyUsData.map((item, i) => (
        <div
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`
            rounded-2xl border border-white/15 bg-white/5 px-6 py-4 backdrop-blur-sm opacity-0
            md:absolute md:left-1/2 md:top-1/2 md:w-65 md:-translate-x-1/2 md:-translate-y-1/2
            w-11/12 max-w-md mt-4 md:mt-0
            md:${i % 2 === 0 ? "ml-auto" : "mr-auto"} /* Desktop: alterne gauche/droite */
          `}
        >
          <h3 className="text-base font-semibold tracking-wide text-white">
            {item.title}
          </h3>
          <p className="mt-1 text-xs text-white/60">{item.desc}</p>
        </div>
      ))}
    </div>
  );
};
