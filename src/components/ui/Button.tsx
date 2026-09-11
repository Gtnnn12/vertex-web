interface Props {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'ghost';
  href?: string;
}

const sizeMap = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-6 text-base',
} as const;

export function Button({
  children,
  size = 'md',
  variant = 'primary',
  href,
}: Props) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]';
  const variants = {
    primary:
      'bg-ink-0 text-ink-950 hover:bg-ink-100 hover:shadow-[0_10px_30px_rgba(255,255,255,0.08)]',
    ghost:
      'border border-ink-50/10 text-ink-100 hover:border-ink-50/30 hover:bg-ink-50/[0.03]',
  } as const;

  const Component = href ? 'a' : 'button';

  return (
    <Component
      {...(href ? { href } : {})}
      className={`${base} ${sizeMap[size]} ${variants[variant]}`}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      )}
    </Component>
  );
}
