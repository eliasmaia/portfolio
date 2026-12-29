
import type { ProjectsContent } from "@/types/portfolio";
import ProjectCard from "@/components/ProjectCard";

interface ProjectsProps {
  content: ProjectsContent;
}

export default function Projects({content,}: ProjectsProps) {
  return (
    <section
      id="projects"
      className="border-t border-slate-800 bg-slate-900/40 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">

        <h2 className="text-3xl font-bold sm:text-4xl">
          {content.title}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {content.items.map((project) => (
            <ProjectCard key={project.id} project={project} labels={content.labels}/>
          ))}

        </div>

      </div>
    </section>
  );
}
