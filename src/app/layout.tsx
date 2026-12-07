
import type { Metadata } from "next";
import {
  Cairo,
  Space_Grotesk,
} from "next/font/google";

import "./globals.css";

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-tech",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title:
    "Hasan Saqour — Software Engineer & Frontend Developer",

  description:
    "Portfolio of Hasan Saqour, Software Engineer and Frontend Developer specialized in React, Next.js and modern digital experiences.",

  keywords: [
    "Hasan Saqour",
    "Software Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "React",
    "Next.js",
    "TypeScript",
  ],

  authors: [
    {
      name: "Hasan Saqour",
    },
  ],

  creator: "Hasan Saqour",

  metadataBase: new URL(
    "https://hasansaqour.dev"
  ),

  openGraph: {
    title:
      "Hasan Saqour — Software Engineer & Frontend Developer",

    description:
      "Building digital experiences with React, Next.js and thoughtful engineering.",

    type: "website",
    locale: "en_US",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} ${spaceGrotesk.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
