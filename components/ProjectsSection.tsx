"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Maximize2, X, Info } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useLanguage } from "@/hooks/useLanguage";
import { CONTACT, PROJECTS, type Project, type ProjectCategory } from "@/lib/content";
import { SectionHeader } from "@/components/SectionHeader";

type Filter = "all" | ProjectCategory;

function StatusPill({ project }: { project: Project }) {
  const { t } = useLanguage();
  const live = project.status === "live";
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
        live ? "border-ok/40 text-ok" : "border-yellow-500/40 text-yellow-500"
      }`}
    >
      ● {live ? t("projectLive") : t("projectWip")}
    </span>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span key={tag} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted">
          {tag}
        </span>
      ))}
    </div>
  );
}

function Screenshot({ project, className = "relative" }: { project: Project; className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={`overflow-hidden bg-surface-2 ${className}`}>
      <div className="absolute inset-0 opacity-25" style={{ background: `linear-gradient(135deg, ${project.color}, transparent 65%)` }} />
      {project.image ? (
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center font-mono text-xs text-dim">{t("projectWip")}</span>
      )}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t, language } = useLanguage();
  const text = project.text[language];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-line bg-surface" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-background text-text"
          aria-label={t("projectClose")}
        >
          <X className="h-4 w-4" />
        </button>
        {project.image && <Screenshot project={project} className="relative aspect-[16/9] border-b border-line" />}
        <div className="flex flex-col gap-3 p-6 md:p-7">
          <div className="flex items-center justify-between gap-3">
            <StatusPill project={project} />
            <span className="text-xs text-dim">{text.kind}</span>
          </div>
          <h3 className="text-2xl font-extrabold tracking-tight">{project.name}</h3>
          <p className="text-muted">{text.summary}</p>
          <h4 className="mt-2 text-xs font-semibold uppercase tracking-wider text-dim">{t("projectHighlights")}</h4>
          <ul className="flex flex-col gap-1.5 text-muted">
            {text.highlights.map((h) => (
              <li key={h}><span className="text-accent-soft">→ </span>{h}</li>
            ))}
          </ul>
          <h4 className="mt-2 text-xs font-semibold uppercase tracking-wider text-dim">Stack</h4>
          <Tags tags={project.tags} />
          {text.note && (
            <p className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-muted">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" /> {text.note}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2.5">
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-text px-4 text-sm font-semibold text-background hover:opacity-90">
                {t("projectOpenSite")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <button onClick={onClose} className="inline-flex h-11 items-center rounded-xl border border-line px-4 text-sm font-semibold hover:border-text">
              {t("projectClose")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Project | null>(null);

  const filters: [Filter, string][] = [
    ["all", t("filterAll")],
    ["systems", t("filterSystems")],
    ["sites", t("filterSites")],
  ];
  const list = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="projetos" className="border-t border-line py-20 md:py-24">
      <SectionHeader kicker={t("projectsKicker")} title={t("projectsTitle")} subtitle={t("projectsSubtitle")} />

      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {filters.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            onClick={() => setFilter(key)}
            className={`h-8 rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
              filter === key ? "border-text bg-text text-background" : "border-line text-muted hover:text-text"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((project) => {
          const text = project.text[language];
          const featured = project.featured && filter === "all";
          return (
            <article
              key={project.id}
              tabIndex={0}
              onClick={() => setOpen(project)}
              onKeyDown={(e) => e.key === "Enter" && setOpen(project)}
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all hover:-translate-y-0.5 hover:border-accent/60 ${
                featured ? "md:col-span-2 md:flex-row" : ""
              }`}
            >
              <div className={`relative ${featured ? "aspect-[16/9] md:aspect-auto md:min-h-[320px] md:flex-[1.2] md:border-r" : "aspect-[16/9]"} border-b border-line md:border-b-0`}>
                <Screenshot project={project} className="absolute inset-0" />
                {project.image && (
                  <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {t("projectViewDetails")} <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className={`flex flex-1 flex-col gap-3 p-5 md:p-6 ${featured ? "" : "border-t border-line md:border-t-0"}`}>
                <div className="flex items-center justify-between gap-3">
                  <StatusPill project={project} />
                  <span className="text-xs text-dim">{featured ? t("projectFeatured") : text.kind}</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight">{project.name}</h3>
                <p className="text-sm text-muted">{text.summary}</p>
                {featured && (
                  <ul className="flex flex-col gap-1.5 text-sm text-muted">
                    {text.highlights.map((h) => (
                      <li key={h}><span className="text-accent-soft">→ </span>{h}</li>
                    ))}
                  </ul>
                )}
                <Tags tags={project.tags} />
                <div className="mt-auto flex items-center gap-4 pt-1 text-sm font-semibold">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-accent-soft hover:underline"
                    >
                      {t("projectViewSite")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-medium text-dim">{t("projectComingSoon")}</span>
                  )}
                  <span className="ml-auto font-medium text-muted">{t("projectDetails")} →</span>
                </div>
              </div>
            </article>
          );
        })}

        <a
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-line px-6 py-5 text-sm text-muted transition-colors hover:border-accent hover:text-text md:col-span-2"
        >
          <span className="flex items-center gap-2 font-semibold text-text">
            <FaGithub className="h-5 w-5" aria-hidden="true" /> {t("githubMoreTitle")}
          </span>
          <span className="flex items-center gap-1">{t("githubMoreDesc")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
        </a>
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
