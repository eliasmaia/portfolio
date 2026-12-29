
import type { FooterContent } from "@/types/portfolio";

interface FooterProps {
  content: FooterContent;
}

export default function Footer({
  content,
}: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-slate-800 bg-slate-950 py-8 text-slate-400"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {content.rights}
          </p>

          <div className="flex items-center gap-3 text-sm font-medium">

            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {content.contactLabel}
            </span>

            {content.email && (
              <a
                href={`mailto:${content.email}`}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-slate-300 transition-colors hover:border-teal-500/50 hover:bg-slate-800 hover:text-teal-400"
              >
                {content.emailLabel}
              </a>
            )}

            {content.linkedin && (
              <a
                href={content.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-slate-300 transition-colors hover:border-teal-500/50 hover:bg-slate-800 hover:text-teal-400"
              >
                LinkedIn ↗
              </a>
            )}

            {content.github && (
              <a
                href={content.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-slate-300 transition-colors hover:border-teal-500/50 hover:bg-slate-800 hover:text-teal-400"
              >
                GitHub ↗
              </a>
            )}

          </div>
        </div>
      </div>
    </footer>
  );
}
