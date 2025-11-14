import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-alt" });

export const metadata: Metadata = {
  title: "NovaPOS | Modern POS for Ambitious Retailers",
  description:
    "NovaPOS is the fintech-grade point of sale platform that unifies payments, inventory, and analytics for high-growth retail teams.",
  openGraph: {
    title: "NovaPOS | Modern POS for Ambitious Retailers",
    description:
      "NovaPOS is the fintech-grade point of sale platform that unifies payments, inventory, and analytics for high-growth retail teams.",
    siteName: "NovaPOS"
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaPOS | Modern POS for Ambitious Retailers",
    description:
      "NovaPOS is the fintech-grade point of sale platform that unifies payments, inventory, and analytics for high-growth retail teams.",
    creator: "@novapos"
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
