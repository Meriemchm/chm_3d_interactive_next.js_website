"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState } from "react";

type Props = {
  item: {
    id: string;
    title: string;
    description: string;
  };
  position: number;
  active: boolean;
  onSwipe: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
};

const positions = [
  { x: 0, scale: 1, opacity: 1, z: 30 },
  { x: -180, scale: 0.92, opacity: 0.4, z: 20 },
  { x: 180, scale: 0.92, opacity: 0.4, z: 20 },
];

export default function ServiceCard({
  item,
  position,
  active,
  onSwipe,
  onDragStart,
  onDragEnd,
}: Props) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-8, 8]);
  const [isDragging, setIsDragging] = useState(false);

  const fadeMirrorAnimation =
    position === 1
      ? {
          x: [-50, positions[position].x],
          opacity: [0, positions[position].opacity],
        }
      : position === 2
        ? {
            x: [50, positions[position].x],
            opacity: [0, positions[position].opacity],
          }
        : {};

  return (
    <motion.div
      drag={active ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate, zIndex: positions[position].z }}
      onDragStart={() => {
        setIsDragging(true);
        onDragStart();
      }}
      onDragEnd={(_, info) => {
        setIsDragging(false);
        onDragEnd();
        if (Math.abs(info.offset.x) > 120) onSwipe();
      }}
      animate={
        !isDragging
          ? {
              x: positions[position].x,
              scale: positions[position].scale,
              opacity: positions[position].opacity,
            }
          : undefined
      }
      initial={fadeMirrorAnimation}
      whileInView={fadeMirrorAnimation}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="absolute left-1/2 top-3/5 -translate-x-1/2 -translate-y-1/2
       w-80 h-96 rounded-2xl overflow-hidden
       bg-linear-to-r from-white/30 via-blue-300/30 to-brand/50
       backdrop-blur-xl backdrop-saturate-150
       border border-white/20
       p-6 flex flex-col justify-between"
    >
      <div className="space-y-4">
        <span className="text-xs tracking-widest text-white/40">{item.id}</span>
        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
        <p className="text-sm text-white/60">{item.description}</p>
      </div>

      <button className="self-start text-sm cursor-pointer bg-white text-black border border-white/50 rounded-full px-5 py-2 hover:bg-transparent hover:text-white transition">
        Learn more
      </button>
    </motion.div>
  );
}
