export interface FaqEntry {
  id: string;
  q_en: string;
  q_es: string;
  a_en: string;
  a_es: string;
}

/**
 * Single source of truth for the AI support widget. The backend mirrors this
 * bank verbatim (vertex/packages/server/src/routes/webChat.ts) so the Gemini
 * system prompt is grounded in exactly these answers — anything else gets the
 * fixed deflect-to-/support reply. Keep both copies in sync.
 */
export const faq: FaqEntry[] = [
  {
    id: 'what-is-vertex',
    q_en: 'What is Vertex?',
    q_es: '¿Qué es Vertex?',
    a_en: 'Vertex is a real-time communication app: voice, 4K video and screen sharing. It is open source and created by Gtnnn12.',
    a_es: 'Vertex es una app de comunicación en tiempo real: voz, vídeo 4K y screen sharing. Es open source y la crea Gtnnn12.',
  },
  {
    id: 'netrex-price',
    q_en: 'How much does Netrex cost?',
    q_es: '¿Cuánto cuesta Netrex?',
    a_en: 'Netrex costs €4.99/month, €20 per 6 months or €40 per year, sold through Gumroad.',
    a_es: 'Netrex cuesta 4,99 €/mes, 20 € cada 6 meses o 40 € al año, y se compra vía Gumroad.',
  },
  {
    id: 'netrex-includes',
    q_en: 'What does Netrex include?',
    q_es: '¿Qué incluye Netrex?',
    a_en: 'Netrex includes exclusive themes and effects, a badge, priority support and early access.',
    a_es: 'Netrex incluye temas y efectos exclusivos, insignia, soporte prioritario y acceso anticipado.',
  },
  {
    id: 'beta-when',
    q_en: 'When does the beta launch?',
    q_es: '¿Cuándo sale la beta?',
    a_en: 'The beta arrives in 2026, Windows first. It will be announced in the Updates section of this page.',
    a_es: 'La beta llega en 2026, primero en Windows. Se anunciará en la sección Updates de esta página.',
  },
  {
    id: 'join-beta',
    q_en: 'How do I join the beta?',
    q_es: '¿Cómo me uno a la beta?',
    a_en: 'Right here: create your account, follow the Updates section and we will notify you through this site.',
    a_es: 'Aquí mismo: crea tu cuenta, sigue la sección Updates y te avisaremos por la web.',
  },
  {
    id: 'vertex-free',
    q_en: 'Is Vertex free?',
    q_es: '¿Es gratis Vertex?',
    a_en: 'Yes — the core of Vertex is free. Netrex is an optional add-on.',
    a_es: 'Sí — lo esencial de Vertex es gratis. Netrex es un extra opcional.',
  },
  {
    id: 'report-bug',
    q_en: 'How do I report a bug?',
    q_es: '¿Cómo reporto un bug?',
    a_en: 'Use the support form on this page (the /support section, "bug" category) — I read every message personally.',
    a_es: 'Usa el formulario de soporte de esta página (sección /support, categoría "bug"); lo leo personalmente.',
  },
  {
    id: 'refund',
    q_en: 'Can I get a refund on Netrex?',
    q_es: '¿Puedo reembolsar Netrex?',
    a_en: 'Yes, within 14 days. Manage it yourself at gumroad.com/library with the email you used to buy.',
    a_es: 'Sí, dentro de 14 días. Gestiónalo tú mismo en gumroad.com/library con el email de compra.',
  },
  {
    id: 'mobile',
    q_en: 'Will there be a mobile version?',
    q_es: '¿Habrá versión móvil?',
    a_en: 'A mobile version is planned, with no date yet. It will be announced in Updates.',
    a_es: 'La versión móvil está prevista, sin fecha todavía. Se anunciará en Updates.',
  },
  {
    id: 'who-makes',
    q_en: 'Who makes Vertex?',
    q_es: '¿Quién hace Vertex?',
    a_en: 'Vertex is made by Gtnnn12, an indie developer (gtnnn12.github.io).',
    a_es: 'Vertex lo hace Gtnnn12, desarrollador indie (gtnnn12.github.io).',
  },
];

/** Suggestion chips shown above the input when the panel opens. */
export const suggestedFaqIds = [
  'what-is-vertex',
  'netrex-price',
  'beta-when',
  'report-bug',
  'vertex-free',
] as const;
