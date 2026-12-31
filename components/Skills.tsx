import type { SkillsContent } from "@/types/portfolio";

interface SkillsProps {
  content: SkillsContent;
}

export default function Skills({ content }: SkillsProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="portfolio-container section-spacing"
    >
      <h2 id="skills-title" className="section-heading">
        {content.title}
      </h2>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {content.categories.map((category) => (
          <div key={category.name} className="border-t border-edge pt-4">
            <h3 className="mb-4 text-lg font-semibold text-ink">
              {category.name}
            </h3>

            <ul className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li key={item} className="rounded-md border border-edge bg-surface px-3 py-1.5 text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}