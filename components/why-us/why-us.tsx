"use client";

import Image from "next/image";
import { Container } from "../ui/container";
import { TitleHeader } from "../ui/title-header";
import Arrows from "../ui/arrows";
import { Card } from "./why-us-card";

export default function WhyUs() {
  return (
    <Container className="py-18">
      <section className="relative w-full flex flex-col py-12 md:py-0 justify-center items-center">
        {/* Title */}
        <TitleHeader
          title="WHY US"
          className="font-roboto md:min-w-lg md:absolute text-8xl md:text-8xl md:top-20 md:left-46 text-right  px-4 sm:px-6"
        />

        <div className="relative w-full md:h-105 h-full  flex flex-col items-center">
          {/* Background circle */}
          <Image
            className="absolute w-full md:h-96 h-96 top-82 md:top-56 md:translate-x-6 translate-x-0 blur-md"
            height={900}
            width={900}
            alt="circles"
            src="/circles_2.svg"
          />
          <Arrows />

          <Card />
        </div>
      </section>
    </Container>
  );
}
