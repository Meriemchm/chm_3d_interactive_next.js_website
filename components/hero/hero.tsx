"use client";

import { useRef } from "react";
import { Object } from "../ui/3d-object";
import Button from "../ui/button";
import { useGsapText } from "@/hooks/useGsapText";
import { Container } from "../ui/container";
import Image from "next/image";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const pRefs = useRef<HTMLParagraphElement[]>([]);
  useGsapText(titleRef, pRefs, true);

  return (
    <Container>
      <div className="relative min-w-screen mx-auto h-screen overflow-hidden">
        {/* Texte principal */}
        <div
          className="
                absolute
                top-1/3 -translate-y-1/2
                md:top-42 md:translate-y-0
                left-0
                right-0 md:right-56
                md:text-center
                  text-start

                font-aboreto
                px-4 md:px-0
              "
        >
          <p
            className="
              text-white/50
              text-xs sm:text-sm
              mb-2
              text-center
            "
            ref={(el) => {
              if (el) pRefs.current[2] = el;
            }}
          >
            Your Best Solution
          </p>

          <Image
            className="
            hidden md:block
              absolute
              top-100
              left-1/2
              w-250 h-250 sm:w-56 sm:h-56 md:w-250 md:h-250
              -translate-x-1/2 -translate-y-1/2
              blur-md
             
            "
            height={800}
            width={800}
            alt="circle"
            src="/circle.svg"
          />

          <h1
            ref={titleRef}
            className="text-6xl lg:text-8xl font-bold"
          >
            AI studio.
          </h1>
        </div>

        {/* Objet 3D */}
        <div
          className="
            absolute inset-0 top-0
            left-0 sm:-left-20 md:-left-60
            flex items-center justify-center
          "
        >
          <Object />
        </div>

        {/* Paragraphes gauche */}
        <div
          ref={(el) => {
            if (el) pRefs.current[0] = el;
          }}
          className="
          hidden md:flex flex-col
            absolute
            top-40 sm:top-50
            left-4 sm:left-6 md:left-0
            md:top-auto md:bottom-10
            text-white
            max-w-xs
          "
        >
          <p className="text-xs md:text-sm font-bold py-2">AI. Studio</p>
          <p className="text-sm md:text-base">
            We design intelligent systems that transform data into real business
            value.
          </p>
        </div>

        {/* Paragraphes droite */}
        <div
          ref={(el) => {
            if (el) pRefs.current[1] = el;
          }}
          className="
          hidden md:flex
            absolute
            bottom-6 sm:bottom-10
            right-62
            text-white
             flex-col items-end gap-4
            max-w-xs
          "
        >
          <p className="text-xs md:text-sm text-right">
            From AI strategy to deployment, we build scalable solutions powered
            by machine learning.
          </p>
          <Button className="bg-white text-black capitalize ">services</Button>
        </div>
      </div>
    </Container>
  );
}
