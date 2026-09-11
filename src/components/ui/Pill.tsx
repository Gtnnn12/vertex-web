interface Props {
  label: string;
  tone?: 'neutral' | 'muted';
}

export function Pill({ label, tone = 'neutral' }: Props) {
  const palette =
    tone === 'muted'
      ? 'border-ink-700 text-ink-400'
      : 'border-ink-50/10 text-ink-300';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border ${palette} bg-ink-900/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]`}
    >
      <span className="h-1 w-1 rounded-full bg-ink-50/60" />
      {label}
    </span>
  );
}
