import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Playfair_Display } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const headingFont = Playfair_Display({
  subsets: ["latin"],
  // Italic is loaded so the About sign-off uses the real italic, not a faked slant.
  style: ["normal", "italic"],
  variable: "--font-heading"
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  // Pages set a short title ("About") and the template appends the brand.
  title: {
    default: "Homemade Mauritian & Pakistani Food | Mother's Food Brand",
    template: "%s | Mother's Food Brand"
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
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
