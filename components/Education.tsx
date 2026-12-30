
import type { EducationContent } from "@/types/portfolio";

interface EducationProps {
  content: EducationContent;
}

export default function Education({content,}: EducationProps) {
  return (
    <section
      id="education"
      className="border-t border-slate-800 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="text-3xl font-bold sm:text-4xl">
          {content.title}
        </h2>

        <ul className="mt-10 divide-y divide-slate-800">
          {content.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 py-6 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold">
                  {item.institution}
                </h3>

                <p className="mt-1 text-slate-400">
                  {item.qualification}
                </p>
              </div>

              {item.period && (
                <span className="text-sm text-teal-400">
                  {item.period}
                </span>
              )}

            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
