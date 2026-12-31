import { Inter, Manrope } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
});

/** Goes on `<html>`. */
export const fontClasses = `${inter.variable} ${manrope.variable}`;
