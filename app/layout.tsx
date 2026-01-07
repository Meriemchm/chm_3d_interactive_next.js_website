import type { Metadata } from "next";
import { Aboreto, Alice, Iceland, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import LenisProvider from "@/providers/LenisProvider";


// Google Fonts
const aboreto = Aboreto({
  weight: "400",
  variable: "--font-aboreto",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const alice = Alice({
  weight: "400",
  variable: "--font-alice",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const iceland = Iceland({
  weight: "400",
  variable: "--font-iceland",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const roboto = Roboto({
  weight: "200",
  variable: "--font-roboto",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "AI. Solution",
  description: "Your gateway to digital excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={` ${aboreto.variable} ${alice.variable} ${iceland.variable} ${roboto.variable} antialiased`}
      >
        <Navbar />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
