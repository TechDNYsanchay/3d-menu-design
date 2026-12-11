import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const grotesk = Bricolage_Grotesque({ variable: "--font-grotesk", subsets: ["latin"], axes: ["opsz", "wdth"], display: "swap" });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  title: "SoBo Patty — The Art of Pizza",
  description: "Eight creations. One house dough. Endless character. A premium pure-vegetarian sourdough pizzeria in Belgaum.",
};
export const viewport: Viewport = { themeColor: "#f3eee6", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${instrument.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
