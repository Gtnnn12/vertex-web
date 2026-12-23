export interface FaqEntry {
  id: string;
  q_en: string;
  q_es: string;
  a_en: string;
  a_es: string;
}

/**
 * Website support knowledge. The server mirrors this content; unknown or
 * commercial questions must be handed to the real ticket inbox.
 */
export const faq: FaqEntry[] = [
  {
    id: 'what-is-vertex',
    q_en: 'What is Vertex?',
    q_es: '¿Qué es Vertex?',
    a_en: 'Vertex is free to download and use with its basic features. Optional premium subscriptions are available; no premium prices or launch dates are confirmed. Nickname reservations and animated server icons and banners are free.',
    a_es: 'Vertex se puede descargar y utilizar gratis con sus funciones básicas. Las suscripciones premium son opcionales; no hay precios premium ni fechas de lanzamiento confirmados. Reservar un nick es gratis, igual que los iconos y banners animados de servidores.',
  },
  {
    id: 'visual-identity',
    q_en: 'What is Vertex\u2019s current visual identity?',
    q_es: '¿Cuál es la identidad visual actual de Vertex?',
    a_en: 'The current website identity uses a dark plum background, coral accents and five original community characters: Rolo, Mimi, Toto, Nori and Luma. Vertex Support features Luma as its guide. A seasonal Christmas decoration may appear temporarily; it does not change Vertex features.',
    a_es: 'La identidad actual de la web combina un fondo oscuro ciruela, acentos coral y cinco personajes propios: Rolo, Mimi, Toto, Nori y Luma. Luma acompaña a quienes visitan Vertex Support. En temporada puede aparecer una decoración navideña temporal; no cambia las funciones de Vertex.',
  },
  {
    id: 'netrex-price',
    q_en: 'How much does Netrex cost?',
    q_es: '¿Cuánto cuesta Netrex?',
    a_en: 'Premium subscriptions are optional. No premium prices or launch dates have been confirmed. Check official Vertex updates for confirmed information.',
    a_es: 'Las suscripciones premium son opcionales. No se han confirmado precios ni fechas de lanzamiento premium. Consulta las novedades oficiales de Vertex para información confirmada.',
  },
  {
    id: 'server-art-free',
    q_en: 'Are animated server icons and banners free?',
    q_es: '¿Los iconos y banners animados de servidores son gratis?',
    a_en: 'Yes. Animated server icons and banners are free; they do not require VertServer.',
    a_es: 'Sí. Los iconos y banners animados de servidores son gratis; no requieren VertServer.',
  },
  {
    id: 'nickname-free',
    q_en: 'Does reserving a nickname cost anything?',
    q_es: '¿Cuesta algo reservar un nick?',
    a_en: 'No. Reserving a Vertex nickname is free.',
    a_es: 'No. Reservar un nick de Vertex es gratis.',
  },
  {
    id: 'early-reservation-email',
    q_en: 'Can I reserve a nickname without email right now?',
    q_es: '¿Puedo reservar mi nick sin correo por ahora?',
    a_en: 'Early reservations use a username and password. Email verification and email-based recovery are not available yet while Vertex prepares its official domain. Each account receives a one-time recovery code; save it privately. Once email is available, you can link and verify it on the same Vertex account. Features requiring verified email remain restricted.',
    a_es: 'Las reservas anticipadas se hacen con nick y contraseña. La verificación y recuperación por correo aún no están disponibles mientras Vertex prepara su dominio oficial. Cada cuenta recibe un código de recuperación de un solo uso; guárdalo en privado. Cuando el correo esté disponible, podrás vincularlo y verificarlo en la misma cuenta Vertex. Las funciones que requieren correo verificado siguen restringidas.',
  },
  {
    id: 'recovery-code',
    q_en: 'How do I recover my password without email?',
    q_es: '¿Cómo recupero mi contraseña sin correo?',
    a_en: 'Use the one-time recovery code shown when you reserve your username. It can reset the password once. If you are still signed in but lost the code, create a new code in Account → Security. Without access to the account or its unused recovery code, recovery is not available yet.',
    a_es: 'Usa el código de recuperación de un solo uso que aparece al reservar el nick. Permite restablecer la contraseña una vez. Si sigues dentro de tu cuenta pero perdiste el código, crea otro en Cuenta → Seguridad. Sin acceso a la cuenta ni al código sin usar, la recuperación todavía no está disponible.',
  },
  {
    id: 'official-domain',
    q_en: 'When will email verification be available?',
    q_es: '¿Cuándo estará disponible la verificación por correo?',
    a_en: 'Vertex is preparing its official domain and email service. Email verification and email recovery will be announced when ready; no date is confirmed.',
    a_es: 'Vertex está preparando su dominio oficial y el servicio de correo. Anunciaremos la verificación y recuperación por correo cuando estén listas; no hay una fecha confirmada.',
  },
  {
    id: 'netrex-includes',
    q_en: 'What does Netrex include?',
    q_es: '¿Qué incluye Netrex?',
    a_en: 'Netrex benefits are being reviewed. For an account-specific question, contact the team through the support form.',
    a_es: 'Las ventajas de Netrex se están revisando. Para una consulta sobre tu cuenta, contacta con el equipo mediante soporte.',
  },
  {
    id: 'beta-when',
    q_en: 'When does the beta launch?',
    q_es: '¿Cuándo sale la beta?',
    a_en: 'There is no confirmed beta date in the published information. Check Updates for announcements.',
    a_es: 'La información publicada no confirma una fecha de beta. Consulta Updates para ver anuncios.',
  },
  {
    id: 'join-beta',
    q_en: 'How do I join the beta?',
    q_es: '¿Cómo me uno a la beta?',
    a_en: 'You can create your Vertex identity here. Reserving a nickname is free. A username reservation does not itself guarantee beta access or notifications.',
    a_es: 'Puedes crear aquí tu identidad Vertex. Reservar un nick es gratis. La reserva no garantiza por sí sola acceso a la beta ni avisos.',
  },
  {
    id: 'vertex-free',
    q_en: 'Is Vertex free?',
    q_es: '¿Es gratis Vertex?',
    a_en: 'Vertex is free to download and use with its basic features. Premium subscriptions are optional. No premium prices are confirmed.',
    a_es: 'Vertex se puede descargar y utilizar gratis con sus funciones básicas. Las suscripciones premium son opcionales. No hay precios premium confirmados.',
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
    a_en: 'Refund terms depend on the purchase and current provider policy. Contact the team through support; do not share payment details in chat.',
    a_es: 'Las devoluciones dependen de la compra y de las condiciones vigentes del proveedor. Contacta por soporte; no compartas datos de pago en el chat.',
  },
  {
    id: 'mobile',
    q_en: 'Will there be a mobile version?',
    q_es: '¿Habrá versión móvil?',
    a_en: 'I can’t confirm a mobile release or date from the published information. Check Updates for confirmed plans.',
    a_es: 'No puedo confirmar una versión móvil ni una fecha con la información publicada. Consulta Updates para ver planes confirmados.',
  },
  {
    id: 'who-makes',
    q_en: 'Who makes Vertex?',
    q_es: '¿Quién hace Vertex?',
    a_en: 'Vertex is created by Gtnnn12. More information is available from the GitHub link in the site footer.',
    a_es: 'Vertex lo crea Gtnnn12. Encontrarás más información en el enlace de GitHub del pie de página.',
  },
];

/** Suggestion chips shown above the input when the panel opens. */
export const suggestedFaqIds = [
  'what-is-vertex',
  'vertex-free',
  'nickname-free',
  'server-art-free',
] as const;
