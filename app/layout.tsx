import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "PromoPulse Agent",
  description: "AI agent that curates restaurant promotions for your next outing."
};

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" className={`${inter.variable} font-sans`}>
    <body className="bg-slate-950 text-slate-100 antialiased">{children}</body>
  </html>
);

export default RootLayout;
