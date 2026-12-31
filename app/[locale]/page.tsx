import { notFound } from 'next/navigation';

import { content, isLanguage } from '@/data/content';
import type { Metadata } from "next";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({params,}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLanguage(locale)) {
    notFound();
  }

  const seo = content[locale].seo;

  return {
    title: seo.title,
    description: seo.description,

    alternates: {
      canonical: `/${locale}`,
      languages: {
        "pt-BR": "/pt",
        en: "/en",
        "x-default": "/pt",
      },
    },

    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/${locale}`,
      siteName: "Elias Moraes — Portfolio",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
      type: "website",
    },
  };
}

export default async function Home({params} : PageProps) {
  const { locale } = await params;

  if (!isLanguage(locale)){
    notFound();
  }

  const localizedContent = content[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <Header lang={locale} content={localizedContent.header} />

      <main id="main-content" className="flex-1">
        <Hero content={localizedContent.hero} />
        <About content={localizedContent.about} />
        <Experience content={localizedContent.experience} />
        <Skills content={localizedContent.skills} />
        <Education content={localizedContent.education} />
        <Projects content={localizedContent.projects} />
        <Highlights content={localizedContent.highlights} />
        <Services content={localizedContent.services} />
      </main>

      <Footer content={localizedContent.footer} />
    </div>
  );
}