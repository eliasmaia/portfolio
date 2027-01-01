
import type { AboutContent } from "@/types/portfolio";

interface AboutProps {
  content: AboutContent;
}

export default function About({ content }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="portfolio-container section-spacing"
    >
      <h2 className="section-heading">
        {content.title}
      </h2>

      <div className="max-w-3xl space-y-5">
        {content.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-lg leading-relaxed text-muted"
          >
            {paragraph}
          </p>
        ))}
      </div>

    </section>
  );
}
