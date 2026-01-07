"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Observer } from "gsap/all";

gsap.registerPlugin(Observer);

export default function useSectionScroll(
  containerRef: React.RefObject<HTMLDivElement | null>
) {
  const index = useRef(0);
  const locked = useRef(false);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const sections = containerRef.current.children.length;

    const goTo = (i: number) => {
      gsap.to(containerRef.current, {
        y: `-${i * 100}vh`,
        duration: 0.5,
        ease: "power1.inOut",
      });
    };

    goTo(0);

    const observer = Observer.create({
      type: "wheel,touch",
      preventDefault: true,
      tolerance: 10,
      onDown: () => {
        if (locked.current || index.current >= sections - 1) return;
        locked.current = true;
        index.current++;
        goTo(index.current);
        locked.current = false;
      },
      onUp: () => {
        if (locked.current || index.current <= 0) return;
        locked.current = true;
        index.current--;
        goTo(index.current);
        locked.current = false;
      },
    });

    return () => observer.kill();
  }, [containerRef]);
}
