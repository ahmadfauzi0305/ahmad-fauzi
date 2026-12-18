'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface MaskTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  delay?: number;
  /** Controlled playback. Omit to reveal when scrolled into view. */
  play?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function MaskText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  play,
}: MaskTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;
  const MotionTag = as === 'h1' ? motion.h1 : as === 'p' ? motion.p : motion.h2;

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(' ');

  const playback =
    play === undefined
      ? {
          initial: 'hidden' as const,
          whileInView: 'visible' as const,
          viewport: { once: false, amount: 0.35 },
        }
      : {
          initial: 'hidden' as const,
          animate: play ? ('visible' as const) : ('hidden' as const),
        };

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: delay } },
      }}
      {...playback}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`}>
            {/* Padding keeps descenders from being clipped by the mask */}
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: '110%' },
                  visible: { y: '0%', transition: { duration: 0.75, ease: EASE } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </MotionTag>
  );
}
