import type { Metadata, Viewport } from "next";
import { Albert_Sans } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { Providers } from "@/components/providers";
import "./globals.css";

const display = Albert_Sans({
  weight: "900",
  subsets: ["latin"],
  variable: "--font-albert",
});

export const metadata: Metadata = {
  title: "그릭톡 그릭요거트",
  description:
    "하루 한 컵으로 든든하게. 지방 0g, 단백질 10g의 고단백 무지방 그릭요거트, 그릭톡",
};

export const viewport: Viewport = { themeColor: "#e8e5e5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${display.variable} antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
