"use client";
import Link from "next/link";
import NavbarLinks from "../ui/navbar-links";
import Button from "../ui/button";

interface DesktopNavbarProps {
  items: { name: string; link: string }[];
}
const DesktopNavbar: React.FC<DesktopNavbarProps> = ({ items }) => {
  return (
    <div className="hidden md:flex w-full h-20 justify-between items-center">
      {/* Logo */}
      <Link className="flex items-center gap-2" href={"/"}>
        <p className="capitalize font-extralight text-lg">AI. Studio</p>
      </Link>

      {/* Nav Items */}
      <div className="flex items-center gap-8">
        <NavbarLinks items={items} />
      </div>

      <Link href="/">
        <Button>Get Started</Button>
      </Link>
    </div>
  );
};

export default DesktopNavbar;
