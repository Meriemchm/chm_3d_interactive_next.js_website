"use client";

import { useRef } from "react";
import gsap from "gsap";

type CountUpItem = {
  el: HTMLSpanElement;
  value: number;
  from?: number;
  done?: boolean;
};

export function useGsapCountUp() {
  const items = useRef<CountUpItem[]>([]);

  const trigger = () => {
    items.current.forEach((item) => {
      if (item.done) return;
      item.done = true;

      const start = item.from ?? item.value * 0.4;
      const obj = { val: start };
      const setText = gsap.quickSetter(item.el, "textContent");

      gsap.to(obj, {
        val: item.value,
        duration: 2,
        ease: "power1.out",
        roundProps: "val",
        onUpdate: () => setText(obj.val),
      });
    });
  };

  const setRef = (
    el: HTMLSpanElement | null,
    value: number,
    index: number,
    from?: number
  ) => {
    if (!el) return;
    items.current[index] = { el, value, from };
  };

  return { setRef, trigger };
}
