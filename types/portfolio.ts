export type Language = "pt" | "en";

export interface HeroContent {
    role: string;
    headline: string;
    subtext: string;
    ctaProjects: string;
    ctaContact: string;
}

export interface SkillCategory {
    name: string;
    items: string[];
}

export interface SkillsContent {
    title: string;
    categories: SkillCategory[];
}

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    tech: string[];
    linkLive: string | null;
    linkGithub: string | null;
}

export interface ProjectsContent {
    title: string;
    items: Project[];
}

export interface HighlightItem {
    title: string;
    description: string;
}

export interface LanguageProficiency {
    name: string;
    level: string;
}

export interface HighlightsContent {
    title: string;
    items: HighlightItem[];
    languagesTitle: string;
    languages: LanguageProficiency[];
}

export interface ServiceItem {
    title: string;
    description: string;
}

export interface ServicesContent {
  title: string;
  items: ServiceItem[];
}

export interface FooterContent {
  rights: string;
  contactText: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface PortfolioContent {
    hero: HeroContent;
    skills: SkillsContent;
    projects: ProjectsContent;
    highlights: HighlightsContent;
    services: ServicesContent;
    footer: FooterContent;
}