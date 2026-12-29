
import type { HighlightsContent } from "@/types/portfolio";

interface HighlightsProps {
  content: HighlightsContent;
}

export default function Highlights({
  content,
}: HighlightsProps) {
  return (
    <section
      id="highlights"
      className="border-t border-slate-800 bg-slate-900/10 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="text-3xl font-bold sm:text-4xl">
          {content.title}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {content.items.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-6 transition-colors hover:border-slate-700"
            >
              <h3 className="text-xl font-bold text-teal-400">
                {item.title}
              </h3>

              <p className="mt-3 leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-950 p-6">

          <h3 className="mb-4 text-lg font-semibold text-slate-200">
            {content.languagesTitle}
          </h3>

          <div className="flex flex-wrap gap-4">
            {content.languages.map((language, index) => (
              <div
                key={`${language.name}-${index}`}
                className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2"
              >
                <span className="font-semibold text-teal-400">
                  {language.name}:
                </span>

                <span className="text-sm text-slate-300">
                  {language.level}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
