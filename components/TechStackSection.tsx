"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { STACK } from "@/lib/content";
import { SectionHeader } from "@/components/SectionHeader";

export function TechStackSection() {
  const { t } = useLanguage();
  return (
    <section id="stack" className="border-t border-line py-20 md:py-24">
      <SectionHeader kicker={t("stackKicker")} title={t("stackTitle")} subtitle={t("stackSubtitle")} />
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {STACK.map(({ group, items }) => (
          <div key={group} className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="mb-3 text-[13px] font-semibold text-dim">{group === "data" ? t("stackData") : group}</h3>
            <div className="flex flex-wrap gap-1.5">
              {items.map(({ name, main }) => (
                <span
                  key={name}
                  className={`rounded-lg border px-2.5 py-1 text-[13px] font-medium ${
                    main ? "border-accent/40 bg-accent-bg text-accent-soft" : "border-line bg-surface-2"
                  }`}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3.5 flex items-center gap-2 text-[13px] text-dim">
        <span className="h-3 w-3 rounded-[3px] border border-accent bg-accent-bg" aria-hidden="true" />
        {t("stackLegend")}
      </p>
    </section>
  );
}
