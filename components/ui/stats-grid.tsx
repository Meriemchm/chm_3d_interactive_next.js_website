"use client";

import { motion } from "framer-motion";
import { useGsapCountUp } from "@/hooks/useGsapCountUp";
import { useRef } from "react";
import StatsGridData from "@/data/StatsGridData ";


export default function StatsGrid() {
  const stats = StatsGridData;
  const { setRef, trigger } = useGsapCountUp();
  const triggered = useRef(false);

  return (
    <div className="md:w-1/2 grid grid-cols-3 md:grid-rows-3 gap-2 items-center justify-center mt-10 md:mt-0 space-y-10 md:space-y-0">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="flex flex-col items-center"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
          onViewportEnter={() => {
            if (!triggered.current) {
              triggered.current = true;
              trigger();
            }
          }}
        >
          <p className="text-4xl">
            <span
              className="font-bold"
              ref={(el) =>
                setRef(el, Number(stat.value.replace("+", "")), index)
              }
            >
              {Math.floor(Number(stat.value.replace("+", "")) * 0.4)}
            </span>
            +
          </p>
          <span className="text-sm">{stat.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
