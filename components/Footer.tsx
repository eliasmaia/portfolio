import type {
  FooterContent,
  ResumeContent,
} from "@/types/portfolio";

interface FooterProps {
  content: FooterContent;
  resume: ResumeContent;
}

export default function Footer({
  content,
  resume,
}: FooterProps) {
  return (
    <footer id="contact" className="border-t border-edge">
      <div className="portfolio-container section-spacing">
        <h2 className="section-heading">
          {content.contactLabel}
        </h2>

        <p className="max-w-2xl leading-relaxed text-muted">
          {content.contactText}
        </p>

        <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
          <a
            href={`mailto:${content.email}`}
            className="text-accent hover:underline"
          >
            {content.emailLabel}
          </a>

          <a
            href={content.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            LinkedIn
          </a>

          <a
            href={content.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            GitHub
          </a>

          <a
            href={resume.href}
            download
            className="text-accent hover:underline"
          >
            {resume.label}
          </a>
        </div>

        <div className="mt-10 border-t border-edge pt-6">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Elias Moraes. {content.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}