"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { CommandPalette } from "@/components/CommandPalette";

const SECTIONS = [
  { id: "projetos", key: "navProjects" },
  { id: "experiencia", key: "navExperience" },
  { id: "stack", key: "navStack" },
  { id: "sobre", key: "navAbout" },
  { id: "contato", key: "navContact" },
] as const;

export function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("");
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  // Destaca no menu a seção visível.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Ctrl/⌘ + K abre a busca rápida.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const iconBtn =
    "inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 text-xs font-medium text-text transition-colors hover:border-accent";

  return (
    <>
      <header className="fixed top-0 z-40 w-full border-b border-line bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-bold" aria-label="Kaio Freire">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-xs font-extrabold text-white">KF</span>
            Kaio Freire
          </Link>

          <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Navegação principal">
            {SECTIONS.map(({ id, key }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`transition-colors hover:text-text ${active === id ? "text-text" : "text-muted"}`}
              >
                {t(key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button onClick={() => setCmdOpen(true)} className={iconBtn} aria-label={t("navSearch")} title={`${t("navSearch")} (Ctrl+K)`}>
              <Search className="h-4 w-4" aria-hidden="true" />
              <kbd className="hidden rounded border border-line px-1 font-mono text-[10px] text-dim sm:inline">Ctrl K</kbd>
            </button>
            <button onClick={toggleLanguage} className={iconBtn} aria-label={t("navLanguage")} title={t("navLanguage")}>
              {language === "pt" ? "EN" : "PT"}
            </button>
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={iconBtn}
              aria-label={isDark ? t("navThemeLight") : t("navThemeDark")}
              title={isDark ? t("navThemeLight") : t("navThemeDark")}
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
