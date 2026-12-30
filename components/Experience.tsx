
import type { ExperienceContent } from "@/types/portfolio";

interface ExperienceProps {
  content: ExperienceContent;
}

export default function Experience({content,}: ExperienceProps) {
  return (
    <section
      id="experience"
      className="border-t border-slate-800 bg-slate-900/20 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="text-3xl font-bold sm:text-4xl">
          {content.title}
        </h2>

        <ol className="mt-12 ml-2 space-y-12 border-l border-slate-700">
          {content.items.map((item) => (
            <li
              key={item.id}
              className="relative pl-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[6px] top-2 h-3 w-3 rounded-full bg-teal-400"
              />

              <p className="text-sm text-slate-400">
                {item.period} · {item.location}
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                {item.company}
              </h3>

              <p className="mt-1 font-medium text-teal-400">
                {item.role}
              </p>

              <p className="mt-4 text-slate-300">
                {item.summary}
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-400">
                {item.achievements.map((achievement) => (
                  <li key={achievement}>
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
