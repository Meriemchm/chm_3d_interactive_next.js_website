"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { WhyUsData } from "@/data/WhyUsData";
import Image from "next/image";
import Arrows from "../ui/arrows";
import { TitleHeader } from "../ui/title-header";
import { Container } from "../ui/container";

export default function WhyUs() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLDivElement;
            const i = refs.current.indexOf(el);
            if (i === -1) return;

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

            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Container className="py-18">
      <section className="relative h-screen w-full flex flex-col justify-center items-center ">
        <TitleHeader
          title="WHY US"
          className="font-roboto min-w-lg absolute text-4xl md:text-8xl top-20 left-46 text-right"
        />
        <div className="relative h-105 w-full">
          <Image
            className="absolute w-full h-96 top-56 translate-x-6 blur-md "
            height={900}
            width={900}
            alt="circles"
            src="/circles_2.svg"
          />
          <Arrows />

          {WhyUsData.map((item, i) => (
            <div
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 w-65 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-white/5  px-6 py-4 backdrop-blur-sm opacity-0"
            >
              <h3 className="text-base font-semibold tracking-wide text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
