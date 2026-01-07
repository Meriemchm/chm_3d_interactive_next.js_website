// hooks/useWhyUsAnimation.ts
"use client";

import { useEffect, RefObject } from "react";
import { gsap } from "gsap";
import { WhyUsData } from "@/data/WhyUsData";

export function useWhyUsAnimation(
  refs: RefObject<(HTMLDivElement | null)[]>,
  enabled = true
) {
  useEffect(() => {
    if (!enabled) return; // ne rien faire si hook désactivé

    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLDivElement;
          const i = refs.current.indexOf(el);
          if (i === -1) return;

          if (isDesktop) {
            // Animation Desktop : position centrale avec offset
            gsap.fromTo(
              el,
              { x: 0, y: 0, opacity: 0 },
              {
                x: WhyUsData[i].x,
                y: WhyUsData[i].y,
                opacity: 1,
                duration: 0.5,
                delay: i * 0.25 + 0.1,
                ease: "power2.out",
              }
            );
          } else {
            // Animation Mobile : fade + slide vertical depuis le bas
            gsap.fromTo(
              el,
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                delay: i * 0.15,
                ease: "power2.out",
              }
            );
          }

          obs.unobserve(el);
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [refs, enabled]);
}
