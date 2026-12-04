import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Noto_Serif_JP, Padauk } from "next/font/google";
import "./globals.css";

const garamond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-garamond-family",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel-family",
});

const padauk = Padauk({
  subsets: ["latin", "myanmar"],
  weight: ["400", "700"],
  variable: "--font-padauk-family",
});

const mincho = Noto_Serif_JP({
  weight: ["400", "600"],
  variable: "--font-mincho-family",
  preload: false,
});

export const metadata: Metadata = {
  title: "KO KO & CHIT CHIT • Royal Golden Key | YUIKA-Floral",
  description:
    "A royal golden key wedding invitation for KO KO & CHIT CHIT, March 21, 2027 in Tokyo. Crafted by YUIKA-Floral.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="my"
      className={`${garamond.variable} ${cinzel.variable} ${padauk.variable} ${mincho.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
