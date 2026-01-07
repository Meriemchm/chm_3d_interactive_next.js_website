"use client";

import { useEffect, useState } from "react";
import { ServiceData } from "@/data/ServiceData";
import ServiceCard from "./service-card";

const AUTO_SLIDE_DELAY = 4000;

export const Service = () => {
  const [cards, setCards] = useState(ServiceData);

  const moveCardToBack = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  useEffect(() => {
    const interval = setInterval(moveCardToBack, AUTO_SLIDE_DELAY);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className=" w-full h-screen flex items-center justify-center overflow-hidden">
      {cards.slice(0, 3).map((item, index) => (
        <ServiceCard
          key={item.id}
          item={item}
          position={index}
          active={index === 0}
          onSwipe={moveCardToBack}
        />
      ))}
    </section>
  );
};
