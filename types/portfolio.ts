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
    liveLabel?: string;
    caseStudy?: ProjectCaseStudy;
}

export interface ProjectsContent {
    title: string;
    otherProjectsTitle: string;
    labels: ProjectLinkLabels;
    caseStudyLabels: ProjectCaseStudyLabels;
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

export interface FooterContent {
  rights: string;
  contactText: string;
  contactLabel: string;
  emailLabel: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface PortfolioContent {
    resume: ResumeContent;
    seo: SeoContent;
    header: HeaderContent;
    hero: HeroContent;
    about: AboutContent;
    experience: ExperienceContent;
    skills: SkillsContent;
    projects: ProjectsContent;
    highlights: HighlightsContent;
    education: EducationContent;
    footer: FooterContent;
}

export interface SeoContent {
    title: string;
    description: string;
}

export interface ProjectLinkLabels {
  liveDemo: string;
  sourceCode: string;
}

export interface AboutContent {
  title: string;
  paragraphs: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  tech: string[];
}

export interface ExperienceContent {
  title: string;
  items: ExperienceItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  period?: string;
}

export interface EducationContent {
  title: string;
  items: EducationItem[];
}

export interface HeaderContent {
  navigationLabel: string;
  languageLabel: string;
  about: string;
  experience: string;
  projects: string;
  contact: string;
}

export interface ProjectCaseStudy {
  problem: string;
  flow: string[];
  decisions: string[];
}

export interface ProjectCaseStudyLabels {
  problem: string;
  architecture: string;
  decisions: string;
}

export interface ResumeContent {
  label: string;
  href: string;
}