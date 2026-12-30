
import type { AboutContent } from "@/types/portfolio";

interface AboutProps {
  content: AboutContent;
}

export default function About({ content }: AboutProps) {
  return (
    <section
      id="about"
      className="border-t border-slate-800 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="text-3xl font-bold sm:text-4xl">
          {content.title}
        </h2>

        <div className="mt-8 max-w-3xl space-y-5">
          {content.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-lg leading-relaxed text-slate-400"
            >
              {paragraph}
            </p>
          ))}
        </div>

      </div>
    </section>
  );
}
