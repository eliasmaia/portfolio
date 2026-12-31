import type { ExperienceContent } from "@/types/portfolio";

interface ExperienceProps {
  content: ExperienceContent;
}

export default function Experience({ content }: ExperienceProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="portfolio-container section-spacing"
    >
      <h2 id="experience-title" className="section-heading">
        {content.title}
      </h2>

      <ol className="space-y-12 border-l border-edge">
        {content.items.map((item) => (
          <li
            key={item.id}
            className="relative pl-6 sm:pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-accent"
            />

            <p className="text-sm text-muted">
              {item.period}
            </p>

            <h3 className="mt-2 text-xl font-semibold text-ink">
              {item.company}
            </h3>

            <p className="mt-1 font-medium text-accent">
              {item.role}
            </p>

            <p className="mt-1 text-sm text-muted">
              {item.location}
            </p>

            <p className="mt-4 leading-relaxed text-ink">
              {item.summary}
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {item.achievements.map((achievement) => (
                <li key={achievement}>
                  {achievement}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {item.tech.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-edge bg-surface px-3 py-1 text-xs text-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}