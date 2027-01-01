
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import { content, isLanguage } from "@/data/content";

import "../globals.css";
import { SITE_URL } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [
    {
      name: "Elias Moraes",
      url: "https://github.com/eliasmaia",
    },
  ],
  creator: "Elias Moraes",
  robots: {
    index: true,
    follow: true,
  },
};

export function generateStaticParams() {
  return Object.keys(content).map((locale) => ({
    locale,
  }));
}

export const dynamicParams = false;

interface RootLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({children,params,}: RootLayoutProps) {
  const { locale } = await params;

  if (!isLanguage(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : "en"}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full motion-safe:scroll-smooth antialiased`}
    >
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-canvas text-ink`}>
        {children}
      </body>
    </html>
  );
}
