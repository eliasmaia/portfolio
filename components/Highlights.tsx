import type { HighlightsContent } from "@/types/portfolio";

interface HighlightsProps {
  content: HighlightsContent;
}

export default function Highlights({ content }: HighlightsProps) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className="portfolio-container section-spacing"
    >
      <h2 id="highlights-title" className="section-heading">
        {content.title}
      </h2>

      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          {content.items.map((item) => (
            <div key={item.title}>
              <h3 className="font-semibold text-ink">
                {item.title}
              </h3>

              <p className="mt-2 leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-edge bg-surface p-6">
          <h3 className="mb-4 text-lg font-semibold text-ink">
            {content.languagesTitle}
          </h3>

          <dl className="divide-y divide-edge">
            {content.languages.map((language) => (
              <div key={language.name} className="py-3 first:pt-0 last:pb-0">
                <dt className="font-medium text-ink">
                  {language.name}
                </dt>

                <dd className="mt-1 text-sm text-muted">
                  {language.level}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}