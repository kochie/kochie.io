import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";
import { PolychromeBand } from "@/components/layout/PolychromeBand";
import Fathom from "@/components/Fathom";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kochie Engineering / Studio",
  description: "A studio of one. Melbourne. Rob Koch builds small, sharp software and writes about how it gets made.",
  metadataBase: new URL("https://kochie.io"),
  alternates: { canonical: "https://kochie.io" },
  openGraph: {
    title: "Kochie Engineering / Studio",
    description: "A studio of one. Melbourne.",
    url: "https://kochie.io",
    siteName: "Kochie Engineering",
    locale: "en_AU",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@kochie" },
  authors: [{ name: "Robert Koch", url: "https://me.kochie.io" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <ThemeProvider>
          <Fathom />
          <div className="sticky top-0 z-50">
            <Topbar />
            <PolychromeBand />
          </div>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
