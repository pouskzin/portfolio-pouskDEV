"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Download, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/hooks/useLanguage";
import { CONTACT } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xzdnozgz", {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  };

  const row =
    "flex items-center justify-between gap-3 rounded-xl border border-line bg-background px-4 py-3.5 text-sm font-medium transition-colors hover:border-accent";
  const input =
    "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-dim focus:border-accent";

  return (
    <section id="contato" className="border-t border-line py-20 md:py-24">
      <div className="grid gap-10 rounded-3xl border border-line bg-surface bg-[radial-gradient(ellipse_at_top_right,var(--accent-bg),transparent_60%)] p-7 md:grid-cols-2 md:p-12">
        <div>
          <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold leading-[1.1] tracking-[-0.03em]">{t("contactTitle")}</h2>
          <p className="mt-3 text-muted">{t("contactDesc")}</p>

          <div className="mt-7 flex flex-col gap-2.5">
            <button onClick={copyEmail} className={`${row} text-left`}>
              <span className="flex items-center gap-2.5"><Mail className="h-4 w-4" aria-hidden="true" /> {CONTACT.email}</span>
              <span className="flex items-center gap-1 font-mono text-xs text-dim">
                {copied ? t("contactCopied") : <><Copy className="h-3.5 w-3.5" aria-hidden="true" /> {t("contactCopy")}</>}
              </span>
            </button>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
              <span className="flex items-center gap-2.5"><FaLinkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn</span>
              <span className="font-mono text-xs text-dim">/in/kaio-freire ↗</span>
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={row}>
              <span className="flex items-center gap-2.5"><FaGithub className="h-4 w-4" aria-hidden="true" /> GitHub</span>
              <span className="font-mono text-xs text-dim">/pouskzin ↗</span>
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className={row}>
              <span className="flex items-center gap-2.5"><FaWhatsapp className="h-4 w-4" aria-hidden="true" /> WhatsApp</span>
              <span className="font-mono text-xs text-dim">+55 (43) 99126-8002 ↗</span>
            </a>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <a href={CONTACT.cvPt} download className={row}>
                <span>{t("contactCvPt")}</span>
                <Download className="h-4 w-4 text-dim" aria-hidden="true" />
              </a>
              <a href={CONTACT.cvEn} download className={row}>
                <span>{t("contactCvEn")}</span>
                <Download className="h-4 w-4 text-dim" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
          <h3 className="text-sm font-semibold text-dim">{t("contactFormTitle")}</h3>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            {t("contactName")}
            <input name="name" required placeholder={t("contactNamePh")} className={input} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            {t("contactEmail")}
            <input name="email" type="email" required placeholder={t("contactEmailPh")} className={input} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            {t("contactMessage")}
            <textarea name="message" required rows={5} placeholder={t("contactMessagePh")} className={`${input} resize-none`} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-text px-5 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? t("contactSending") : t("contactSend")} <Send className="h-4 w-4" aria-hidden="true" />
          </button>
          {status === "sent" && <p className="text-sm text-ok" role="status">{t("contactSent")}</p>}
          {status === "error" && (
            <p className="flex items-center gap-1 text-sm text-red-500" role="alert">
              {t("contactError")} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
