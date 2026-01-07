"use client";

import { useEffect, useRef, useState } from "react";
import { Object } from "../ui/3d-object";
import Button from "../ui/button";
import { useGsapText } from "@/hooks/useGsapText";
import { Container } from "../ui/container";
import Image from "next/image";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const pRefs = useRef<HTMLParagraphElement[]>([]);
  // Hook GSAP
  useGsapText(titleRef, pRefs, true);

  return (
    <Container>
      {/* Cercles flous
      <div className="absolute top-20 z-10 left-0 w-96 h-96 bg-blue-400/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute top-25 z-10 right-0 w-96 h-96 bg-blue-500/50 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div> */}

      <div className="relative w-screen h-screen overflow-hidden">
        {/* Texte principal */}
        <div className="absolute top-42 left-0 right-56 text-center font-aboreto">
          <p
            className="text-white/50 left-18 text-sm"
            ref={(el) => {
              if (el) pRefs.current[2] = el;
            }}
          >
            Your Best Solution
          </p>
        <Image
          className="absolute top-100 left-1/2 w-250 h-250 -translate-x-1/2 -translate-y-1/2 blur-md"
          height={800}
          width={800}
          alt="circle"
          src="/circle.svg"
        />

          <h1 ref={titleRef} className="text-6xl md:text-8xl font-bold">
            AI studio.
          </h1>
        </div>
        {/* Objet 3D */}
        <div className="absolute inset-0 top-0 -left-60 flex items-center justify-center">
          <Object />
        </div>

        {/* Paragraphes */}
        <div
          ref={(el) => {
            if (el) pRefs.current[0] = el;
          }}
          className="absolute top-50 left-0 md:top-auto md:bottom-10 text-white"
        >
          <p className="text-xs md:text-sm max-w-xs font-bold py-2">
            AI. Studio
          </p>
          <p className="text-sm md:text-base max-w-xs">
            We design intelligent systems that transform data into real business
            value.
          </p>
        </div>

        <div
          ref={(el) => {
            if (el) pRefs.current[1] = el;
          }}
          className="absolute bottom-10 right-62 text-white flex flex-col items-end gap-4"
        >
          <p className="text-xs md:text-sm max-w-xs">
            From AI strategy to deployment, we build scalable solutions powered
            by machine learning.
          </p>
          <Button className="bg-white text-black capitalize">services</Button>
        </div>
      </div>
    </Container>
  );
}
