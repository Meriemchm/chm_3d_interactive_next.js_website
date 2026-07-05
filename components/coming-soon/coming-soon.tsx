"use client";

import { Container } from "../ui/container";
import Image from "next/image";
import Button from "../ui/button";
import Link from "next/link";

interface ComingSoonProps {
  title: string;
}

export const ComingSoon = ({ title }: ComingSoonProps) => {
  return (
    <Container>
      <section className="relative w-full h-screen flex flex-col justify-center items-center text-white">
        {/* Decorative Circles */}
        <Image
          className="absolute -bottom-80 left-0 w-96 h-96 -translate-x-1/2 -translate-y-1/2 blur-md"
          height={800}
          width={800}
          alt="circle"
          src="/circle.svg"
        />

        <Image
          className="absolute top-50 rotate-90 -right-32 w-96 h-96 translate-x-1/2 -translate-y-1/2 blur-md"
          height={800}
          width={800}
          alt="circle"
          src="/circle.svg"
        />

        <div className="text-center z-10 px-4">
          <h1 className="font-aboreto text-5xl md:text-8xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-white/70 text-lg md:text-xl mb-8 max-w-md">
            This page is not ready yet. Check back soon!
          </p>
          <Link href="/">
            <Button className="bg-white text-black capitalize">
              Back to Home
            </Button>
          </Link>
        </div>
      </section>
    </Container>
  );
};
