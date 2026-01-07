"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/button";

export const AboutLeft = () => {
  return (
    <motion.div
      className="space-y-12"
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <h2 className="text-4xl md:text-7xl font-aboreto">
        {" "}
        <span className="border-l px-2"></span> ABOUT
      </h2>
      <p className="text-sm md:text-base max-w-lg">
        <span className="text-white/60">
          {" "}
          The AI Solution is an innovative AI-driven web development company
          focused on transforming your digital vision into reality.
        </span>{" "}
        Leveraging cutting-edge artificial intelligence, we specialize in
        creating smart, adaptive websites that engage audiences and optimize
        performance.
      </p>
      <Button>More</Button>
    </motion.div>
  );
};
