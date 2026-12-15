"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  const { t } = useLanguage();
  const facts: [string, string][] = [
    [t("factLooking"), t("factLookingValue")],
    [t("factArea"), "Back-End · Full-Stack"],
    [t("factModel"), t("factModelValue")],
    [t("factLanguages"), t("factLanguagesValue")],
    [t("factGraduation"), t("factGraduationValue")],
  ];

  return (
    <section id="sobre" className="border-t border-line py-20 md:py-24">
      <SectionHeader kicker={t("aboutKicker")} title={t("aboutTitle")} />
      <div className="grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-muted">
          <p>
            {t("aboutP1a")}<b className="text-text">{t("aboutP1b")}</b>{t("aboutP1c")}
            <b className="text-text">{t("aboutP1d")}</b>{t("aboutP1e")}
          </p>
          <p>
            {t("aboutP2a")}<b className="text-text">{t("aboutP2b")}</b>{t("aboutP2c")}
            <b className="text-text">SempreSobra</b>{t("aboutP2d")}
          </p>
          <p>{t("aboutP3")}</p>
        </div>
        <dl className="rounded-2xl border border-line bg-surface">
          {facts.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-line px-5 py-3.5 text-sm last:border-b-0">
              <dt className="text-dim">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
