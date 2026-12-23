import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Nav, VertexMark } from '@/components/layout/Nav';
import { api } from '@/lib/api';
import { useI18n } from '@/i18n';
import { useAuth } from '@/lib/auth';

type NewsPost = { id: string; slug: string; title: string; summary: string; category: string; imageUrl: string | null; publishedAt: number | null };
type Suggestion = { id: string; title: string; category: string; status: string; votes: number; comments: number };
const NEWS_CHARACTER: Record<string, number> = { 'vertex-titanium-monochrome': 0, 'una-mascota-propia': 1, 'reserva-gratuita-de-nickname': 2, 'una-identidad-para-web-y-app': 3, 'vertex-assistant-y-workers-ai': 4, 'soporte-conversacional': 1, 'space-studio-en-desarrollo': 3, 'iconos-y-banners-animados-gratuitos': 2, 'vertex-gratuito-netrex-opcional': 4 };
const FRIENDS = [
  { name: 'Rolo', trait: 'explora todo', color: 'blue' },
  { name: 'Mimi', trait: 'pone la música', color: 'coral' },
  { name: 'Toto', trait: 'trae energía', color: 'sun' },
  { name: 'Nori', trait: 'tiene mil ideas', color: 'lilac' },
  { name: 'Luma', trait: 'cuida del grupo', color: 'mint' },
] as const;

function Character({ index, size = 'md', label = false }: { index: number; size?: 'sm' | 'md' | 'lg'; label?: boolean }) {
  const friend = FRIENDS[index];
  return <div className={`friend friend--${friend.color} friend--${size}`} role="img" aria-label={`${friend.name}, ${friend.trait}`}>
    <img className="friend-art" src={`/friends/${friend.name.toLowerCase()}.webp`} alt="" decoding="async" />
    {label && <span className="friend-caption"><b>{friend.name}</b><small>{friend.trait}</small></span>}
  </div>;
}

function OrbitCharacter({ index }: { index: number }) {
  return <div className={`orbit-friend orbit-friend--${index}`}><Character index={index} size={index === 0 ? 'lg' : 'md'} /><span>{FRIENDS[index].name}</span></div>;
}

function SectionTitle({ overline, title, lead, light = false }: { overline: string; title: React.ReactNode; lead: string; light?: boolean }) {
  return <header className={`editorial-heading ${light ? 'editorial-heading--light' : ''}`}><p className="eyebrow">{overline}</p><h2>{title}</h2><p>{lead}</p></header>;
}

export function VertexLanding() {
  const { lang } = useI18n(); const es = lang === 'es'; const reduce = useReducedMotion();
  const { account } = useAuth();
  const orbitRef = useRef<HTMLDivElement>(null);
  const [news, setNews] = useState<NewsPost[]>([]); const [suggestions, setSuggestions] = useState<Suggestion[]>([]); const [newsReady, setNewsReady] = useState(false);
  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (document.visibilityState === 'hidden') return;
      void api<{ posts: NewsPost[] }>('/api/news?page=1', { authenticated: false }).then(v => { if (active) setNews(v.posts); }).catch(() => { if (active) setNews([]); }).finally(() => { if (active) setNewsReady(true); });
      void api<{ suggestions: Suggestion[] }>('/api/suggestions?page=1&pageSize=3', { authenticated: false }).then(v => { if (active) setSuggestions(v.suggestions); }).catch(() => { if (active) setSuggestions([]); });
    };
    refresh(); const timer = window.setInterval(refresh, 60_000); document.addEventListener('visibilitychange', refresh);
    return () => { active = false; window.clearInterval(timer); document.removeEventListener('visibilitychange', refresh); };
  }, []);
  useEffect(() => {
    const node = orbitRef.current;
    if (!node || reduce || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => node.dataset.active = entry.isIntersecting ? 'true' : 'false', { threshold: .12 });
    observer.observe(node); return () => observer.disconnect();
  }, [reduce]);
  const categoryName = (category: string) => ({ product: es ? 'Producto' : 'Product', community: es ? 'Comunidad' : 'Community', support: es ? 'Soporte' : 'Support', 'behind-the-scenes': es ? 'Detrás de Vertex' : 'Behind Vertex' } as Record<string,string>)[category] ?? category;
  const date = (timestamp: number | null) => timestamp ? new Date(timestamp).toLocaleDateString(es ? 'es-ES' : 'en-US', { day: 'numeric', month: 'short' }) : '';
  const inView = reduce ? {} : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .16 }, transition: { duration: .55, ease: [.22, 1, .36, 1] as const } };
  return <main className="vertex-world">
    <Nav />
    <section className="world-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> {es ? 'UN LUGAR PARA ESTAR JUNTOS' : 'A PLACE TO BE TOGETHER'}</p>
        <h1 id="hero-title">{es ? <>Tus amigos.<br />Sus planes.<br /><em>Todo en Vertex.</em></> : <>Your people.<br />Your plans.<br /><em>All in Vertex.</em></>}</h1>
        <p className="hero-lead">{es ? 'Mensajes, comunidades y salas de voz para que el grupo siga siendo grupo.' : 'Messages, communities and voice rooms that help your group stay a group.'}</p>
        <div className="hero-actions"><Link className="world-button world-button--ink" to={account?'/account':'/register'}>{account?(es?'Ir a mi cuenta':'Open my account'):(es ? 'Reservar mi nombre' : 'Reserve your name')} <span>↗</span></Link>{!account&&<Link className="world-text-link" to="/login">{es ? 'Ya tengo cuenta' : 'I have an account'} <span>→</span></Link>}</div>
        <p className="hero-note">{es ? 'Gratis · La misma identidad para la web y la app' : 'Free · One identity for the web and app'}</p>
      </div>
      <motion.div className="hangout-stage" aria-label={es ? 'Escena de ejemplo de Vertex' : 'Illustrative Vertex scene'} {...(reduce ? {} : { initial: { opacity: 0, scale: .97 }, animate: { opacity: 1, scale: 1 }, transition: { duration: .7, ease: [.22, 1, .36, 1] } })}>
        <div className="stage-paper" />
        <div className="stage-sticker stage-sticker--one"><Character index={1} size="sm" /><span>♪</span></div>
        <div className="stage-sticker stage-sticker--two"><Character index={4} size="sm" /><span>✦</span></div>
        <div className="app-window">
          <div className="app-top"><div className="app-brand"><span className="brand-spark">✳</span> vertex <small>vista de ejemplo</small></div><div className="window-lights"><i/><i/><i/></div></div>
          <div className="app-layout"><aside className="space-rail" aria-label="Comunidades de ejemplo"><b className="rail-home">v</b><span className="rail-icon rail-icon--blue">↗</span><span className="rail-icon rail-icon--coral">♫</span><span className="rail-icon rail-icon--lilac">✦</span><span className="rail-add">＋</span></aside>
            <section className="chat-demo"><div className="chat-head"><div><small>COMUNIDAD · EJEMPLO</small><b>La sobremesa</b></div><span className="chat-presence">✦ <span>{es ? 'Sala de voz' : 'Voice room'}</span></span></div>
              <div className="chat-channel"><div className="channel-title"><span>#</span><b>planes-del-finde</b><small>{es ? 'Conversación ilustrativa' : 'Illustrative conversation'}</small></div>
                <div className="chat-message"><Character index={0} size="sm"/><div><b>Rolo <time>18:42</time></b><p>{es ? '¿Nos vemos el sábado?' : 'See everyone on Saturday?'}</p></div></div>
                <div className="chat-message"><Character index={2} size="sm"/><div><b>Toto <time>18:43</time></b><p>{es ? 'Yo llevo algo para picar 🥨' : 'I’ll bring snacks 🥨'}</p></div></div>
                <div className="chat-message"><Character index={3} size="sm"/><div><b>Nori <time>18:44</time></b><p>{es ? 'Plan perfecto. ¿A las seis?' : 'Perfect. Six o’clock?'}</p></div></div>
                <div className="chat-composer"><span>{es ? 'Escribe al grupo…' : 'Message the group…'}</span><b>↗</b></div>
              </div>
            </section>
            <aside className="people-demo"><small>{es ? 'EN EL GRUPO' : 'IN THE GROUP'}</small>{[0,1,2,3].map((x)=><div key={x}><Character index={x} size="sm"/><span>{FRIENDS[x].name}<i className={`presence-dot presence-dot--${FRIENDS[x].color}`}/></span></div>)}<div className="voice-pill"><span className="voice-bars"><i/><i/><i/><i/></span><b>{es ? 'Rato de charla' : 'Just hanging out'}</b><small>{es ? '4 en la sala' : '4 in the room'}</small></div></aside>
          </div>
        </div>
        <div className="stage-caption"><span>{es ? 'Una escena de ejemplo · no es una captura de actividad real' : 'Illustrative scene · not real activity'}</span><span>VERTEX / 01</span></div>
      </motion.div>
      <div className="hero-character-strip">{FRIENDS.map((friend, i)=><div className={`hero-friend hero-friend--${friend.color}`} key={friend.name}><Character index={i} size="sm"/><span>{friend.name}</span></div>)}</div>
    </section>

    <section className="mx-auto -mt-2 mb-10 flex max-w-[1320px] flex-col gap-3 border-y border-[#f2a28b]/25 bg-[#f2a28b]/[.035] px-5 py-5 sm:mx-8 sm:flex-row sm:items-center sm:justify-between sm:px-7" aria-label={es ? 'Aviso sobre la verificación por correo' : 'Email verification notice'}>
      <div><p className="font-mono text-[9px] uppercase tracking-[.18em] text-[#ffc2ad]">{es ? 'RESERVAS ANTICIPADAS' : 'EARLY RESERVATIONS'}</p><p className="mt-1 max-w-3xl text-sm leading-6 text-[#ddd7df]">{es ? 'Prepara tu cuenta con nick y contraseña. Estamos preparando el dominio oficial; la verificación por correo llegará más adelante, sin una fecha confirmada.' : 'Create your account with a username and password. We are preparing the official domain; email verification will follow, with no confirmed date yet.'}</p><p className="mt-1 text-xs text-[#b8b2bc]">{es ? 'Guarda el código de recuperación que recibirás al reservar.' : 'Save the recovery code shown when you reserve.'}</p></div>
      <Link to={account ? '/account' : '/register'} className="shrink-0 rounded-full border border-[#f2a28b]/45 px-4 py-2.5 text-xs font-medium text-[#ffc2ad] hover:bg-[#f2a28b]/10">{account ? (es ? 'Abrir mi cuenta' : 'Open my account') : (es ? 'Reservar mi nombre' : 'Reserve your name')} ↗</Link>
    </section>

    <motion.section className="world-intro" id="app" {...inView}><div className="intro-number">01</div><SectionTitle overline={es ? 'PARA EL DÍA A DÍA' : 'FOR EVERYDAY LIFE'} title={es ? <>Hablar es fácil.<br/><em>Quedarse también.</em></> : <>Easy to talk.<br/><em>Easy to stay.</em></>} lead={es ? 'Vertex reúne las conversaciones del grupo y deja espacio para que cada comunidad tenga su propio ritmo.' : 'Vertex brings group conversations together and gives every community room to find its own rhythm.'}/><div className="intro-side"><div className="mini-thread"><div className="thread-line"><Character index={1} size="sm"/><span><b>Mimi</b><small>{es ? 'ha reaccionado con' : 'reacted with'}</small></span><i>♥</i></div><div className="thread-line"><Character index={4} size="sm"/><span><b>Luma</b><small>{es ? 'ha respondido a' : 'replied to'}</small></span><strong>{es ? '“ahí nos vemos”' : '“see you there”'}</strong></div></div><p>{es ? 'Un hilo de conversación ilustrativo. Las funciones de la aplicación siguen en desarrollo.' : 'An illustrative conversation thread. App features are still in development.'}</p></div></motion.section>

    <section className="world-community" id="communities"><div ref={orbitRef} className="community-art"><div className="orbit orbit--a"/><div className="orbit orbit--b"/><div className="community-note community-note--top"><span>✳</span><b>{es ? 'cada grupo, su mundo' : 'every group, its own world'}</b></div>{FRIENDS.map((f,i)=><OrbitCharacter key={f.name} index={i}/>)}<div className="community-note community-note--bottom"><span>#</span> peli-y-pizza <i>↗</i></div></div><motion.div className="community-copy" {...inView}><p className="eyebrow">02 / {es ? 'COMUNIDADES' : 'COMMUNITIES'}</p><h2>{es ? <>Un espacio<br/>para cada <em>“nosotros”.</em></> : <>A space for<br/>every <em>“us”.</em></>}</h2><p>{es ? 'De un grupo de amigos a una comunidad con canales y roles: cada espacio puede tomar su propio tono.' : 'From a group of friends to a community with channels and roles: every space can find its own tone.'}</p><Link className="world-text-link" to="/register">{es ? 'Reserva tu nombre' : 'Reserve your name'} <span>→</span></Link></motion.div></section>

    <section className="world-voice" id="voice"><motion.div className="voice-copy" {...inView}><p className="eyebrow">03 / {es ? 'VOZ' : 'VOICE'}</p><h2>{es ? <>Entra un momento.<br/><em>Quédate un rato.</em></> : <>Drop in for a bit.<br/><em>Stay a while.</em></>}</h2><p>{es ? 'Una sala de voz se siente mejor cuando todo el grupo sabe quién está y la conversación fluye.' : 'A voice room feels better when everyone knows who’s there and the conversation can flow.'}</p><p className="small-disclaimer">{es ? 'La comunicación en tiempo real se está validando; esta escena es ilustrativa.' : 'Real-time communication is being validated; this scene is illustrative.'}</p></motion.div><div className="voice-scene"><div className="voice-scene-top"><span><i/> {es ? 'Sala de ejemplo' : 'Example room'}</span><span>00:18:24</span></div><div className="voice-people">{[1,2,0].map((x,i)=><div className={`voice-person voice-person--${i}`} key={x}><Character index={x} size="md"/><span>{FRIENDS[x].name}</span>{i===1&&<div className="sound-wave"><i/><i/><i/><i/><i/></div>}</div>)}</div><div className="voice-controls"><span>⌕</span><span>◖</span><span className="voice-leave">↗</span></div><div className="voice-scribble">{es ? 'hola, hola 👋' : 'hey, hey 👋'}</div></div></section>

    <section className="world-free" id="free"><div className="free-copy"><p className="eyebrow">04 / {es ? 'TU ESPACIO' : 'MAKE IT YOURS'}</p><h2>{es ? <>Tu espacio<br/>tiene <em>tu estilo.</em></> : <>Your space,<br/><em>your style.</em></>}</h2><p>{es ? 'Personaliza tu perfil y tu comunidad. Reservar un nombre es gratis; los iconos y banners animados de servidores también.' : 'Make your profile and community feel like yours. Username reservation is free; animated server icons and banners are free too.'}</p><Link className="world-text-link" to="/register">{es ? 'Encuentra tu nombre' : 'Find your name'} <span>→</span></Link></div><div className="style-board"><div className="style-window"><div className="style-window-head"><span>Mi espacio</span><b>•••</b></div><div className="style-banner"><span>hola, soy nori ✨</span><Character index={3} size="md"/></div><div className="style-profile"><Character index={3} size="md"/><div><b>Nori</b><small>{es ? 'un poco de todo' : 'a bit of everything'}</small></div><span className="style-presence">● {es ? 'por aquí' : 'around'}</span></div><div className="style-swatches"><i/><i/><i/><i/><span>{es ? 'COLORES DE MI ESPACIO' : 'MY SPACE COLORS'}</span></div></div><div className="free-stamp">{es ? 'Lo básico es gratis' : 'The basics are free'}<span>✳</span></div></div></section>

    <section className="world-news" id="news"><div className="section-bar"><SectionTitle overline={es ? '05 / DEL EQUIPO' : '05 / FROM THE TEAM'} title={es ? <>Lo último<br/><em>de Vertex.</em></> : <>The latest<br/><em>from Vertex.</em></>} lead={es ? 'Novedades verificadas, publicadas desde Vertex Studio.' : 'Confirmed updates, published from Vertex Studio.'}/><Link className="world-text-link" to="/news">{es ? 'Todas las novedades' : 'All updates'} <span>→</span></Link></div>{news.length ? <div className="news-ribbon">{news.slice(0,3).map((post,i)=><Link to={`/news/${post.slug}`} key={post.id} className={`news-item ${i===0?'news-item--feature':''}`}><span className={`news-swatch news-swatch--${i}`}><Character index={i===0?0:i===1?2:4} size={i===0?'md':'sm'}/><small>{categoryName(post.category)}</small></span><span className="news-meta">{categoryName(post.category)} {post.publishedAt ? `· ${date(post.publishedAt)}` : ''}</span><b>{post.title}</b><p>{post.summary}</p><span className="news-arrow">↗</span></Link>)}</div> : <div className="quiet-state">{newsReady ? (es ? 'Las novedades confirmadas aparecerán aquí.' : 'Confirmed updates will appear here.') : (es ? 'Consultando las novedades…' : 'Checking for updates…')}</div>}</section>

    <section className="world-listens" id="listens"><div className="listen-visual"><div className="listen-postcard"><span className="listen-tag">VERTEX ESCUCHA</span><Character index={4} size="lg"/><div><b>{es ? 'Tu idea tiene sitio aquí.' : 'Your idea has a place here.'}</b><small>{es ? 'Propuestas reales · estados transparentes' : 'Real suggestions · clear status'}</small></div></div><div className="listen-status-list"><span><i className="status-dot status-dot--open"/>{es ? 'Pendiente' : 'Pending'}<b>01</b></span><span><i className="status-dot status-dot--study"/>{es ? 'En estudio' : 'Under review'}<b>02</b></span><span><i className="status-dot status-dot--done"/>{es ? 'Implementada' : 'Implemented'}<b>03</b></span></div></div><motion.div className="listen-copy" {...inView}><p className="eyebrow">06 / {es ? 'VERTEX ESCUCHA' : 'VERTEX LISTENS'}</p><h2>{es ? <>La comunidad<br/>también <em>decide.</em></> : <>The community<br/>helps us <em>listen.</em></>}</h2><p>{es ? 'Explora ideas, revisa su estado y, si tu correo está verificado, participa con propuestas, votos y comentarios.' : 'Explore ideas and follow their status. With a verified email, you can contribute, vote and comment.'}</p><Link className="world-button world-button--paper" to="/suggestions">{es ? 'Ir a Vertex Escucha' : 'Visit Vertex Listens'} <span>↗</span></Link></motion.div></section>
    {suggestions.length > 0 && <section className="real-ideas" aria-label={es ? 'Propuestas públicas reales' : 'Real public suggestions'}><p className="eyebrow">{es ? 'PROPUESTAS PÚBLICAS' : 'PUBLIC SUGGESTIONS'}</p>{suggestions.slice(0,3).map(item=><Link to="/suggestions" key={item.id}><span>{item.status.replaceAll('_',' ')}</span><b>{item.title}</b><small>↑ {item.votes} · {item.comments} {es?'comentarios':'comments'}</small></Link>)}</section>}

    <section className="world-netrex" id="netrex"><div className="netrex-mark">N<span>✳</span></div><div><p className="eyebrow">07 / VERTEX + NETREX</p><h2>{es ? <>Primero, que sea<br/><em>de todos.</em></> : <>First, make it<br/><em>for everyone.</em></>}</h2><p>{es ? 'Vertex es gratis para descargar y usar en lo básico. Netrex es una suscripción opcional; estamos revisando sus ventajas.' : 'Vertex is free to download and use for the basics. Netrex is optional; its benefits are being reviewed.'}</p><Link className="world-text-link" to="/netrex">{es ? 'Conoce Netrex' : 'Explore Netrex'} <span>→</span></Link></div></section>

    <section className="world-faq" id="faq"><div><p className="eyebrow">08 / FAQ</p><h2>{es ? <>Preguntas<br/><em>frecuentes.</em></> : <>A few good<br/><em>questions.</em></>}</h2></div><div className="faq-lines">{(es ? [
      ['¿Vertex es gratis?', 'Sí. Vertex es gratuito para descargar y usar en sus funciones básicas. Las suscripciones premium son opcionales.'],
      ['¿Reservar mi nickname cuesta algo?', 'No. Reservar un nickname es gratuito y se guarda en la cuenta Vertex del backend.'],
      ['¿Puedo usar la misma cuenta en la aplicación?', 'La reserva usa la identidad canónica del backend Vertex, pensada para compartir la cuenta con la futura aplicación.'],
      ['¿Los banners e iconos animados son premium?', 'No. Los iconos y banners animados de servidores serán gratuitos.'],
      ['¿Necesito correo para reservar ahora?', 'No. La reserva anticipada usa nick y contraseña. Guarda el código de recuperación de un solo uso; la verificación por correo aún no está disponible.'],
      ['¿Cuándo llegará la verificación por correo?', 'Vertex está preparando su dominio oficial. La avisaremos cuando esté disponible; no hay una fecha confirmada.'],
    ] : [
      ['Is Vertex free?', 'Yes. Vertex is free to download and use for its basic features. Premium subscriptions are optional.'],
      ['Does username reservation cost anything?', 'No. Username reservation is free and stored with your Vertex backend account.'],
      ['Can I use the same account in the app?', 'The reservation uses Vertex’s canonical backend identity, intended to be shared with the future app.'],
      ['Are animated banners and icons premium?', 'No. Animated server icons and banners will be free.'],
      ['Do I need email to reserve a nickname right now?', 'No. Early reservations use a username and password. Save the one-time recovery code; email verification is not available yet.'],
      ['When will email verification be available?', 'Vertex is preparing its official domain. We will announce it when it is ready; no date is confirmed.'],
    ]).map(([q,a],i)=><details key={q}><summary><span>0{i+1}</span>{q}<b>＋</b></summary><p>{a}</p></details>)}</div></section>

    <section className="world-ending"><div className="ending-friends">{[0,1,2,3,4].map(i=><Character key={i} index={i} size="md"/>)}</div><p className="eyebrow">VERTEX / {es ? 'CUANDO QUIERAS, AQUÍ ESTAMOS' : 'WHENEVER YOU’RE READY'}</p><h2>{es ? <>Guarda tu nombre.<br/><em>Trae a tu gente.</em></> : <>Save your name.<br/><em>Bring your people.</em></>}</h2><Link to="/register" className="world-button world-button--paper">{es ? 'Reservar mi nombre' : 'Reserve your name'} <span>↗</span></Link><p className="ending-note">{es ? 'Gratis ahora. Sin fechas de lanzamiento anunciadas.' : 'Free to reserve. No launch date announced.'}</p></section>
    <footer className="world-footer"><Link to="/" className="footer-wordmark"><span className="footer-mark"><VertexMark className="h-5 w-5"/></span>vertex</Link><span>© Vertex</span><nav><Link to="/news">{es?'Novedades':'Updates'}</Link><Link to="/suggestions">{es?'Vertex Escucha':'Vertex Listens'}</Link><Link to="/support">{es?'Soporte':'Support'}</Link><Link to="/netrex">Netrex</Link><Link to="/terms">{es?'Términos':'Terms'}</Link><Link to="/privacy">{es?'Privacidad':'Privacy'}</Link></nav><Link to={account?'/account':'/login'}>{account?(es?'Mi cuenta':'My account'):(es?'Iniciar sesión':'Sign in')} ↗</Link></footer>
  </main>;
}

export function ArticleArt({ imageUrl, slug, title, className = '' }: { imageUrl: string | null; slug: string; title?: string; className?: string }) {
  const match = imageUrl?.match(/^(\/news-art\/[\w.-]+\.(?:png|webp))(?:#tile-(\d+))?$/i);
  if (match) {
    const tile = Number(match[2] ?? 0);
    return <div className={`news-art ${className}`} style={{ backgroundImage: `url(${match[1]})`, backgroundPosition: `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%` }} role="img" aria-label=""/>;
  }
  const index = NEWS_CHARACTER[slug] ?? Math.abs([...slug].reduce((a,c)=>a+c.charCodeAt(0),0)) % 5;
  return <div className={`news-art news-art--character news-art--editorial ${className}`} data-cover={index}><div className="news-cover-lines" aria-hidden="true"/><Character index={index} size="lg"/><span className="news-cover-kicker">VERTEX / {FRIENDS[index].name}</span><b>{title ?? slug.replaceAll('-',' ')}</b><i aria-hidden="true">↗</i></div>;
}
