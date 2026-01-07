"use client";
import { motion } from "framer-motion";

interface TitleHeaderProps {
  title: string;
  className?: string; // nouvelle prop optionnelle
}

export const TitleHeader = ({ title, className = "" }: TitleHeaderProps) => {
  return (
    <div className={`flex flex-col ${className}`}>
      <motion.div
        className="md:w-1/2 space-y-4"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className=" text-brand-gradient">
          {title}
        </h2>
      </motion.div>
    </div>
  );
};
