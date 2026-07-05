"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface MobileNavbarProps {
  items: { name: string; link: string }[];
}

const MobileNavbar: React.FC<MobileNavbarProps> = ({ items }) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden flex w-full justify-between items-center px-4 py-6">
        {/* Logo */}
        <Link href={"/"}>
          <p className="capitalize font-extralight text-xl leading-normal text-white">
            AI. Studio
          </p>
        </Link>

        {/* Hamburger Icon */}
        <div className="cursor-pointer z-50" onClick={toggleMenu}>
          {open ? (
            <X className="w-7 h-7 text-white" strokeWidth={1.5} />
          ) : (
            <Menu className="w-7 h-7 text-white" strokeWidth={1.5} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center gap-12"
        >
          {/* Decorative circles */}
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

          {/* Nav Items */}
          <div className="z-50 flex flex-col gap-6 items-center">
            {items.map((item,index) => (
              <Link
                key={index}
                href={item.link}
                onClick={toggleMenu}
                className="font-aboreto text-4xl text-white capitalize hover:opacity-70 transition-opacity"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default MobileNavbar;
