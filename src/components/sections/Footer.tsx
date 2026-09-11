import { useI18n } from '@/i18n';

type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export function Footer() {
  const { t } = useI18n();

  const links: Record<string, LinkItem[]> = {
    [t.footer.product]: [
      { label: t.nav.product, href: '#what' },
      { label: t.nav.why, href: '#why' },
      { label: t.community.label, href: '#communication' },
      { label: 'Desktop', href: '#desktop' },
    ],
    [t.footer.resources]: [
      { label: t.nav.faq, href: '#faq' },
      { label: 'Changelog', href: '#' },
      { label: 'Status', href: '#' },
    ],
    [t.footer.community]: [
      { label: 'GitHub', href: 'https://github.com/Gtnnn12', external: true },
      { label: t.community.joinCommunity, href: 'https://discord.gg/n3c9MuCJrj', external: true },
    ],
  };

  return (
    <footer className="relative border-t border-ink-50/5 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="inline-block">
              <span className="font-display text-xl tracking-tight text-ink-50">VERTEX</span>
            </a>
            <p className="mt-3 text-xs text-ink-500">
              {t.hero.subtitle}
            </p>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <span className="section-label">{category}</span>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-xs text-ink-400 transition-colors hover:text-ink-100"
                    >
                      {item.label}
                      {item.external && (
                        <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-ink-50/5 pt-8 md:flex-row md:items-center">
          <span className="text-xs text-ink-600">
            {t.footer.copyright} {new Date().getFullYear()}
          </span>
          <span className="text-xs text-ink-600">
            {t.footer.builtBy}{' '}
            <a
              href="https://gtnnn12.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-400 transition-colors hover:text-ink-100"
            >
              Gtnn12
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
