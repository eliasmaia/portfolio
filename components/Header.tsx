
import Link from "next/link";
import type { HeaderContent, Language } from "@/types/portfolio";

interface HeaderProps {
  lang: Language;
  content: HeaderContent
}

export default function Header({ lang, content }: HeaderProps) {
  const navigation = [
    { href: "#about", label: content.about },
    { href: "#experience", label: content.experience },
    { href: "#projects", label: content.projects },
    { href: "#contact", label: content.contact },
  ]
  return (
    <header className="border-b border-edge/60 bg-canvas/95 backdrop-blur lg:sticky lg:top-0 lg:z-50">
      <div className="portfolio-container flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center justify-between gap-6">
          <a
            href="#home"
            className="font-semibold text-ink hover:text-accent"
          >
            Elias Moraes
          </a>

          <nav
            aria-label={content.languageLabel}
            className="flex gap-2 text-sm"
          >
            <Link
              href="/pt"
              hrefLang="pt-BR"
              lang="pt-BR"
              aria-label="Português (PT)"
              aria-current={lang === "pt" ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 ${
                lang === "pt"
                  ? "bg-accent text-canvas"
                  : "text-muted hover:text-accent"
              }`}
            >
              PT
            </Link>

            <Link
              href="/en"
              hrefLang="en"
              lang="en"
              aria-label="English (EN)"
              aria-current={lang === "en" ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 ${
                lang === "en"
                  ? "bg-accent text-canvas"
                  : "text-muted hover:text-accent"
              }`}
            >
              EN
            </Link>
          </nav>
        </div>
            <nav aria-label={content.navigationLabel}>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-muted transition-colors hover:text-accent">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
        </div>
    </header>
  );
}
