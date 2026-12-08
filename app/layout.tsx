import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import "@/app/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { RouteChangeSignal } from "@/components/transitions/RouteChangeSignal";
import { siteName } from "@/data/site";
import { cn } from "@/lib/cn";
import { robotsMetadata } from "@/lib/searchIndexing";

// Owner pick (2026-12-08, theme H "Bold"): Bricolage Grotesque, a variable font with real
// weights from 200 to 800, for everything; headings use extra bold. Free (OFL) and
// self-hosted by next/font, so browsers never call Google.
const sansFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans"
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
    // en-GB: British voices for screen readers, and British spell-check. The scroll padding
    // keeps whatever the browser scrolls to (the next Tab stop, a #link) clear of the sticky
    // header.
    <html lang="en-GB" className="scroll-pt-header">
      <body className={cn(sansFont.variable, "flex min-h-dvh flex-col antialiased")}>
        <SkipLink />
        <Navbar />
        {/* The skip link's target. It grows on short pages, so the footer meets the bottom. */}
        <div id="content" className="flex flex-1 flex-col">
          {children}
        </div>
        <Footer />
        <RouteChangeSignal />
        <ScrollReveal />
      </body>
    </html>
  );
}
