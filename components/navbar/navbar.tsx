"use client";

import clsx from "clsx";
import { NavbarData } from "@/data/NavbarData";

import MobileNavbar from "./mobile-navbar";
import DesktopNavbar from "./desktop-navbar";
import { Container } from "../ui/container";

const Navbar = () => {

  return (
    <div
      className={clsx(
        "absolute w-full z-40  text-white/60"
      )}
    >
      {/* Navbar container */}
      <Container>
        <DesktopNavbar items={NavbarData} />
        <MobileNavbar items={NavbarData} />
      </Container>
    </div>
  );
};

export default Navbar;
