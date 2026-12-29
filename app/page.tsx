'use client';

import { useState } from 'react';

import { content } from '@/data/content';
import type { Language } from "@/types/portfolio";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<Language>('pt');
  const localizedContent = content[lang];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header lang={lang} onLanguageChange={setLang} />      
      <Hero content={localizedContent.hero} />
      <Skills content={localizedContent.skills} />
      <Projects content={localizedContent.projects} />
      <Highlights content={localizedContent.highlights} />
      <Services content={localizedContent.services} />
      <Footer content={localizedContent.footer} />  
    </main>
  );
}