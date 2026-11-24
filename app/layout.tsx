import type { Metadata } from "next";
import { Anybody, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

// Display face: one variable font that goes from very condensed to very
// expanded, so each headline line can be set to fill the same width.
const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const text = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} | Free high school hackathon`,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
