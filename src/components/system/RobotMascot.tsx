import { motion, useReducedMotion as useFramerReducedMotion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * RobotMascot — inline SVG monochrome robot with a #57f287 green accent.
 *
 * Directional presentation mode (used on /support): the pupils and the whole
 * head group turn toward `look` ('left' | 'right' | null) with an expo ease,
 * and the held prop crossfades between a support ticket ('human') and a chat
 * bubble with a spark ('ai'). The head is its own <motion.g> with the
 * transform origin at the neck so rotation looks natural.
 *
 * Animations (all disabled under prefers-reduced-motion — reduced only swaps
 * the speech bubble content and pupil color):
 * - gentle float loop (y ±6px, 3s)
 * - eyes blink (scaleY squish every 4s)
 * - `celebrate` → happy jump + waving arm
 * - `greet` → one-time head sweep right→left (the "presentation")
 */

export type MascotLook = 'left' | 'right' | null;
export type MascotProp = 'ticket' | 'chat';

interface RobotMascotProps {
  /** Rendered pixel size (square). */
  size?: number;
  /** Fire the celebration jump + arm spin. */
  celebrate?: boolean;
  /** One-time greeting: head sweeps right→left, arm waves once. */
  greet?: boolean;
  /** Which tab the robot is looking at: 'left' (human) / 'right' (AI). */
  look?: MascotLook;
  /** Object held in the left hand: ticket (human) or chat bubble (AI). */
  held?: MascotProp;
  className?: string;
}

const LOOK_TWEEN = { duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

/** Chat-bubble-with-spark prop (IA tab). */
function ChatProp() {
  return (
    <g>
      <path
        d="M22 108 h18 a5 5 0 0 1 5 5 v10 a5 5 0 0 1 -5 5 h-9 l-6 6 v-6 h-3 a5 5 0 0 1 -5 -5 v-10 a5 5 0 0 1 5 -5 z"
        fill="#57f287"
        opacity="0.92"
      />
      {/* spark */}
      <path d="M32.5 113.5 l-3.2 5.5 h3.4 l-2.4 5.5 6.2 -7 h-3.6 l2.6 -4 z" fill="#050506" />
    </g>
  );
}

/** Support-ticket prop (human tab). */
function TicketProp() {
  return (
    <g>
      <rect x="20" y="106" width="22" height="28" rx="3" fill="#57f287" opacity="0.92" />
      <circle cx="31" cy="113" r="3" fill="#050506" />
      <rect x="25" y="120" width="12" height="2.2" rx="1.1" fill="#050506" opacity="0.75" />
      <rect x="25" y="125" width="8" height="2.2" rx="1.1" fill="#050506" opacity="0.5" />
    </g>
  );
}

export function RobotMascot({
  size = 160,
  celebrate = false,
  greet = false,
  look = null,
  held = 'ticket',
  className,
}: RobotMascotProps) {
  const reduced = useFramerReducedMotion();

  // greet: one-time head sweep — start looking right (AI tab), then left.
  const [greetPhase, setGreetPhase] = useState<'idle' | 'right' | 'left' | 'done'>(
    greet && !reduced ? 'right' : 'done',
  );
  useEffect(() => {
    if (!greet || reduced) return;
    const t1 = setTimeout(() => setGreetPhase('left'), 550);
    const t2 = setTimeout(() => setGreetPhase('done'), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [greet, reduced]);

  const effectiveLook: MascotLook =
    greetPhase === 'right' ? 'right' : greetPhase === 'left' ? 'left' : look;

  const effectiveRotate =
    !reduced && effectiveLook === 'left' ? -8 : !reduced && effectiveLook === 'right' ? 8 : 0;
  const effectivePupilDx = reduced ? 0 : effectiveLook === 'left' ? -2.6 : effectiveLook === 'right' ? 2.6 : 0;
  const effectivePupilFill = greetPhase !== 'done' || look ? '#57f287' : '#e6e6ea';

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      role="img"
      aria-hidden="true"
      animate={reduced ? undefined : celebrate ? undefined : { y: [-6, 6, -6] }}
      transition={reduced || celebrate ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* celebrate: happy hop loop */}
      <motion.g
        animate={reduced ? undefined : celebrate ? { y: [0, -14, 0] } : undefined}
        transition={reduced || celebrate ? undefined : { duration: 0.55, repeat: Infinity, ease: 'easeOut' }}
      >
        {/* antenna */}
        <line x1="80" y1="20" x2="80" y2="34" stroke="#e6e6ea" strokeWidth="3" strokeLinecap="round" />
        <motion.circle
          cx="80"
          cy="15"
          r="5"
          fill="#57f287"
          animate={reduced ? undefined : { opacity: [1, 0.5, 1] }}
          transition={reduced ? undefined : { duration: 2, repeat: Infinity }}
        />

        {/* ── head group — rotates from the neck (80,94) ── */}
        <motion.g
          style={{ originX: '80px', originY: '94px' }}
          animate={{ rotate: effectiveRotate }}
          transition={LOOK_TWEEN}
        >
          <rect x="42" y="34" width="76" height="60" rx="14" stroke="#e6e6ea" strokeWidth="3" fill="none" />

          {/* eyes — blink squish; pupils shift toward the look target */}
          <motion.g
            style={{ originX: '80px', originY: '62px' }}
            animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1] }}
            transition={reduced ? undefined : {
              duration: 0.45,
              times: [0, 0.86, 0.93, 1],
              repeat: Infinity,
              repeatDelay: 3.55,
            }}
          >
            <circle cx="64" cy="62" r="6" fill={effectivePupilFill} />
            <circle cx="96" cy="62" r="6" fill={effectivePupilFill} />
            {/* pupils (dark dots that slide within the eyes) */}
            <motion.circle
              cx={64}
              cy="62"
              r="2.4"
              fill="#050506"
              animate={{ x: effectivePupilDx }}
              transition={LOOK_TWEEN}
            />
            <motion.circle
              cx={96}
              cy="62"
              r="2.4"
              fill="#050506"
              animate={{ x: effectivePupilDx }}
              transition={LOOK_TWEEN}
            />
          </motion.g>

          {/* smile */}
          <path
            d={celebrate ? 'M70 74 Q80 82 90 74' : 'M71 74 Q80 80 89 74'}
            stroke="#e6e6ea"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>

        {/* body */}
        <rect x="52" y="100" width="56" height="34" rx="10" stroke="#e6e6ea" strokeWidth="3" fill="none" />
        <circle cx="80" cy="117" r="4" fill="#57f287" />

        {/* left arm — static, holds the prop */}
        <path d="M52 110 L36 120" stroke="#e6e6ea" strokeWidth="3" strokeLinecap="round" />

        {/* right arm — waves on celebrate / greet */}
        <motion.path
          d="M108 110 L124 118"
          stroke="#e6e6ea"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ originX: '108px', originY: '110px' }}
          animate={
            reduced
              ? undefined
              : celebrate
                ? { rotate: [0, -70, 0, -70, 0] }
                : greetPhase === 'left'
                  ? { rotate: [0, -50, 0, -50, 0] }
                  : undefined
          }
          transition={
            reduced || (!celebrate && greetPhase !== 'left')
              ? undefined
              : { duration: 0.9, repeat: celebrate ? Infinity : 1, ease: 'easeInOut' }
          }
        />

        {/* held prop — crossfade ticket ⇄ chat bubble */}
        <g transform="translate(0 0)">
          <AnimatePresence mode="wait" initial={false}>
            <motion.g
              key={held}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{ originX: '31px', originY: '120px' }}
            >
              {held === 'chat' ? <ChatProp /> : <TicketProp />}
            </motion.g>
          </AnimatePresence>
        </g>
      </motion.g>
    </motion.svg>
  );
}
