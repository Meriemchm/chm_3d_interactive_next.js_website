"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);
export const useGsapText = (
  titleRef: React.RefObject<HTMLElement | null>,
  pRefs: React.RefObject<(HTMLElement | null)[]>,
  enabled: boolean
) => {
  useEffect(() => {
    if (!enabled) return;
    if (!titleRef.current || !pRefs.current) return;

    const titleSplit = new SplitText(titleRef.current, { type: "chars" });
    const pSplit = new SplitText(pRefs.current, { type: "lines" });

    titleSplit.chars.forEach((c) => {
      c.classList.add(
        "text-transparent",
        "bg-clip-text",
        "bg-linear-to-r",
        "from-white",
        "to-brand"
      );
    });

    gsap.fromTo(
      titleSplit.chars,
      { opacity: 0, yPercent: 120 },
      {
        opacity: 1,
        yPercent: 0,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.05,
      }
    );

    gsap.fromTo(
      pSplit.lines,
      { opacity: 0, yPercent: 100 },
      {
        opacity: 1,
        yPercent: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.05,
        delay: 0.6,
      }
    );
  }, [enabled, titleRef, pRefs]);
};
