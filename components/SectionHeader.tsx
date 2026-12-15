export function SectionHeader({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-9">
      <div className="font-mono text-xs font-medium text-accent-soft">{kicker}</div>
      <h2 className="mt-1.5 text-[clamp(28px,3.4vw,38px)] font-extrabold tracking-[-0.025em]">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
    </div>
  );
}
