/**
 * app/guides/tile-brick-masonry-eugene-oregon/layout.tsx
 *
 * Segment layout that loads the three fonts used by the guide page.
 * next/font handles self-hosting, zero CLS, and zero external network requests.
 */

import type { ReactNode } from "react";
import { Playfair_Display, Source_Serif_4, Barlow } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export default function GuideLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${playfair.variable} ${sourceSerif.variable} ${barlow.variable}`}
      style={{
        fontFamily: "var(--font-source-serif), Georgia, serif",
        fontWeight: 300,
        lineHeight: 1.75,
      }}
    >
      {children}
    </div>
  );
}