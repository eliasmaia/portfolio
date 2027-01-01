import type { ResumeContent, HeroContent } from "@/types/portfolio";

interface HeroProps {
  content: HeroContent;
  resume: ResumeContent;
}

export default function Hero({ content, resume }: HeroProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="portfolio-container py-20 sm:py-28"
    >
        <p className="text-sm font-medium text-accent sm:text-base">
          {content.role}
        </p>

        <h1 id="hero-title" className="mt-4 text-5xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
          Elias Moraes
        </h1>

        <p className="mt-6 max-w-2xl text-2xl font-medium leading-snug text-ink sm:text-3xl">
          {content.headline}
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {content.subtext}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-canvas transition-colors hover:bg-accent"
          >
            {content.ctaProjects}
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-edge px-6 py-3 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {content.ctaContact}
          </a>

          <a
            href={resume.href}
            download
            className="rounded-lg border border-edge px-6 py-3 font-medium text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {resume.label}
          </a>
        </div>
    </section>
  );
}