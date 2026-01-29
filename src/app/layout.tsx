import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import LayoutWrapper from "@/components/layout/LayoutWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IGC - International Gem Certification",
  description: "International gem certification services. Trusted, authentic, and certified gemstone identification and grading.",
  keywords: ["gem certification", "gem laboratory", "diamond certification", "gemstone identification"],
  authors: [{ name: "GemCertify Team" }],
  icons: {
    icon: "faviconn.png",
  },
  openGraph: {
    title: "GemCertify - Premium Gem Certification Laboratory",
    description: "International gem certification services. Trusted, authentic, and certified gemstone identification and grading.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
        <Toaster />
      </body>
    </html>
  );
}
