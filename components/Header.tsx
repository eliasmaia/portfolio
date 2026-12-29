import type { Language } from "@/types/portfolio";

interface HeaderProps {
  lang: Language;
  onLanguageChange: (language: Language) => void;
}

export default function Header({lang, onLanguageChange,}: HeaderProps) {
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

        <div className="flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => onLanguageChange("pt")}
            aria-pressed={lang === "pt"}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              lang === "pt"
                ? "bg-teal-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            PT
          </button>

          <button
            type="button"
            onClick={() => onLanguageChange("en")}
            aria-pressed={lang === "en"}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              lang === "en"
                ? "bg-teal-500 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}