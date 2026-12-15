"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line py-8 text-[13px] text-dim">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6">
        <span>© {new Date().getFullYear()} Kaio Freire</span>
        <span>{t("footerBuilt")}</span>
      </div>
    </footer>
  );
}
