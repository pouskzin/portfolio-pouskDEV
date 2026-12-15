"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/hooks/useLanguage";
import { CONTACT } from "@/lib/content";

interface Command {
  label: string;
  hint: string;
  run: () => void;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, toggleLanguage } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Command[] = useMemo(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const open = (url: string) => () => window.open(url, "_blank", "noopener");
    return [
      { label: t("cmdProjects"), hint: "↵", run: go("projetos") },
      { label: t("cmdExperience"), hint: "↵", run: go("experiencia") },
      { label: t("navStack"), hint: "↵", run: go("stack") },
      { label: t("navAbout"), hint: "↵", run: go("sobre") },
      { label: t("navContact"), hint: "↵", run: go("contato") },
      { label: t("cmdCvPt"), hint: "PDF", run: open(CONTACT.cvPt) },
      { label: t("cmdCvEn"), hint: "PDF", run: open(CONTACT.cvEn) },
      { label: t("cmdCopyEmail"), hint: "⧉", run: () => navigator.clipboard?.writeText(CONTACT.email) },
      { label: "GitHub", hint: "↗", run: open(CONTACT.github) },
      { label: "LinkedIn", hint: "↗", run: open(CONTACT.linkedin) },
      { label: t("cmdTheme"), hint: "☾", run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark") },
      { label: t("cmdLanguage"), hint: "⇄", run: toggleLanguage },
    ];
  }, [t, toggleLanguage, setTheme, resolvedTheme]);

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  if (!open) return null;

  const run = (c?: Command) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    }
    if (e.key === "Enter") run(results[selected]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[14vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t("navSearch")}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("cmdPlaceholder")}
          className="w-full border-b border-line bg-transparent px-5 py-4 text-[15px] text-text outline-none placeholder:text-dim"
          aria-label={t("cmdPlaceholder")}
        />
        <ul className="max-h-80 overflow-auto p-1.5" role="listbox">
          {results.length === 0 && <li className="px-3 py-3 text-sm text-dim">{t("cmdEmpty")}</li>}
          {results.map((c, i) => (
            <li
              key={c.label}
              role="option"
              aria-selected={i === selected}
              onMouseEnter={() => setSelected(i)}
              onClick={() => run(c)}
              className={`flex cursor-pointer justify-between rounded-lg px-3 py-2.5 text-sm ${i === selected ? "bg-surface-2" : ""}`}
            >
              {c.label}
              <span className="font-mono text-xs text-dim">{c.hint}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
