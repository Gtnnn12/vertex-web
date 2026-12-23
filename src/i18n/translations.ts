export type Language = 'en' | 'es';

export const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

type TranslationKeys = {
  landing: {
    menuOpen: string; menuClose: string; product: string; communities: string; questions: string;
    eyebrow: string; title: string; subtitle: string; reserve: string; signIn: string; scroll: string;
    previewTag: string; previewTitle: string; previewChannel: string; spacesYou: string; channels: string; messagePlaceholder: string; messageOne: string; messageTwo: string; messageThree: string; previewFoot: string;
    storyLabel: string; storyTitle: string; storyBody: string; textLabel: string; spacesLabel: string; voiceLabel: string;
    connectionLabel: string; connectionTitle: string; connectionBody: string; voiceReady: string; videoLater: string;
    finalLabel: string; finalTitle: string; finalBody: string; finalCta: string; legalNote: string;
  };
  nav: {
    product: string;
    why: string;
    faq: string;
    updates: string;
    download: string;
    inDevelopment: string;
  };
  hero: {
    status: string;
    title: string;
    subtitle: string;
    download: string;
    github: string;
    community: string;
    scroll: string;
  };
  what: {
    label: string;
    title: string;
    description: string;
    description2: string;
    builtAround: string;
    pillars: string[];
  };
  why: {
    label: string;
    title: string;
    subtitle: string;
    reasons: {
      title: string;
      description: string;
      tag: string;
    }[];
  };
  communication: {
    label: string;
    title: string;
    subtitle: string;
    cta: string;
    voice: {
      label: string;
      status: string;
      description: string;
      specs: string[];
    };
    video: {
      label: string;
      status: string;
      description: string;
      specs: string[];
    };
    screen: {
      label: string;
      status: string;
      description: string;
      specs: string[];
    };
  };
  screenSharing: {
    label: string;
    title: string;
    subtitle: string;
    source: string;
    display: string;
    window: string;
    application: string;
    resolution: string;
    frameRate: string;
    systemAudio: string;
    enabled: string;
    disabled: string;
    whereSupported: string;
    startSharing: string;
  };
  customize: {
    label: string;
    title: string;
    subtitle: string;
    comingLater: string;
  };
  desktop: {
    label: string;
    title: string;
    description: string;
    windows: string;
    windowsStatus: string;
    macos: string;
    macosStatus: string;
    linux: string;
    linuxStatus: string;
    electron: string;
    systemAudio: string;
    systemAudioDesc: string;
    nativePerformance: string;
    nativePerformanceDesc: string;
  };
  openSource: {
    label: string;
    title: string;
    description: string;
    partOf: string;
    viewOnGithub: string;
  };
  whoIsBuilding: {
    label: string;
    title: string;
    name: string;
    description: string;
    description2: string;
    link: string;
  };
  faq: {
    label: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  beta: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaDiscord: string;
    viewFaq: string;
    comingSoon: string;
    version: string;
    specVersionLabel: string;
    specPlatformLabel: string;
    platformValue: string;
    platformNote: string;
    specStatusLabel: string;
    statusValue: string;
    specBetaLabel: string;
    betaValue: string;
  };
  showcase: {
    label: string;
    title: string;
    subtitle: string;
    voiceTitle: string;
    voiceDesc: string;
    videoTitle: string;
    videoDesc: string;
    screenTitle: string;
    screenDesc: string;
    openTitle: string;
    openDesc: string;
    chapterVoice: string;
    chapterVideo: string;
    chapterScreen: string;
    chapterOpen: string;
  };
  community: {
    label: string;
    title: string;
    subtitle: string;
    joinCommunity: string;
    followDevelopment: string;
  };
  footer: {
    product: string;
    resources: string;
    community: string;
    copyright: string;
    builtBy: string;
  };
  updates: {
    label: string;
    title: string;
    subtitle: string;
    back: string;
    tags: {
      feature: string;
      fix: string;
      app: string;
      web: string;
    };
  };
  chat: {
    openAria: string;
    closeAria: string;
    sendAria: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    fallback: string;
  };
  registration: {
    label: string; title: string; subtitle: string; username: string; password: string; submit: string; checking: string; available: string; unavailable: string; invalid: string; closed: string; conflict: string; network: string; created: string; existing: string; passwordHint: string;
    showPassword: string; hidePassword: string; passwordWeak: string; passwordStrong: string; welcomeTitle: string; welcomeBody: string; continueToAccount: string; alternatives: string; needAccount: string;
  };
  account: {
    loginLabel: string;
    loginTitle: string;
    loginSubtitle: string;
    username: string;
    password: string;
    signIn: string;
    signingIn: string;
    loginError: string;
    accountTitle: string;
    accountLabel: string;
    memberSince: string;
    email: string;
    noEmail: string;
    plan: string;
    planActive: string;
    planNone: string;
    planUntil: string;
    manageSubscription: string;
    supportBadge: string;
    signOut: string;
    protectedMessage: string;
    protectedCta: string;
    supportTitle: string;
    supportLabel: string;
    supportSubtitle: string;
    subject: string;
    category: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    sendError: string;
    loginToContact: string;
    joinDiscord: string;
    catDoubt: string;
    catBug: string;
    catReport: string;
    catOther: string;
    adminAccounts: string;
    searchUsernames: string;
    active: string;
    deleted: string;
    adminTitle: string;
    adminLabel: string;
    adminEmpty: string;
    adminProtected: string;
    statusNew: string;
    statusAnswered: string;
    statusOpen: string;
    statusClosed: string;
    reply: string;
    replyPlaceholder: string;
    closedReplyHint: string;
    replySend: string;
    replySaved: string;
    markNew: string;
    from: string;
    ownerBadge: string;
    mascotGreeting: string;
    mascotChoose: string;
    mascotAi: string;
    tabHuman: string;
    tabAi: string;
    newTopic: string;
    backToThread: string;
    aiTabHint: string;
    aiTabCta: string;
    closeThread: string;
    reopenThread: string;
    popupMessage: string;
    popupCta: string;
    sentPersonal: string;
  };
};

const en: TranslationKeys = {
  landing: {
    menuOpen: 'Open navigation', menuClose: 'Close navigation', product: 'The product', communities: 'Spaces', questions: 'Questions',
    eyebrow: 'A place to find your people', title: 'Make room for\nyour people.', subtitle: 'Messages, communities and voice, brought together in Vertex.', reserve: 'Reserve your username', signIn: 'Already here? Sign in', scroll: 'Explore Vertex',
    previewTag: 'A glimpse inside', previewTitle: 'The little things\nkeep us close.', previewChannel: 'the-living-room', spacesYou: 'YOUR SPACES', channels: 'CHANNELS', messagePlaceholder: 'Message', messageOne: 'Are we still on for tonight?', messageTwo: 'Wouldn’t miss it.', messageThree: 'I’ll bring the playlist.', previewFoot: 'A sample of the Vertex experience',
    storyLabel: 'More than a message', storyTitle: 'A space for the whole conversation.', storyBody: 'Keep messages, people and shared communities together. Pick up where the conversation left off, wherever your friends gather.', textLabel: 'Messages', spacesLabel: 'Spaces', voiceLabel: 'Voice',
    connectionLabel: 'Stay in the moment', connectionTitle: 'Sometimes, a voice says it best.', connectionBody: 'Move from messages into a voice room when the conversation wants to keep going. Vertex voice is part of the app; video and screen sharing remain in development.', voiceReady: 'Voice · available in the app', videoLater: 'Video and screen sharing · in development',
    finalLabel: 'Your name, your space', finalTitle: 'Start with a name\nthat feels like you.', finalBody: 'Choose your unique Vertex username. It will be the same account for the website and the app.', finalCta: 'Reserve your username', legalNote: 'Vertex is in development. Features and availability may change.',
  },
  nav: {
    product: 'Product',
    why: 'Why Vertex',
    faq: 'FAQ',
    updates: 'Updates',
    download: 'Download',
    inDevelopment: 'In Development',
  },
  hero: {
    status: 'In Development',
    title: 'VERTEX',
    subtitle: 'Communication, redefined.',
    download: 'Download',
    github: 'GitHub',
    community: 'Community',
    scroll: 'Scroll',
  },
  what: {
    label: 'What is Vertex',
    title: 'A communication platform being built from scratch.',
    description:
      'Vertex is a communication platform being developed by Gtnn12. It is designed to bring together communication, communities, and real-time interaction into one cohesive experience — with control over the technology and direction of the product.',
    description2:
      'Vertex is being developed around the idea that communication platforms should evolve with their users, not against them.',
    builtAround: 'Built around',
    pillars: [
      'Real-time communication',
      'Servers and communities',
      'Messaging',
      'Voice',
      'Video',
      'Screen sharing',
      'Desktop application',
      'Customization',
      'Open source',
    ],
  },
  why: {
    label: 'Why Vertex',
    title: 'Not just another chat app.',
    subtitle:
      "Vertex is not trying to be a copy of existing platforms. It is being built with its own identity and direction.",
    reasons: [
      {
        title: 'Product ownership',
        description:
          'Vertex is built and evolved directly by its team, rather than relying on an external platform.',
        tag: 'available',
      },
      {
        title: 'Communication first',
        description:
          'Voice, video, calls, and screen sharing are not decorative features. They are part of the core direction.',
        tag: 'available',
      },
      {
        title: 'Control and customization',
        description:
          'The architecture is designed to allow Vertex to evolve toward an increasingly customizable platform.',
        tag: 'planned',
      },
      {
        title: 'Open development',
        description:
          'Development is part of an open project. The community can follow, review, and participate.',
        tag: 'available',
      },
      {
        title: 'Built with feedback',
        description:
          'The direction of Vertex can evolve alongside the people who use it.',
        tag: 'available',
      },
      {
        title: 'Long-term vision',
        description:
          'Vertex is not just a temporary project. It is being built as a platform that can grow over time.',
        tag: 'future',
      },
    ],
  },
  communication: {
    label: 'Communication',
    title: 'Communication, without the friction.',
    subtitle: 'Voice, video, calls. All part of the core experience.',
    cta: 'Be part of what comes next.',
    voice: {
      label: 'Voice',
      status: 'Available',
      description:
        'Low-latency voice channels with RNNoise for crystal-clear audio.',
      specs: ['RNNoise', 'Low latency', 'Persistent rooms'],
    },
    video: {
      label: 'Video',
      status: 'In Development',
      description: 'Video calls with support for multiple resolutions.',
      specs: ['720p to 4K', '30 / 60 FPS', 'Adaptive quality'],
    },
    screen: {
      label: 'Screen Sharing',
      status: 'In Development',
      description:
        'Share your display, specific windows, or applications.',
      specs: ['Display / Window / App', 'System audio', 'High quality'],
    },
  },
  screenSharing: {
    label: 'Screen Sharing',
    title: 'Share your world.',
    subtitle: 'Share your display, a specific window, or an application.',
    source: 'Source',
    display: 'Display',
    window: 'Window',
    application: 'Application',
    resolution: 'Resolution',
    frameRate: 'Frame Rate',
    systemAudio: 'System Audio',
    enabled: 'Enabled',
    disabled: 'Disabled',
    whereSupported: 'Where supported',
    startSharing: 'Start Sharing',
  },
  customize: {
    label: 'Customization',
    title: 'Make it yours.',
    subtitle:
      'Vertex is designed to adapt to your needs, not the other way around.',
    comingLater: 'Coming later',
  },
  desktop: {
    label: 'Desktop Application',
    title: 'Built for desktop.',
    description:
      'Vertex is built on Electron, enabling deep system integration and a native desktop experience.',
    windows: 'Windows',
    windowsStatus: 'Available at launch',
    macos: 'macOS',
    macosStatus: 'Planned',
    linux: 'Linux',
    linuxStatus: 'Planned',
    electron: 'Electron',
    systemAudio: 'System audio',
    systemAudioDesc: 'Capture and share audio',
    nativePerformance: 'Native performance',
    nativePerformanceDesc: 'Low latency, optimized',
  },
  openSource: {
    label: 'Open Source',
    title: 'Built in the open.',
    description:
      'Vertex is part of an open development process. The code, the progress, and the direction are available for anyone to follow.',
    partOf: 'Part of Gtnn12 — building software with transparency.',
    viewOnGithub: 'View on GitHub',
  },
  whoIsBuilding: {
    label: 'The team',
    title: 'Who is building Vertex?',
    name: 'Gtnn12',
    description:
      'An independent project focused on building software with its own identity and direction.',
    description2:
      'The goal is to experiment, learn, and build products that feel different.',
    link: 'gtnnn12.github.io',
  },
  faq: {
    label: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        question: 'What is Vertex?',
        answer:
          'Vertex is free to download and use with its basic features. Premium subscriptions are optional. Reserving a nickname and using animated server icons and banners are free. Premium prices and launch dates are not confirmed.',
      },
      {
        question: 'How is Vertex different from Discord?',
        answer:
          'Vertex is not trying to be a copy of existing platforms. It is being built with its own identity and direction. The focus is on creating a coherent communication experience where voice, video, and screen sharing are fundamental.',
      },
      {
        question: 'Is Vertex open source?',
        answer:
          'Yes. Vertex is being developed as an open project. The code and development progress are available for anyone to follow, review, and contribute to.',
      },
      {
        question: 'Is Vertex free?',
        answer:
          'Vertex is free to download and use with its basic features. Premium subscriptions are optional. No premium prices have been confirmed.',
      },
      {
        question: 'Does reserving a nickname cost anything?',
        answer: 'No. Reserving a Vertex nickname is free.',
      },
      {
        question: 'Are animated server icons and banners free?',
        answer: 'Yes. Animated server icons and banners are free and do not require VertServer.',
      },
      {
        question: 'Is Vertex available?',
        answer:
          'Vertex is currently in active development. You can follow the development progress on GitHub.',
      },
      {
        question: 'Does Vertex support voice and video?',
        answer:
          'Voice channels are available. Video calls are in development with support for multiple resolutions (720p to 4K) at 30 or 60 FPS.',
      },
      {
        question: 'Does Vertex support screen sharing?',
        answer:
          'Screen sharing is in development. It will support sharing displays, windows, and applications with resolution options from 720p to 4K.',
      },
      {
        question: 'What platforms does Vertex support?',
        answer:
          'Vertex is being built as a desktop application using Electron. Cross-platform support for Windows, macOS, and Linux is planned.',
      },
      {
        question: 'Where can I follow development?',
        answer:
          'You can follow Vertex development on GitHub and join our Discord community.',
      },
    ],
  },
  beta: {
    eyebrow: 'BETA',
    titleLine1: 'Join the beta.',
    titleLine2: 'Before everyone else.',
    description:
      "Vertex is in active development. Join the community, follow along as it's built, and be the first to try the beta.",
    ctaDiscord: 'JOIN THE DISCORD',
    viewFaq: 'View FAQ',
    comingSoon: 'Date to be announced',
    version: 'v0.1.0',
    specVersionLabel: 'VERSION',
    specPlatformLabel: 'PLATFORM',
    platformValue: 'Windows',
    platformNote: 'macOS & Linux coming soon',
    specStatusLabel: 'STATUS',
    statusValue: 'In development',
    specBetaLabel: 'BETA',
    betaValue: 'To be announced',
  },
  showcase: {
    label: 'The App',
    title: 'A look inside.',
    subtitle: 'Scroll to explore the interface.',
    voiceTitle: 'Talk without noise.',
    voiceDesc: 'Built-in RNNoise cancellation.',
    videoTitle: 'Video calls that feel real.',
    videoDesc: 'From 720p to 4K at 30/60 FPS.',
    screenTitle: 'Your screen, in its place.',
    screenDesc: 'Share a window, app, or full screen.',
    openTitle: 'Built in the open.',
    openDesc: 'Every line, on GitHub.',
    chapterVoice: 'VOICE',
    chapterVideo: 'VIDEO',
    chapterScreen: 'SCREEN',
    chapterOpen: 'OPEN',
  },
  community: {
    label: 'Community',
    title: 'Build with us.',
    subtitle: 'Follow development, contribute ideas, and help shape the future.',
    joinCommunity: 'Join the community',
    followDevelopment: 'Follow development',
  },
  footer: {
    product: 'Product',
    resources: 'Resources',
    community: 'Community',
    copyright: '© Vertex',
    builtBy: 'Built by',
  },
  chat: {
    openAria: 'Open support chat',
    closeAria: 'Close chat',
    sendAria: 'Send message',
    title: 'Vertex Support',
    subtitle: 'Vertex help · FAQ and tickets',
    welcome: '¡Hey! I am the Vertex assistant 🤖 How can I help you?',
    placeholder: 'Ask me something…',
    fallback: "I can't answer right now — leave it in the support form on this page (/support).",
  },
  updates: {
    label: 'Changelog',
    title: 'Updates & progress.',
    subtitle: 'Every change shipped to the app and the web, in one place.',
    back: 'Back to home',
    tags: {
      feature: 'Feature',
      fix: 'Fix',
      app: 'App',
      web: 'Web',
    },
  },
  registration: {
    label: 'Vertex identity', title: 'Claim your name.', subtitle: 'One account for Vertex on the web and in the app.', username: 'Your username', password: 'Password', submit: 'Reserve my name', checking: 'Checking availability…', available: 'Available', unavailable: 'Already taken', invalid: 'Use 3–32 letters, numbers, or underscores.', closed: 'Registration is currently closed.', conflict: 'That username was just claimed. Choose another.', network: 'Could not reach Vertex. Try again when the connection is back.', created: 'Your Vertex account is ready.', existing: 'Already have a Vertex account?', passwordHint: 'At least 8 characters. Store it somewhere safe.', showPassword: 'Show password', hidePassword: 'Hide password', passwordWeak: 'Add more characters for a stronger password.', passwordStrong: 'Password length looks good.', welcomeTitle: 'You made it, {username}.', welcomeBody: 'Your name is now part of Vertex. We’re glad you’re here.', continueToAccount: 'Continue to your account', alternatives: 'These names are available right now:', needAccount: 'New to Vertex?',
  },
  account: {
    loginLabel: 'Account',
    loginTitle: 'Sign in with Vertex.',
    loginSubtitle: 'Use your Vertex credentials — the same account you use in the app.',
    username: 'Username',
    password: 'Password',
    signIn: 'Sign in with Vertex',
    signingIn: 'Signing in…',
    loginError: 'Invalid username or password.',
    accountTitle: 'Your account.',
    accountLabel: 'Account',
    memberSince: 'Member since',
    email: 'Email',
    noEmail: 'Not linked',
    plan: 'Netrex',
    planActive: 'Active',
    planNone: 'No subscription',
    planUntil: 'Until',
    manageSubscription: 'Manage subscription',
    supportBadge: 'New reply from support',
    signOut: 'Sign out',
    protectedMessage: 'Sign in to see your account.',
    protectedCta: 'Sign in',
    supportTitle: 'Need a hand?',
    supportLabel: 'Support',
    supportSubtitle: 'Tell us what happened. Our team will reply here so you can continue the conversation.',
    subject: 'Subject',
    category: 'Category',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Message sent. We will reply here and in the app.',
    sendError: 'Could not send the message. Try again.',
    loginToContact: 'Private tickets and their replies require a Vertex account. If you cannot sign in, you can still use the public assistant and FAQs here.',
    joinDiscord: 'Join the Discord',
    catDoubt: 'Question',
    catBug: 'Bug',
    catReport: 'Report',
    catOther: 'Other',
    adminAccounts: 'Accounts', searchUsernames: 'Search usernames', active: 'Active', deleted: 'Deleted',
    adminTitle: 'Support inbox.',
    adminLabel: 'Admin',
    adminEmpty: 'No messages yet.',
    adminProtected: 'Only the instance admin can view this page.',
    statusNew: 'New',
    statusAnswered: 'Answered',
    statusOpen: 'Open',
    statusClosed: 'Closed',
    reply: 'Reply',
    replyPlaceholder: 'Write your response…',
    closedReplyHint: 'Replying reopens this conversation so the Vertex team can follow up.',
    replySend: 'Send reply',
    replySaved: 'Reply saved — the user will be notified.',
    markNew: 'Mark as new',
    from: 'From',
    ownerBadge: 'Owner',
    mascotGreeting: 'Problems? Tell me and I will read it personally.',
    mascotChoose: 'Pick how I help you 👇',
    mascotAi: 'Ask Vertex Support, or leave a message for the team.',
    tabHuman: 'Human support',
    tabAi: 'AI support',
    newTopic: 'New topic',
    backToThread: 'Back to conversation',
    aiTabHint: 'Ask the help assistant or leave a message for the Vertex team.',
    aiTabCta: 'Open AI chat',
    closeThread: 'Close thread',
    reopenThread: 'Reopen thread',
    popupMessage: 'New support message',
    popupCta: 'View conversation',
    sentPersonal: 'Got it! I will reply to you personally.',
  },
};

const es: TranslationKeys = {
  landing: {
    menuOpen: 'Abrir navegación', menuClose: 'Cerrar navegación', product: 'El producto', communities: 'Comunidades', questions: 'Preguntas',
    eyebrow: 'Un lugar para encontrar a los tuyos', title: 'Haz sitio para\ntu gente.', subtitle: 'Mensajes, comunidades y voz, reunidos en Vertex.', reserve: 'Reserva tu nombre', signIn: '¿Ya tienes cuenta? Entra', scroll: 'Descubre Vertex',
    previewTag: 'Una mirada al interior', previewTitle: 'Los pequeños detalles\nnos mantienen cerca.', previewChannel: 'la-sala', spacesYou: 'TUS ESPACIOS', channels: 'CANALES', messagePlaceholder: 'Mensaje', messageOne: '¿Seguimos en pie para esta noche?', messageTwo: 'No me lo perdería.', messageThree: 'Yo llevo la música.', previewFoot: 'Una muestra de la experiencia Vertex',
    storyLabel: 'Más que un mensaje', storyTitle: 'Un espacio para toda la conversación.', storyBody: 'Reúne mensajes, personas y comunidades. Retoma la charla donde quedó, allá donde se junten tus amigos.', textLabel: 'Mensajes', spacesLabel: 'Comunidades', voiceLabel: 'Voz',
    connectionLabel: 'Sigue en el momento', connectionTitle: 'A veces, la voz lo dice mejor.', connectionBody: 'Pasa de los mensajes a una sala de voz cuando la conversación quiera continuar. La voz forma parte de Vertex; el vídeo y compartir pantalla siguen en desarrollo.', voiceReady: 'Voz · disponible en la aplicación', videoLater: 'Vídeo y pantalla · en desarrollo',
    finalLabel: 'Tu nombre, tu espacio', finalTitle: 'Empieza con un nombre\nque se sienta tuyo.', finalBody: 'Elige tu nombre único de Vertex. Será la misma cuenta en la web y en la aplicación.', finalCta: 'Reserva tu nombre', legalNote: 'Vertex está en desarrollo. Las funciones y la disponibilidad pueden cambiar.',
  },
  nav: {
    product: 'Producto',
    why: 'Por qué Vertex',
    faq: 'FAQ',
    updates: 'Updates',
    download: 'Descargar',
    inDevelopment: 'En Desarrollo',
  },
  hero: {
    status: 'En Desarrollo',
    title: 'VERTEX',
    subtitle: 'Comunicación, redefinida.',
    download: 'Descargar',
    github: 'GitHub',
    community: 'Comunidad',
    scroll: 'Scroll',
  },
  what: {
    label: 'Qué es Vertex',
    title: 'Una plataforma de comunicación construida desde cero.',
    description:
      'Vertex es una plataforma de comunicación desarrollada por Gtnn12. Está diseñada para reunir comunicación, comunidades e interacción en tiempo real en una experiencia cohesiva, con control sobre la tecnología y la dirección del producto.',
    description2:
      'Vertex se desarrolla alrededor de la idea de que las plataformas de comunicación deben evolucionar con sus usuarios, no contra ellos.',
    builtAround: 'Construido alrededor de',
    pillars: [
      'Comunicación en tiempo real',
      'Servidores y comunidades',
      'Mensajería',
      'Voz',
      'Vídeo',
      'Screen sharing',
      'Aplicación de escritorio',
      'Personalización',
      'Código abierto',
    ],
  },
  why: {
    label: 'Por qué Vertex',
    title: 'No es otra app de chat.',
    subtitle:
      'Vertex no intenta ser una copia de las plataformas existentes. Se construye con su propia identidad y dirección.',
    reasons: [
      {
        title: 'Propiedad del producto',
        description:
          'Vertex es construido y evolucionado directamente por su equipo, sin depender de una plataforma externa.',
        tag: 'available',
      },
      {
        title: 'Comunicación primero',
        description:
          'Voz, vídeo, llamadas y screen sharing no son funciones decorativas. Son parte de la dirección core.',
        tag: 'available',
      },
      {
        title: 'Control y personalización',
        description:
          'La arquitectura está diseñada para permitir que Vertex evolucione hacia una plataforma cada vez más personalizable.',
        tag: 'planned',
      },
      {
        title: 'Desarrollo abierto',
        description:
          'El desarrollo es parte de un proyecto abierto. La comunidad puede seguir, revisar y participar.',
        tag: 'available',
      },
      {
        title: 'Construido con feedback',
        description:
          'La dirección de Vertex puede evolucionar junto con las personas que lo usan.',
        tag: 'available',
      },
      {
        title: 'Visión a largo plazo',
        description:
          'Vertex no es solo un proyecto temporal. Se construye como una plataforma que puede crecer con el tiempo.',
        tag: 'future',
      },
    ],
  },
  communication: {
    label: 'Comunicación',
    title: 'Comunicación, sin fricción.',
    subtitle: 'Voz, vídeo, llamadas. Parte de la experiencia core.',
    cta: 'Sé parte de lo que viene.',
    voice: {
      label: 'Voz',
      status: 'Disponible',
      description: 'Canales de voz con baja latencia y RNNoise para audio cristalino.',
      specs: ['RNNoise', 'Baja latencia', 'Salas persistentes'],
    },
    video: {
      label: 'Vídeo',
      status: 'En Desarrollo',
      description: 'Videollamadas con soporte para múltiples resoluciones.',
      specs: ['720p a 4K', '30 / 60 FPS', 'Calidad adaptativa'],
    },
    screen: {
      label: 'Screen Sharing',
      status: 'En Desarrollo',
      description: 'Comparte tu pantalla, ventanas específicas o aplicaciones.',
      specs: ['Pantalla / Ventana / App', 'Audio del sistema', 'Alta calidad'],
    },
  },
  screenSharing: {
    label: 'Screen Sharing',
    title: 'Comparte tu mundo.',
    subtitle: 'Comparte tu pantalla, una ventana específica o una aplicación.',
    source: 'Fuente',
    display: 'Pantalla',
    window: 'Ventana',
    application: 'Aplicación',
    resolution: 'Resolución',
    frameRate: 'Tasa de frames',
    systemAudio: 'Audio del sistema',
    enabled: 'Activado',
    disabled: 'Desactivado',
    whereSupported: 'Donde esté soportado',
    startSharing: 'Comenzar',
  },
  customize: {
    label: 'Personalización',
    title: 'Hazlo tuyo.',
    subtitle:
      'Vertex está diseñado para adaptarse a tus necesidades, no al revés.',
    comingLater: 'Próximamente',
  },
  desktop: {
    label: 'Aplicación de escritorio',
    title: 'Construido para escritorio.',
    description:
      'Vertex está construido sobre Electron, permitiendo integración profunda con el sistema y experiencia nativa.',
    windows: 'Windows',
    windowsStatus: 'Disponible en lanzamiento',
    macos: 'macOS',
    macosStatus: 'Planificado',
    linux: 'Linux',
    linuxStatus: 'Planificado',
    electron: 'Electron',
    systemAudio: 'Audio del sistema',
    systemAudioDesc: 'Captura y comparte audio',
    nativePerformance: 'Rendimiento nativo',
    nativePerformanceDesc: 'Baja latencia, optimizado',
  },
  openSource: {
    label: 'Código Abierto',
    title: 'Construido en abierto.',
    description:
      'Vertex es parte de un proceso de desarrollo abierto. El código, el progreso y la dirección están disponibles.',
    partOf: 'Parte de Gtnn12 — construyendo software con transparencia.',
    viewOnGithub: 'Ver en GitHub',
  },
  whoIsBuilding: {
    label: 'El equipo',
    title: '¿Quién está construyendo Vertex?',
    name: 'Gtnn12',
    description:
      'Un proyecto independiente centrado en construir software con su propia identidad y dirección.',
    description2:
      'El objetivo es experimentar, aprender y construir productos que se sientan diferentes.',
    link: 'gtnnn12.github.io',
  },
  faq: {
    label: 'FAQ',
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Qué es Vertex?',
        answer:
          'Vertex se puede descargar y utilizar gratis con sus funciones básicas. Las suscripciones premium son opcionales. Reservar un nick y usar iconos y banners animados de servidores es gratis. No hay precios premium ni fechas de lanzamiento confirmados.',
      },
      {
        question: '¿Cómo es Vertex diferente de Discord?',
        answer:
          'Vertex no intenta ser una copia de las plataformas existentes. Se construye con su propia identidad y dirección. El enfoque está en crear una experiencia de comunicación coherente donde voz, vídeo y screen sharing son fundamentales.',
      },
      {
        question: '¿Es Vertex de código abierto?',
        answer:
          'Sí. Vertex se desarrolla como un proyecto abierto. El código y el progreso del desarrollo están disponibles para que cualquiera siga, revise y contribuya.',
      },
      {
        question: '¿Es Vertex gratis?',
        answer:
          'Vertex se puede descargar y utilizar gratis con sus funciones básicas. Las suscripciones premium son opcionales. No hay precios premium confirmados.',
      },
      {
        question: '¿Cuesta algo reservar un nick?',
        answer: 'No. Reservar un nick de Vertex es gratis.',
      },
      {
        question: '¿Los iconos y banners animados de servidores son gratis?',
        answer: 'Sí. Los iconos y banners animados de servidores son gratis y no requieren VertServer.',
      },
      {
        question: '¿Está Vertex disponible?',
        answer:
          'Vertex actualmente está en desarrollo activo. Puedes seguir el progreso en GitHub.',
      },
      {
        question: '¿Soporta Vertex voz y vídeo?',
        answer:
          'Los canales de voz están disponibles. Las videollamadas están en desarrollo con soporte para múltiples resoluciones (720p a 4K) a 30 o 60 FPS.',
      },
      {
        question: '¿Soporta Vertex screen sharing?',
        answer:
          'El screen sharing está en desarrollo. Soportará compartir pantallas, ventanas y aplicaciones con opciones de resolución de 720p a 4K.',
      },
      {
        question: '¿Qué plataformas soporta Vertex?',
        answer:
          'Vertex se está construyendo como una aplicación de escritorio usando Electron. Soporte multiplataforma para Windows, macOS y Linux está planificado.',
      },
      {
        question: '¿Dónde puedo seguir el desarrollo?',
        answer:
          'Puedes seguir el desarrollo de Vertex en GitHub y unirte a nuestra comunidad en Discord.',
      },
    ],
  },
  beta: {
    eyebrow: 'BETA',
    titleLine1: 'Únete a la beta.',
    titleLine2: 'Antes que todos.',
    description:
      'Vertex está en desarrollo activo. Únete a la comunidad, sigue cómo se construye y sé el primero en probar la beta.',
    ctaDiscord: 'ÚNETE AL DISCORD',
    viewFaq: 'Ver FAQ',
    comingSoon: 'Fecha por confirmar',
    version: 'v0.1.0',
    specVersionLabel: 'VERSIÓN',
    specPlatformLabel: 'PLATAFORMA',
    platformValue: 'Windows',
    platformNote: 'macOS y Linux próximamente',
    specStatusLabel: 'ESTADO',
    statusValue: 'En desarrollo',
    specBetaLabel: 'BETA',
    betaValue: 'To be announced',
  },
  showcase: {
    label: 'La App',
    title: 'Un vistazo por dentro.',
    subtitle: 'Haz scroll para explorar la interfaz.',
    voiceTitle: 'Habla sin ruido.',
    voiceDesc: 'Cancelación RNNoise integrada.',
    videoTitle: 'Videollamadas que se sienten reales.',
    videoDesc: 'De 720p a 4K a 30/60 FPS.',
    screenTitle: 'Tu pantalla, en su sitio.',
    screenDesc: 'Comparte ventana, app o pantalla completa.',
    openTitle: 'Construido en abierto.',
    openDesc: 'Cada línea, en GitHub.',
    chapterVoice: 'VOZ',
    chapterVideo: 'VÍDEO',
    chapterScreen: 'PANTALLA',
    chapterOpen: 'OPEN',
  },
  community: {
    label: 'Comunidad',
    title: 'Construye con nosotros.',
    subtitle: 'Sigue el desarrollo, contribuye ideas, y ayuda a dar forma al futuro.',
    joinCommunity: 'Unirse a la comunidad',
    followDevelopment: 'Seguir desarrollo',
  },
  footer: {
    product: 'Producto',
    resources: 'Recursos',
    community: 'Comunidad',
    copyright: '© Vertex',
    builtBy: 'Construido por',
  },
  chat: {
    openAria: 'Abrir chat de soporte',
    closeAria: 'Cerrar chat',
    sendAria: 'Enviar mensaje',
    title: 'Vertex Support',
    subtitle: 'Vertex · ayuda y preguntas frecuentes',
    welcome: '¡Hey! Soy el asistente de Vertex 🤖 ¿En qué te ayudo?',
    placeholder: 'Pregúntame algo…',
    fallback: 'Ahora mismo no puedo responder — déjalo en el formulario de soporte de esta página (/support).',
  },
  updates: {
    label: 'Registro de cambios',
    title: 'Novedades y progreso.',
    subtitle: 'Cada cambio enviado a la app y a la web, en un solo sitio.',
    back: 'Volver al inicio',
    tags: {
      feature: 'Novedad',
      fix: 'Arreglo',
      app: 'App',
      web: 'Web',
    },
  },
  registration: {
    label: 'Identidad Vertex', title: 'Reserva tu nombre.', subtitle: 'Una cuenta para Vertex en la web y en la aplicación.', username: 'Tu nick', password: 'Contraseña', submit: 'Reservar mi nombre', checking: 'Comprobando disponibilidad…', available: 'Disponible', unavailable: 'Ya está en uso', invalid: 'Usa 3–32 letras, números o guiones bajos.', closed: 'El registro está cerrado actualmente.', conflict: 'Alguien acaba de reservar ese nombre. Elige otro.', network: 'No se pudo conectar con Vertex. Inténtalo cuando vuelva la conexión.', created: 'Tu cuenta Vertex está lista.', existing: '¿Ya tienes una cuenta Vertex?', passwordHint: 'Al menos 8 caracteres. Guarda la contraseña en un lugar seguro.', showPassword: 'Mostrar contraseña', hidePassword: 'Ocultar contraseña', passwordWeak: 'Añade algunos caracteres para hacerla más segura.', passwordStrong: 'La longitud de la contraseña es correcta.', welcomeTitle: 'Ya estás aquí, {username}.', welcomeBody: 'Tu nick ya forma parte de Vertex. Nos alegra que estés aquí.', continueToAccount: 'Ir a tu cuenta', alternatives: 'Estos nombres están disponibles ahora:', needAccount: '¿Aún no tienes cuenta Vertex?',
  },
  account: {
    loginLabel: 'Cuenta',
    loginTitle: 'Entrar con Vertex.',
    loginSubtitle: 'Usa tus credenciales de Vertex — la misma cuenta de la app.',
    username: 'Usuario',
    password: 'Contraseña',
    signIn: 'Entrar con Vertex',
    signingIn: 'Entrando…',
    loginError: 'Usuario o contraseña incorrectos.',
    accountTitle: 'Tu cuenta.',
    accountLabel: 'Cuenta',
    memberSince: 'Miembro desde',
    email: 'Email',
    noEmail: 'Sin vincular',
    plan: 'Netrex',
    planActive: 'Activa',
    planNone: 'Sin suscripción',
    planUntil: 'Hasta',
    manageSubscription: 'Gestionar suscripción',
    supportBadge: 'Nueva respuesta de soporte',
    signOut: 'Cerrar sesión',
    protectedMessage: 'Inicia sesión para ver tu cuenta.',
    protectedCta: 'Iniciar sesión',
    supportTitle: '¿Necesitas ayuda?',
    supportLabel: 'Soporte',
    supportSubtitle: 'Cuéntanos qué pasó. El equipo te responderá aquí para que puedas continuar la conversación.',
    subject: 'Asunto',
    category: 'Categoría',
    message: 'Mensaje',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    sent: 'Mensaje enviado. Respondemos aquí y en la app.',
    sendError: 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
    loginToContact: 'Los tickets privados y sus respuestas requieren una cuenta Vertex. Si no puedes iniciar sesión, puedes usar aquí el asistente público y las preguntas frecuentes.',
    joinDiscord: 'Unirse al Discord',
    catDoubt: 'Duda',
    catBug: 'Bug',
    catReport: 'Reporte',
    catOther: 'Otro',
    adminAccounts: 'Cuentas', searchUsernames: 'Buscar nombres', active: 'Activa', deleted: 'Eliminada',
    adminTitle: 'Bandeja de soporte.',
    adminLabel: 'Admin',
    adminEmpty: 'Aún no hay mensajes.',
    adminProtected: 'Solo el administrador de la instancia puede ver esta página.',
    statusNew: 'Nuevo',
    statusAnswered: 'Respondido',
    statusOpen: 'Abierto',
    statusClosed: 'Cerrado',
    reply: 'Responder',
    replyPlaceholder: 'Escribe tu respuesta…',
    closedReplyHint: 'Al responder, la conversación se reabre para que el equipo de Vertex pueda continuar.',
    replySend: 'Enviar respuesta',
    replySaved: 'Respuesta guardada — el usuario será notificado.',
    markNew: 'Marcar como nuevo',
    from: 'De',
    ownerBadge: 'Owner',
    mascotGreeting: '¿Problemas? Cuéntame y te leo personalmente.',
    mascotChoose: 'Elige cómo te ayudo 👇',
    mascotAi: 'Consulta Vertex Support o deja un mensaje al equipo.',
    tabHuman: 'Soporte humano',
    tabAi: 'Soporte (IA)',
    newTopic: 'Nuevo tema',
    backToThread: 'Volver a la conversación',
    aiTabHint: 'Consulta el asistente de ayuda o deja un mensaje al equipo Vertex.',
    aiTabCta: 'Abrir chat IA',
    closeThread: 'Cerrar hilo',
    reopenThread: 'Reabrir hilo',
    popupMessage: 'Nuevo mensaje de soporte',
    popupCta: 'Ver conversación',
    sentPersonal: '¡Recibido! Te responderé personalmente.',
  },
};

export const translations: Record<Language, TranslationKeys> = { en, es };
