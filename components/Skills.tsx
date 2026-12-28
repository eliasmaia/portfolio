import type { SkillsContent } from "@/types/portfolio";

interface SkillsProp {
    content: SkillsContent;
}

export default function Skills({ content }: SkillsProp) {
  return (
    <section
        id="skills"
        className="border-t border-slate-800 bg-slate-900/20 px-6 py-20"
        >
        <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold sm:text-4xl">
            {content.title}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
            {content.categories.map((category, idx) => (
                <div
                key={`${category.name}-${idx}`}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-6 transition-colors hover:border-slate-700"
                >
                <h3 className="text-lg font-semibold text-teal-400">
                    {category.name}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((tech, tIdx) => (
                    <span
                        key={`${tech}-${tIdx}`}
                        className="rounded-md border border-slate-800 bg-slate-900 px-3 py-1.5 text-sm font-medium text-slate-200"
                    >
                        {tech}
                    </span>
                    ))}
                </div>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
}