"use client";

import { useEffect, useState, useRef } from "react";
import { ServiceData } from "@/data/ServiceData";
import ServiceCard from "./service-card";

const AUTO_SLIDE_DELAY = 4000;

export const Service = () => {
  const [cards, setCards] = useState(ServiceData);
  const [hasInteracted, setHasInteracted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const moveCardToBack = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const startAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(moveCardToBack, AUTO_SLIDE_DELAY);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  useEffect(() => {
    if (hasInteracted) {
      stopAutoSlide();
    }
  }, [hasInteracted]);

  return (
    <section className=" w-full h-screen flex items-center justify-center overflow-hidden">
      {cards.slice(0, 3).map((item, index) => (
        <ServiceCard
          key={item.id}
          item={item}
          position={index}
          active={index === 0}
          onSwipe={moveCardToBack}
          onDragStart={() => setHasInteracted(true)}
          onDragEnd={() => {}}
        />
      ))}
    </section>
  );
};
