import type { ProjectsContent } from "@/types/portfolio";
import ProjectCard from "./ProjectCard";

interface ProjectsProps {
  content: ProjectsContent;
}

export default function Projects({ content }: ProjectsProps) {
  const featuredProjects = content.items.filter(
    (project) => project.caseStudy
  );

  const otherProjects = content.items.filter(
    (project) => !project.caseStudy
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="portfolio-container section-spacing"
    >
      <h2 id="projects-title" className="section-heading">
        {content.title}
      </h2>

      <div className="space-y-6">
        {featuredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            labels={content.labels}
            caseStudyLabels={content.caseStudyLabels}
          />
        ))}
      </div>

      {otherProjects.length > 0 && (
        <div className="mt-12">
          <h3 className="mb-6 text-xl font-semibold text-ink">
            {content.otherProjectsTitle}
          </h3>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                labels={content.labels}
                caseStudyLabels={content.caseStudyLabels}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}