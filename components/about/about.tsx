"use client";
import { Container } from "../ui/container";
import HaloBackground from "../ui/halo-background";
import StatsGrid from "../ui/stats-grid";
import { AboutLeft } from "./about-left";
import { AboutContact } from "./about-contact";

export default function About() {
  return (
    <Container>
      <section className="relative w-full h-screen bg-black text-white flex flex-col md:flex-row items-center justify-center md:justify-between py-20">
        <HaloBackground />
        <AboutLeft />
        <StatsGrid />
        <AboutContact />
      </section>
    </Container>
  );
}
