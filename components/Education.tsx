import type { EducationContent } from "@/types/portfolio";

interface EducationProps {
  content: EducationContent;
}

export default function Education({ content }: EducationProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="portfolio-container section-spacing"
    >
      <h2 id="education-title" className="section-heading">
        {content.title}
      </h2>

      <ul className="divide-y divide-edge">
        {content.items.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-2 py-5 first:pt-0 sm:flex-row sm:justify-between"
          >
            <div>
              <h3 className="font-semibold text-ink">
                {item.institution}
              </h3>

              <p className="mt-1 text-muted">
                {item.qualification}
              </p>
            </div>

            {item.period && (
              <p className="shrink-0 text-sm text-muted">
                {item.period}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}