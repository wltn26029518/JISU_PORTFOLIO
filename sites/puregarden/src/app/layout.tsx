import type { Metadata } from "next";
import {
  DM_Sans,
  DM_Serif_Text,
  Inter,
  Jost,
  Noto_Sans_KR,
  Poppins,
  Roboto,
} from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const serif = DM_Serif_Text({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
});
const roboto = Roboto({ subsets: ["latin"], variable: "--font-roboto" });
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  preload: false,
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  preload: false,
});
const poppins = Poppins({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-poppins",
  preload: false,
});
// The original fonts have no Korean letters; Figma draws them in Noto Sans KR.
const korean = Noto_Sans_KR({ variable: "--font-noto-kr", preload: false });

const fonts = [serif, roboto, inter, jost, dmSans, poppins, korean]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "퓨어가든 퓨어글로우 틴트",
  description:
    "햇살 아래 자연스럽게 익어가는 과일에서 영감을 받은 뷰티 브랜드, 퓨어가든의 퓨어글로우 틴트",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${fonts} antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
