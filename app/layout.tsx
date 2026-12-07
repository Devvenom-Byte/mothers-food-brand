import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Kalam, Permanent_Marker } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RouteChangeSignal } from "@/components/transitions/RouteChangeSignal";
import { siteName } from "@/data/site";
import { robotsMetadata } from "@/lib/searchIndexing";

// Owner picks (2026-11-21): brushed marker lettering for headings, the logo and small labels;
// Kalam handwriting (real lowercase and a real bold) for everyday text. Both are free (Apache
// 2.0 / OFL) and self-hosted by next/font, so browsers never call Google.
// The marker has one weight; globals.css stops browsers faking a bold for it.
const markerFont = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker"
});

const bodyFont = Kalam({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  // Pages set a short title ("About") and the template appends the brand.
  title: {
    default: `Homemade Mauritian & Pakistani Food | ${siteName}`,
    template: `%s | ${siteName}`
  },
  description:
    "Homemade Mauritian and Pakistani dishes and cakes, cooked fresh to order for collection or delivery.",
  robots: robotsMetadata
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${markerFont.variable} ${bodyFont.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <RouteChangeSignal />
      </body>
    </html>
  );
}
