import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingEnquiry from "@/components/FloatingEnquiry";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AVON REMEDIES PRIVATE LIMITED | Premium Pharmaceutical Wholesale & Distribution",
  description:
    "AVON REMEDIES PRIVATE LIMITED is a premier pharmaceutical wholesale and distribution partner. We supply high-efficacy antibiotics, pain relievers, nutraceuticals, diabetic care tablets, and surgical equipment across PAN India.",
  keywords: [
    "Avon Remedies",
    "Avon Remedies Private Limited",
    "Pharmaceutical Wholesale",
    "Medicine Distribution India",
    "Pharma Franchise",
    "Antibiotics Supplier",
    "Vitamins Supplements Bulk",
  ],
  authors: [{ name: "AVON REMEDIES PRIVATE LIMITED" }],
  openGraph: {
    title: "AVON REMEDIES PRIVATE LIMITED | Pharmaceutical Wholesale Partner",
    description: "PAN India supply of GMP-certified premium pharmaceutical tablets, nutraceuticals, and medical equipment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Providers>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <FloatingEnquiry />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
