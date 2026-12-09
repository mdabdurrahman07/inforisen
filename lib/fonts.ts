import { Geist, Geist_Mono, Inter, Poetsen_One } from "next/font/google";

export const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

// Placeholder for the monospaced section-heading font (confirm from Figma)
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

// Logo
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Hero H1
export const poetsenOne = Poetsen_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-poetsen",
  display: "swap",
});