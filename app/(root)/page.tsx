"use client";

import { useRef } from "react";
import useSectionScroll from "@/hooks/useSectionScroll";
import Hero from "@/components/hero/hero";
import About from "@/components/about/about";
import Services from "@/components/services/services";
import WhyUs from "@/components/why-us/why-us";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useSectionScroll(containerRef);

  return (
    <main className="h-screen overflow-hidden ">
      <div ref={containerRef}>
        <section className="h-screen custom-gradient ">
          <Hero />
        </section>

        <section className="h-screen bg-black ">
          <About />
        </section>
        <section className="h-screen bg-linear-to-br from-black via-brand-dark to-black">
          <WhyUs />
        </section>

        <section className="h-screen bg-black">
          <Services />
        </section>
      </div>
    </main>
  );
}
