import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useI18n, LanguageTransition } from '@/i18n';
import { EASE_PREMIUM } from '@/lib/motion';
import { VertexMascot } from '@/components/system/VertexMascot';
import { VertexMark } from '@/components/layout/Nav';

const reveal = { hidden: { opacity: 0, y: 22 }, shown: { opacity: 1, y: 0 } };

function ProductWindow() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const transition = { duration: reduce ? 0 : .72, ease: EASE_PREMIUM };
  return <motion.div initial={reduce ? false : { opacity: 0, y: 30, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ ...transition, delay: .16 }} className="relative mx-auto w-full max-w-[620px]">
    <div className="vertex-product-shadow absolute -inset-8 rounded-[45px]" aria-hidden="true" />
    <div className="vertex-window relative overflow-hidden rounded-[24px] border border-white/[.13] bg-[#101310] shadow-[0_36px_110px_rgba(0,0,0,.52)] sm:rounded-[30px]">
      <div className="flex h-11 items-center gap-2 border-b border-white/[.07] px-4 sm:h-12 sm:px-5">
        <span className="h-2 w-2 rounded-full bg-[#f2a28b]" /><span className="h-1.5 w-1.5 rounded-full bg-white/20" /><span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="ml-auto font-mono text-[8px] uppercase tracking-[.18em] text-[#777e75]">VERTEX / {t.landing.previewTag}</span>
      </div>
      <div className="grid min-h-[300px] grid-cols-[48px_1fr] sm:min-h-[380px] sm:grid-cols-[62px_150px_1fr]">
        <aside className="flex flex-col items-center gap-3 border-r border-white/[.07] bg-[#0b0d0b] py-4 sm:gap-4 sm:py-5">
          <div className="grid h-8 w-8 place-items-center rounded-[11px] bg-[#f2a28b] text-[#10140b] sm:h-9 sm:w-9"><VertexMark className="h-6 w-6" /></div>
          <span className="h-px w-5 bg-white/10" />
          {[0, 1, 2].map((n) => <span key={n} className={`grid h-8 w-8 place-items-center rounded-[11px] border border-white/[.08] text-[10px] ${n === 0 ? 'bg-[#222820] text-[#d8ff9b]' : 'bg-[#151815] text-[#777d75]'}`}>{['◒', '✳', '＋'][n]}</span>)}
          <span className="mt-auto grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-[#181b18] text-[10px] text-[#b8c5ae]">V</span>
        </aside>
        <aside className="hidden border-r border-white/[.07] bg-[#121512] p-4 sm:block">
          <div className="flex items-center justify-between"><span className="text-[12px] font-semibold text-[#e9ede6]">{t.landing.spacesLabel}</span><span className="text-lg leading-none text-[#9ca295]">＋</span></div>
          <p className="mt-6 font-mono text-[8px] uppercase tracking-[.18em] text-[#70766d]">{t.landing.spacesYou}</p>
          <div className="mt-3 space-y-1.5">
            {[t.landing.previewChannel, 'studio', 'weekend'].map((name, i) => <div key={name} className={`flex items-center gap-2.5 rounded-lg px-2 py-2 text-[10px] ${i === 0 ? 'bg-white/[.06] text-white' : 'text-[#949990]'}`}><span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-[#f2a28b]' : 'bg-[#52594f]'}`} />{name}</div>)}
          </div>
          <div className="mt-7 border-t border-white/[.07] pt-4"><p className="font-mono text-[8px] uppercase tracking-[.18em] text-[#70766d]">{t.landing.channels}</p><p className="mt-3 text-[10px] text-[#aeb3aa]"># {t.landing.previewChannel}</p><p className="mt-2 text-[10px] text-[#73796f]">◉ {t.landing.voiceLabel}</p></div>
        </aside>
        <section className="relative flex min-w-0 flex-col bg-[radial-gradient(ellipse_at_68%_0%,rgba(242,162,139,.055),transparent_42%)] p-3.5 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/[.07] pb-3 sm:pb-4"><div className="flex min-w-0 items-center gap-2"><span className="text-[#f2a28b]">#</span><span className="truncate text-[11px] font-semibold text-[#e8ebe5]">{t.landing.previewChannel}</span></div><div className="flex gap-2 text-[#7d8479]"><span>⌕</span><span>···</span></div></div>
          <div className="flex flex-1 flex-col justify-end gap-3 py-5 sm:gap-4 sm:py-7">
            <div className="flex items-start gap-2.5 sm:gap-3"><div className="grid h-7 w-7 shrink-0 place-items-center rounded-[9px] bg-[#d7c5a1] text-[9px] font-semibold text-[#26231f]">M</div><div><div className="mb-1.5 flex items-baseline gap-2"><span className="text-[10px] font-semibold text-[#e8ebe5]">Mika</span><span className="font-mono text-[7px] text-[#747b70]">20:14</span></div><p className="text-[10px] leading-relaxed text-[#b7bcb3] sm:text-[11px]">{t.landing.messageOne}</p></div></div>
            <div className="flex items-start gap-2.5 sm:gap-3"><div className="grid h-7 w-7 shrink-0 place-items-center rounded-[9px] bg-[#b8c8af] text-[9px] font-semibold text-[#20251d]">J</div><div><div className="mb-1.5 flex items-baseline gap-2"><span className="text-[10px] font-semibold text-[#e8ebe5]">Jules</span><span className="font-mono text-[7px] text-[#747b70]">20:15</span></div><p className="text-[10px] leading-relaxed text-[#b7bcb3] sm:text-[11px]">{t.landing.messageTwo}</p></div></div>
            <div className="flex items-start gap-2.5 sm:gap-3"><div className="grid h-7 w-7 shrink-0 place-items-center rounded-[9px] bg-[#f2a28b] text-[9px] font-semibold text-[#242b1d]">V</div><div><div className="mb-1.5 flex items-baseline gap-2"><span className="text-[10px] font-semibold text-[#e8ebe5]">Vertex</span><span className="font-mono text-[7px] text-[#747b70]">20:16</span></div><p className="text-[10px] leading-relaxed text-[#b7bcb3] sm:text-[11px]">{t.landing.messageThree}</p></div></div>
          </div>
          <div className="flex h-9 items-center rounded-xl border border-white/[.08] bg-white/[.025] px-3 text-[9px] text-[#747b70] sm:h-10 sm:text-[10px]">{t.landing.messagePlaceholder} #{t.landing.previewChannel}<span className="ml-auto text-[#8d9588]">＋</span></div>
        </section>
      </div>
    </div>
    <motion.div initial={reduce ? false : { opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .8, duration: .5 }} className="absolute -right-3 -top-7 hidden items-center gap-2 rounded-full border border-white/10 bg-[#171b15] px-3 py-2 shadow-xl sm:flex"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#f2a28b]/15 text-[#f2a28b]">✳</span><span className="font-mono text-[8px] uppercase tracking-[.12em] text-[#c4c9c0]">{t.landing.previewFoot}</span></motion.div>
    <div className="absolute -bottom-5 -left-4 hidden h-24 w-24 items-center justify-center rounded-full border border-white/[.1] bg-[#141714] shadow-2xl sm:flex"><VertexMascot size={92} /></div>
  </motion.div>;
}

function LandingQuestions() {
  const { lang } = useI18n();
  const questions = lang === 'es' ? [
    ['¿Qué es Vertex?', 'Vertex es una aplicación de comunicación en desarrollo para conversar por mensajes, comunidades y voz.'],
    ['¿El nombre que elija aquí servirá en la aplicación?', 'Sí. La web y la aplicación usan la misma cuenta Vertex y el username queda guardado en el backend.'],
    ['¿Cuándo estará disponible?', 'Vertex sigue en desarrollo. Todavía no hay una fecha de lanzamiento anunciada.'],
  ] : [
    ['What is Vertex?', 'Vertex is a communication app in development for messages, communities and voice.'],
    ['Will this username work in the app?', 'Yes. The website and app use the same Vertex account, and the username is stored by the backend.'],
    ['When will Vertex be available?', 'Vertex is still in development. No launch date has been announced.'],
  ];
  return <section id="questions" className="scroll-mt-28 border-t border-white/[.08] px-5 py-20 sm:px-8 sm:py-28">
    <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-20">
      <div><p className="vertex-kicker">{lang === 'es' ? 'PREGUNTAS' : 'A FEW THINGS'}</p><h2 className="mt-4 max-w-sm font-display text-4xl leading-[.98] tracking-[-.05em] text-[#f3f5ef] sm:text-5xl">{lang === 'es' ? 'Antes de entrar.' : 'Before you step in.'}</h2></div>
      <div>{questions.map(([question, answer]) => <details key={question} className="group border-b border-white/[.09] py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-sm font-medium text-[#e6e9e2] marker:hidden sm:text-base"><span>{question}</span><span aria-hidden="true" className="text-lg text-[#9ba495] transition-transform group-open:rotate-45">＋</span></summary><p className="max-w-xl pt-4 text-sm leading-6 text-[#a8ada4]">{answer}</p></details>)}</div>
    </div>
  </section>;
}

export function VertexStory() {
  const { t, lang } = useI18n();
  const reduce = useReducedMotion();
  const voiceRef = useRef<HTMLElement | null>(null);
  const voiceInView = useInView(voiceRef, { margin: '120px' });
  return <>
    <section id="product" className="relative isolate flex min-h-[100svh] scroll-mt-20 flex-col overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 lg:justify-center lg:pb-20">
      <div className="vertex-orbit vertex-orbit-one" aria-hidden="true" /><div className="vertex-orbit vertex-orbit-two" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] items-center gap-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-12 xl:gap-16">
        <div className="max-w-[620px]">
          <motion.p variants={reveal} initial={reduce ? false : 'hidden'} animate="shown" transition={{ duration: reduce ? 0 : .55, ease: EASE_PREMIUM }} className="vertex-kicker flex items-center gap-3"><span className="h-px w-8 bg-[#f2a28b]" /><LanguageTransition>{t.landing.eyebrow}</LanguageTransition></motion.p>
          <motion.h1 initial={reduce ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .8, ease: EASE_PREMIUM, delay: .08 }} className="mt-7 whitespace-pre-line font-display text-[clamp(3.65rem,12.5vw,7.8rem)] font-medium leading-[.82] tracking-[-.078em] text-[#f4f6f0]">{t.landing.title}</motion.h1>
          <motion.p initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .55, delay: .25 }} className="mt-7 max-w-[430px] text-[15px] leading-7 text-[#b0b6ab] sm:mt-8 sm:text-lg sm:leading-8"><LanguageTransition>{t.landing.subtitle}</LanguageTransition></motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .5, delay: .36 }} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-10">
            <Link to="/register" className="vertex-cta group inline-flex h-12 items-center gap-7 rounded-full bg-[#f2a28b] pl-5 pr-4 text-[13px] font-semibold text-[#161b0e] transition-all hover:bg-[#ffb9a2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2a28b] sm:h-[54px] sm:pl-6 sm:pr-5"><LanguageTransition>{t.landing.reserve}</LanguageTransition><span className="grid h-8 w-8 place-items-center rounded-full bg-[#18210d]/10 transition-transform group-hover:translate-x-0.5">↗</span></Link>
            <a href="#spaces" className="inline-flex items-center gap-2 py-2 text-xs font-medium text-[#c3c8bf] transition-colors hover:text-white"><span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-[9px]">↓</span><LanguageTransition>{t.landing.scroll}</LanguageTransition></a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }} className="mt-7 text-xs text-[#aeb5a8]"><LanguageTransition>{t.landing.signIn}</LanguageTransition> <Link to="/login" className="ml-1 font-medium text-[#eef1e8] underline decoration-white/25 underline-offset-4 hover:decoration-[#f2a28b]">{lang === 'es' ? 'Inicia sesión' : 'Sign in'}</Link></motion.div>
        </div>
        <div className="relative pb-3 pl-1 pt-1 sm:px-4 sm:py-8 lg:pl-0 lg:pr-2"><ProductWindow /></div>
      </div>
      <div aria-hidden="true" className="relative z-10 mx-auto mt-12 flex w-full max-w-[1320px] items-center justify-between border-t border-white/[.08] pt-4 font-mono text-[8px] uppercase tracking-[.18em] text-[#747b70] sm:mt-auto sm:pt-5"><span>VERTEX / COMMUNICATION</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#f2a28b]" />{t.nav.inDevelopment}</span></div>
    </section>

    <section id="spaces" className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:py-36">
      <div aria-hidden="true" className="vertex-section-line absolute left-1/2 top-0 h-20 w-px -translate-x-1/2" />
      <div className="mx-auto grid max-w-[1180px] items-end gap-10 lg:grid-cols-[.88fr_1.12fr] lg:gap-20">
        <motion.div initial={reduce ? false : 'hidden'} whileInView="shown" viewport={{ once: true, margin: '-80px' }} variants={reveal} transition={{ duration: reduce ? 0 : .7, ease: EASE_PREMIUM }}>
          <p className="vertex-kicker">{t.landing.storyLabel}</p><h2 className="mt-5 max-w-[560px] whitespace-pre-line font-display text-[clamp(2.7rem,7vw,5.5rem)] font-medium leading-[.92] tracking-[-.065em] text-[#f0f3ec]">{t.landing.storyTitle}</h2><p className="mt-6 max-w-[450px] text-sm leading-7 text-[#aab0a6] sm:text-base"><LanguageTransition>{t.landing.storyBody}</LanguageTransition></p>
        </motion.div>
        <motion.div initial={reduce ? false : { opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: reduce ? 0 : .8, ease: EASE_PREMIUM }} className="relative min-h-[270px] overflow-hidden border-y border-white/[.1] py-5 sm:min-h-[330px] sm:py-8">
          <div aria-hidden="true" className="absolute inset-0 vertex-grid opacity-50" />
          <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-5">
            <div className="relative z-10 flex min-h-[180px] flex-col justify-between rounded-[22px] border border-white/[.1] bg-[#111411] p-4 sm:min-h-[235px] sm:p-6"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2a28b]/10 text-sm text-[#f2a28b]">✳</span><div><p className="font-mono text-[8px] uppercase tracking-[.18em] text-[#899184]">01 / {t.landing.textLabel}</p><p className="mt-2 font-display text-xl tracking-tight text-[#e8ece4] sm:text-2xl">{t.landing.messageOne}</p></div><span className="text-[10px] text-[#949b90]">↳ {t.landing.messageTwo}</span></div>
            <span aria-hidden="true" className="relative z-10 grid h-8 w-8 place-items-center rounded-full border border-[#f2a28b]/30 bg-[#141812] text-[12px] text-[#f2a28b] sm:h-10 sm:w-10">↗</span>
            <div className="relative z-10 flex min-h-[180px] flex-col justify-between rounded-[22px] border border-white/[.1] bg-[#111411] p-4 sm:min-h-[235px] sm:p-6"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#d8b98a]/10 text-[12px] text-[#d8b98a]">⌂</span><div><p className="font-mono text-[8px] uppercase tracking-[.18em] text-[#899184]">02 / {t.landing.spacesLabel}</p><p className="mt-2 font-display text-xl tracking-tight text-[#e8ece4] sm:text-2xl">{t.landing.previewChannel}</p></div><div className="flex -space-x-1.5"><span className="grid h-6 w-6 place-items-center rounded-full border border-[#111411] bg-[#f2a28b] text-[8px] text-[#252b1c]">M</span><span className="grid h-6 w-6 place-items-center rounded-full border border-[#111411] bg-[#c6b09b] text-[8px] text-[#25211e]">J</span><span className="grid h-6 w-6 place-items-center rounded-full border border-[#111411] bg-[#aebca4] text-[8px] text-[#252b1c]">V</span><span className="ml-2 self-center text-[9px] text-[#92998e]">{t.landing.voiceLabel}</span></div></div>
          </div>
          <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/[.08] pt-3 font-mono text-[8px] uppercase tracking-[.16em] text-[#747b70]"><span>VERTEX / {t.landing.previewFoot}</span><span>↘</span></div>
        </motion.div>
      </div>
    </section>

    <section id="voice" ref={voiceRef} className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1180px] overflow-hidden rounded-[28px] border border-white/[.1] bg-[#111411] lg:grid-cols-[1fr_.85fr] lg:rounded-[38px]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: reduce ? 0 : .7, ease: EASE_PREMIUM }} className="p-6 sm:p-10 lg:p-14">
          <p className="vertex-kicker">{t.landing.connectionLabel}</p><h2 className="mt-5 max-w-lg whitespace-pre-line font-display text-[clamp(2.7rem,6.5vw,5rem)] font-medium leading-[.93] tracking-[-.065em] text-[#f0f3ec]">{t.landing.connectionTitle}</h2><p className="mt-6 max-w-md text-sm leading-7 text-[#aab0a6] sm:text-base"><LanguageTransition>{t.landing.connectionBody}</LanguageTransition></p>
          <div className="mt-8 space-y-2"><p className="flex items-center gap-3 text-xs text-[#d4d8cf]"><span className="h-1.5 w-1.5 rounded-full bg-[#f2a28b]" />{t.landing.voiceReady}</p><p className="flex items-center gap-3 text-xs text-[#82897e]"><span className="h-1.5 w-1.5 rounded-full bg-[#666d62]" />{t.landing.videoLater}</p></div>
        </motion.div>
        <div aria-hidden="true" className="relative flex min-h-[300px] items-center justify-center overflow-hidden border-t border-white/[.08] bg-[#0d100d] p-5 sm:p-8 lg:min-h-[390px] lg:border-l lg:border-t-0">
          <div className="absolute inset-0 vertex-grid opacity-25" />
          <div className={`vertex-sound-orbit absolute h-[220px] w-[220px] rounded-full border border-white/[.08] sm:h-[300px] sm:w-[300px] ${voiceInView && !reduce ? 'vertex-sound-orbit-active' : ''}`} /><div className={`vertex-sound-orbit vertex-sound-orbit-alt absolute h-[155px] w-[155px] rounded-full border border-white/[.1] sm:h-[220px] sm:w-[220px] ${voiceInView && !reduce ? 'vertex-sound-orbit-active' : ''}`} />
          <div className="relative z-10 w-full max-w-[410px] rounded-[26px] border border-white/[.12] bg-[#111511]/95 p-4 shadow-[0_25px_80px_rgba(0,0,0,.4)] sm:p-5">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-3"><div><p className="font-mono text-[8px] uppercase tracking-[.17em] text-[#8b9387]">{lang === 'es' ? 'MUESTRA VISUAL' : 'VISUAL SAMPLE'}</p><p className="mt-1 text-xs font-medium text-[#e7ece3]"># {t.landing.voiceLabel}</p></div><span className="flex items-center gap-1.5 rounded-full border border-[#f2a28b]/20 bg-[#f2a28b]/[.06] px-2.5 py-1 font-mono text-[8px] uppercase text-[#ffc2ad]"><i className="h-1.5 w-1.5 rounded-full bg-[#f2a28b]" />{lang === 'es' ? 'En conversación' : 'In conversation'}</span></div>
            <div className="flex items-center gap-3 py-5"><div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-[18px] border border-[#f2a28b]/30 bg-[#f2a28b]/10 font-display text-xl text-[#e7f8ce] shadow-[0_0_30px_rgba(242,162,139,.08)]">M<span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full border-2 border-[#111511] bg-[#f2a28b] text-[8px] text-[#18200e]">♪</span></div><div className="min-w-0 flex-1"><div className="flex items-baseline justify-between gap-2"><span className="text-[11px] font-medium text-[#e5e9e1]">Mika</span><span className="font-mono text-[7px] text-[#7c8478]">{lang === 'es' ? 'hablando' : 'speaking'}</span></div><div className="mt-2 flex h-7 items-center gap-[3px]">{[8,14,20,11,24,16,10,19,13,22,9,16,7,18,11,21,8,14,6,12,17,8,13,6].map((height, i) => <motion.i key={i} className="h-6 w-1 flex-1 origin-center rounded-full bg-[#f2a28b]" animate={reduce || !voiceInView ? { scaleY: .3 } : { scaleY: [.2, height / 24, .33] }} transition={reduce || !voiceInView ? { duration: 0 } : { duration: 1.15, repeat: Infinity, repeatType: 'mirror', delay: (i % 8) * .08, ease: 'easeInOut' }} />)}</div></div></div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[.08] pt-3"><div className="flex -space-x-2"><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#111511] bg-[#b8c8af] text-[8px] font-semibold text-[#20251d]">J</span><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#111511] bg-[#d7c5a1] text-[8px] font-semibold text-[#26231f]">V</span><span className="ml-2 self-center text-[9px] text-[#9aa194]">{lang === 'es' ? '3 en el canal' : '3 in the room'}</span></div><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full border border-white/[.1] text-[12px] text-[#b8c0b4]">⌕</span><span className="grid h-8 w-8 place-items-center rounded-full bg-[#f2a28b] text-[13px] text-[#17200f]">⌁</span></div></div>
          </div>
          <span className="absolute bottom-4 right-5 font-mono text-[8px] uppercase tracking-[.18em] text-[#747b70]">VERTEX / VOICE</span>
        </div>
      </div>
    </section>

    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1180px] border-y border-white/[.1] py-10 sm:py-16">
        <p className="vertex-kicker">{t.landing.finalLabel}</p><div className="mt-5 grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div><h2 className="whitespace-pre-line font-display text-[clamp(3.2rem,9vw,7.2rem)] font-medium leading-[.84] tracking-[-.075em] text-[#f3f5ef]">{t.landing.finalTitle}</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#aab0a6] sm:text-base"><LanguageTransition>{t.landing.finalBody}</LanguageTransition></p></div><Link to="/register" className="vertex-cta group inline-flex h-12 w-fit items-center gap-7 rounded-full bg-[#f2a28b] pl-5 pr-4 text-[13px] font-semibold text-[#161b0e] transition-all hover:bg-[#ffb9a2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2a28b] sm:h-[54px] sm:pl-6 sm:pr-5"><LanguageTransition>{t.landing.finalCta}</LanguageTransition><span className="grid h-8 w-8 place-items-center rounded-full bg-[#18210d]/10 transition-transform group-hover:translate-x-0.5">↗</span></Link></div>
      </div>
    </section>
    <LandingQuestions />
    <footer className="border-t border-white/[.08] px-5 py-7 sm:px-8"><div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4"><a href="/" className="flex items-center gap-2"><VertexMark className="h-7 w-7 text-white" /><span className="font-mono text-[10px] font-semibold tracking-[.18em] text-[#c8ccc4]">VERTEX</span></a><p className="text-[10px] text-[#838a80]"><LanguageTransition>{t.landing.legalNote}</LanguageTransition></p><div className="flex gap-4 text-[10px] text-[#a0a69b]"><Link to="/support" className="hover:text-white">{t.account.supportLabel}</Link><a href="https://github.com/Gtnnn12" target="_blank" rel="noreferrer" className="hover:text-white">GitHub ↗</a></div></div></footer>
  </>;
}
