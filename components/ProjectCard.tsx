
import type {
  Project,
  ProjectLinkLabels,
  ProjectCaseStudyLabels,
} from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  labels: ProjectLinkLabels;
  caseStudyLabels: ProjectCaseStudyLabels;
}

export default function ProjectCard({
  project,
  labels,
  caseStudyLabels,
}: ProjectCardProps) {
  const caseStudy = project.caseStudy;
  const Title = caseStudy ? "h3" : "h4";

  return (
    <article
      aria-labelledby={`project-${project.id}-title`}
      className={`flex h-full flex-col rounded-xl border bg-surface ${
        caseStudy
          ? "border-accent/30 p-6 sm:p-8"
          : "border-edge p-5"
      }`}
    >
      <p className="text-sm font-medium text-accent">
        {project.category}
      </p>

      <Title
        id={`project-${project.id}-title`}
        className={`mt-2 font-semibold text-ink ${
          caseStudy ? "text-2xl" : "text-xl"
        }`}
      >
        {project.title}
      </Title>

      <p className="mt-3 leading-relaxed text-muted">
        {project.description}
      </p>

      {caseStudy && (
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="mb-2 font-semibold text-ink">
              {caseStudyLabels.problem}
            </h4>

            <p className="leading-relaxed text-muted">
              {caseStudy.problem}
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-ink">
              {caseStudyLabels.architecture}
            </h4>

            <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {caseStudy.flow.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-lg border border-edge bg-canvas p-3 text-sm text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-accent"
                  >
                    {index + 1}
                  </span>

                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="mb-2 font-semibold text-ink">
              {caseStudyLabels.decisions}
            </h4>

            <ul className="list-disc space-y-2 pl-5 text-muted">
              {caseStudy.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((technology) => (
          <li
            key={technology}
            className="rounded-md border border-edge px-3 py-1 text-xs text-muted"
          >
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-6 text-sm font-medium">
        {project.linkGithub && (
          <a
            href={project.linkGithub}
            target="_blank"
            aria-label={`${labels.sourceCode} — ${project.title}`}
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 py-2 text-canvas transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {labels.sourceCode}
          </a>
        )}

        {project.linkLive && (
          <a
            href={project.linkLive}
            target="_blank"
            aria-label={`${project.liveLabel ?? labels.liveDemo} — ${project.title}`}
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-accent/40 px-4 py-2 text-accent transition-colors hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {project.liveLabel ?? labels.liveDemo}
          </a>
        )}
      </div>
    </article>
  );
}
