"use client";

import { ArrowRight, Download, MapPin, GraduationCap, Globe } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "@/hooks/useLanguage";
import { CONTACT } from "@/lib/content";

export function HeroSection() {
  const { t, language } = useLanguage();
  const btn =
    "inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold transition-colors hover:border-text";

  return (
    <section className="pb-16 pt-20 md:pt-24">
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-2.5 pr-3.5 text-[13px] text-muted">
        <span className="h-2 w-2 rounded-full bg-ok shadow-[0_0_0_4px_color-mix(in_srgb,var(--ok)_20%,transparent)]" aria-hidden="true" />
        {t("heroStatus")}
      </span>

      <h1 className="mb-5 mt-6 text-[clamp(40px,6vw,68px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
        {t("heroTitle1")}
        <br />
        {t("heroTitle2")}
        <span className="text-accent-soft">{t("heroTitleHighlight")}</span>
      </h1>

      <p className="max-w-2xl text-[17px] leading-relaxed text-muted md:text-lg">
        {t("heroLeadA")}
        <b className="font-semibold text-text">Kaio Freire</b>
        {t("heroLeadB")}
        <b className="font-semibold text-text">Node.js {language === "pt" ? "e" : "and"} Java/Spring Boot</b>
        {t("heroLeadC")}
        <b className="font-semibold text-text">Next.js {language === "pt" ? "e" : "and"} React</b>
        {t("heroLeadD")}
        <b className="font-semibold text-text">{t("heroLeadE")}</b>
        {t("heroLeadF")}
      </p>

      <div className="mt-8 flex flex-wrap gap-2.5">
        <a href="#projetos" className={`${btn} border-text bg-text text-background hover:opacity-90`}>
          {t("heroCtaProjects")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href={CONTACT.cvPt} download className={btn}>
          <Download className="h-4 w-4" aria-hidden="true" /> {t("heroCvPt")}
        </a>
        <a href={CONTACT.cvEn} download className={btn}>
          <Download className="h-4 w-4" aria-hidden="true" /> {t("heroCvEn")}
        </a>
        <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={btn}>
          <FaGithub className="h-4 w-4" aria-hidden="true" /> GitHub
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
          <FaLinkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-dim">
        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden="true" /> {t("heroLocation")}</span>
        <span className="flex items-center gap-1.5"><GraduationCap className="h-4 w-4" aria-hidden="true" /> {t("heroEducation")}</span>
        <span className="flex items-center gap-1.5"><Globe className="h-4 w-4" aria-hidden="true" /> {t("heroEnglish")}</span>
      </div>

      <div className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-4">
        {[
          ["7", t("stat1")],
          ["3", t("stat2")],
          ["TS · Java", t("stat3")],
          ["2021", t("stat4")],
        ].map(([value, label], i) => (
          <div key={label} className={`border-line p-5 md:p-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} md:border-r md:last:border-r-0`}>
            <b className="block text-3xl font-extrabold tracking-tight">{value}</b>
            <span className="text-[13px] text-dim">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
