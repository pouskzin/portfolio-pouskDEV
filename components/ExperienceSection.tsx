"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { EDUCATION, WORK, type TimelineItem } from "@/lib/content";
import { SectionHeader } from "@/components/SectionHeader";

function Timeline({ items }: { items: TimelineItem[] }) {
  const { language } = useLanguage();
  return (
    <ol>
      {items.map((item) => {
        const x = item.text[language];
        return (
          <li key={x.title} className="relative border-l border-line pb-7 pl-6 last:pb-0">
            <span
              className={`absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full border-2 ${
                item.current ? "border-accent bg-accent" : "border-line bg-background"
              }`}
              aria-hidden="true"
            />
            <div className="font-mono text-xs text-dim">{x.date}</div>
            <h4 className="mt-0.5 font-bold">{x.title}</h4>
            <div className="text-sm font-medium text-accent-soft">{x.org}</div>
            <p className="mt-1.5 text-sm text-muted">{x.desc}</p>
          </li>
        );
      })}
    </ol>
  );
}

export function ExperienceSection() {
  const { t } = useLanguage();
  return (
    <section id="experiencia" className="border-t border-line py-20 md:py-24">
      <SectionHeader kicker={t("expKicker")} title={t("expTitle")} />
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-dim">{t("expWork")}</h3>
          <Timeline items={WORK} />
        </div>
        <div>
          <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-dim">{t("expEducation")}</h3>
          <Timeline items={EDUCATION} />
        </div>
      </div>
    </section>
  );
}
