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