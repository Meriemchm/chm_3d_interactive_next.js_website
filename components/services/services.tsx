"use client";

import { Service } from "./service";
import { Container } from "../ui/container";
import Image from "next/image";
import Button from "../ui/button";
import { motion } from "framer-motion";
import { TitleHeader } from "../ui/title-header";

export default function Services() {
  return (
    <Container>
      <section className="relative w-full h-screen grid grid-cols-2 text-white py-24 bg-black">
        {/* Cercles SVG décoratifs avec blur */}
        <Image
          className="absolute -bottom-80 left-0 w-96 h-96 -translate-x-1/2 -translate-y-1/2 blur-md"
          height={500}
          width={500}
          alt="circle"
          src="/circle.svg"
        />

        <Image
          className="absolute top-50 rotate-90 -right-32 w-96 h-96 translate-x-1/2 -translate-y-1/2 blur-md"
          height={500}
          width={500}
          alt="circle"
          src="/circle.svg"
        />

        {/* Contenu */}
        <TitleHeader
          title="OUR SERVICES"
          className="font-aboreto text-4xl md:text-5xl px-2 md:px-0 text-left"
        />

        <Service />

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="absolute bottom-8 right-0"
        >
          <Button variant="linkArrow" className="border border-white py-2 px-6">
            Contact us
          </Button>
        </motion.div>
      </section>
    </Container>
  );
}
