
import type { ServicesContent } from "@/types/portfolio";

interface ServicesProps {
  content: ServicesContent;
}

export default function Services({
  content,
}: ServicesProps) {
  return (
    <section
      id="services"
      className="border-t border-slate-800 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="text-3xl font-bold sm:text-4xl">
          {content.title}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((service, index) => (
            <article
              key={`${service.title}-${index}`}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-xl font-bold">
                {service.title}
              </h3>

              <p className="mt-3 leading-relaxed text-slate-400">
                {service.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
