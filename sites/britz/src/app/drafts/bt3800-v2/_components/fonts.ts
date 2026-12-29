import { Noto_Sans, Orbitron } from "next/font/google";
import { cn } from "@/lib/utils";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  // It has no ₩. Pretendard draws that one, not an adjusted Arial.
  adjustFontFallback: false,
});
const noto = Noto_Sans({
  weight: "500",
  subsets: ["latin"],
  variable: "--font-noto",
  // Only the item count in the cart uses it.
  preload: false,
});

export const fontVariables = cn(orbitron.variable, noto.variable);
