import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Elias Moraes | Engenheiro de Software",
    template: "%s | Elias Moraes",
  },
  description:
    "Portfólio profissional de Elias Moraes, Engenheiro de Software especializado em desenvolvimento web moderno, arquitetura de software e automação de processos.",
  keywords: [
    "Engenheiro de Software",
    "Desenvolvedor Web",
    "Desenvolvedor Backend",
    "Backend Engineer",
    "Laravel",
    "PHP",
    "Symfony",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Go",
    "Tailwind CSS",
    "Automação",
  ],
  authors: [{ name: "Elias Moraes", url: "https://github.com/eliasmaia" }],
  creator: "Elias Moraes",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: "en_US",
    url: "https://eliasmoraes.vercel.app",
    title: "Elias Moraes | Engenheiro de Software",
    description:
      "Engenheiro de software com experiência em desenvolvimento backend, APIs, infraestrutura em nuvem, automação e inteligência artificial aplicada.",
    siteName: "Elias Moraes - Portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}