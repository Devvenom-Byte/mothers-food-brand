import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Permanent_Marker } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteName } from "@/data/site";

// Owner pick (2026-11-21, option C): brushed marker lettering for every word on the site.
// Free font (Apache 2.0); next/font self-hosts it, so browsers never call Google.
// It has a single weight; globals.css stops browsers faking bold versions of it.
const markerFont = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker"
});

export const metadata: Metadata = {
  // Pages set a short title ("About") and the template appends the brand.
  title: {
    default: `Homemade Mauritian & Pakistani Food | ${siteName}`,
    template: `%s | ${siteName}`
  },
  description:
    "Homemade Mauritian and Pakistani dishes and cakes, cooked fresh to order for collection or delivery."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${markerFont.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
