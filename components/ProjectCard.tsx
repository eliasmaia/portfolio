
import type { Project, ProjectLinkLabels } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  labels: ProjectLinkLabels;
}

export default function ProjectCard({project,labels,}: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-950 p-6 transition-colors hover:border-slate-700">

      <p className="text-sm font-medium text-teal-400">
        {project.category}
      </p>

      <h3 className="mt-2 text-2xl font-bold">
        {project.title}
      </h3>

      <p className="mt-4 leading-relaxed text-slate-400">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>

      {(project.linkLive || project.linkGithub) && (
        <div className="mt-6 flex flex-wrap gap-4">

          {project.linkLive && (
            <a
              href={project.linkLive}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal-400 transition-colors hover:text-teal-300"
            >
              {project.liveLabel ?? labels.liveDemo } ↗
            </a>
          )}

          {project.linkGithub && (
            <a
              href={project.linkGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              {labels.sourceCode} ↗
            </a>
          )}

        </div>
      )}

    </article>
  );
}
