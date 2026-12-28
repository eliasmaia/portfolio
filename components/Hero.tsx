import type { HeroContent } from "@/types/portfolio";

interface HeroProps {
  content: HeroContent;
}

export default function Hero({ content }: HeroProps) {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 py-20"
    >
      <div className="max-w-4xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
          {content.role}
        </p>

        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          {content.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          {content.subtext}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-teal-500 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-teal-400"
          >
            {content.ctaProjects}
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white transition-colors hover:border-teal-500 hover:text-teal-400"
          >
            {content.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}