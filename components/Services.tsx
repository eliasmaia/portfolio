
import type { ServicesContent } from "@/types/portfolio";

interface ServicesProps {
  content: ServicesContent;
}

export default function Services({content,}: ServicesProps) {
  return (
    <section 
      id="services" 
      aria-labelledby="service-title"
      className="portfolio-container section-spacing border-t border-slate-800"
    >
        <h2 className="section-heading"> {content.title} </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.items.map((service, index) => (
            <article
              key={`${service.title}-${index}`}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-xl font-bold">
                {service.title}
              </h3>

              <p className="mt-3 leading-relaxed text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
    </section>
  );
}
