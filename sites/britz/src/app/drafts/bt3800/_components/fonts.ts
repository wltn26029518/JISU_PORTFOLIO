import {
  Bebas_Neue,
  Montserrat,
  Noto_Sans,
  Noto_Sans_KR,
  Orbitron,
} from "next/font/google";
import { cn } from "@/lib/utils";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});
const montserrat = Montserrat({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-montserrat",
});
const noto = Noto_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-noto",
  // The Korean font has to come right after it, not an adjusted Arial.
  adjustFontFallback: false,
});
const notoKr = Noto_Sans_KR({
  weight: ["400", "600"],
  variable: "--font-noto-kr",
  // Hangul is split into many files; the browser loads the ones it needs.
  preload: false,
});
const orbitron = Orbitron({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-orbitron",
  // Only used inside the popups.
  preload: false,
});

export const fontVariables = cn(
  bebas.variable,
  montserrat.variable,
  noto.variable,
  notoKr.variable,
  orbitron.variable,
);
