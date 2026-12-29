
import Link from "next/link";
import type { Language } from "@/types/portfolio";

interface HeaderProps {
  lang: Language;
}

export default function Header({ lang }: HeaderProps) {
  return (
    <header className="border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        <a
          href="#home"
          className="text-xl font-bold tracking-tight"
        >
          Elias Moraes
          <span className="text-teal-400">.dev</span>
        </a>

        <nav className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 p-1">

          <Link
            href="/pt"
            hrefLang="pt-BR"
            lang="pt-BR"
            aria-label="Português"
            aria-current={lang === "pt" ? "page" : undefined}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              lang === "pt"
                ? "bg-teal-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            PT
          </Link>

          <Link
            href="/en"
            hrefLang="en"
            lang="en"
            aria-label="English"
            aria-current={lang === "en" ? "page" : undefined}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              lang === "en"
                ? "bg-teal-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            EN
          </Link>

        </nav>
      </div>
    </header>
  );
}
