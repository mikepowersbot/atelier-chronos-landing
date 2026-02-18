import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Atelier Chronos | Time, Crafted Into Art",
  description: "Atelier Chronos produces limited edition mechanical watches with intricate complications and bespoke materials. Each piece is a precise instrument and a work of art that tells a story through time.",
  keywords: ["luxury watches", "mechanical watches", "Swiss craftsmanship", "limited edition", "complications", "bespoke timepieces"],
  openGraph: {
    title: "Atelier Chronos | Time, Crafted Into Art",
    description: "Handcrafted mechanical timepieces as wearable art. Combining centuries-old Swiss craftsmanship with modern design.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${lato.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
