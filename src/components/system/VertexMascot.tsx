import { motion, useReducedMotion as useFramerReducedMotion } from 'framer-motion';

export type MascotLook = 'left' | 'right' | null;
export type MascotProp = 'ticket' | 'chat';
export type MascotMood = 'idle' | 'checking' | 'error' | 'listening' | 'thinking' | 'success';

interface VertexMascotProps {
  size?: number;
  celebrate?: boolean;
  greet?: boolean;
  look?: MascotLook;
  held?: MascotProp;
  mood?: MascotMood;
  className?: string;
}

/** Compatibility wrapper for existing support/auth interactions, now using Luma,
 * one of Vertex's official community characters. */
export function VertexMascot({ size = 160, celebrate = false, greet = false, look = null, mood = 'idle', className }: VertexMascotProps) {
  const reduced = useFramerReducedMotion();
  const expressive = celebrate || greet || mood === 'success';
  const y = reduced ? 0 : expressive ? [0, -7, 0] : mood === 'thinking' ? [0, -2, 0] : [0, -3, 0];
  const rotate = reduced ? 0 : look === 'left' ? -2 : look === 'right' ? 2 : 0;
  return (
    <motion.span
      aria-hidden="true"
      className={`vertex-mascot vertex-mascot-${mood} ${className ?? ''}`}
      style={{ width: size, height: size }}
      animate={{ y, rotate, scale: mood === 'checking' && !reduced ? [1, 1.015, 1] : 1 }}
      transition={reduced ? { duration: 0 } : expressive ? { duration: .65, ease: [0.16, 1, .3, 1] } : mood === 'checking' ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <img className="vertex-mascot-render" src="/friends/luma.webp" alt="" draggable={false} fetchPriority={size > 200 ? 'high' : undefined} />
    </motion.span>
  );
}
