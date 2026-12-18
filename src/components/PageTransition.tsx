'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Phase = 'idle' | 'cover' | 'reveal';

const PANEL_EASE = [0.76, 0, 0.24, 1] as const;
const TEXT_EASE = [0.22, 1, 0.36, 1] as const;
const HOLD_MS = 220;

export default function PageTransition() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('');
  const targetRef = useRef<HTMLElement | null>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      // Skip link keeps native behavior so focus lands in main content
      if (!hash || hash === '#' || hash === '#konten-utama') return;

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      e.preventDefault();
      if (busyRef.current) return;

      window.history.pushState(null, '', hash);

      if (prefersReducedMotion) {
        target.scrollIntoView({ block: 'start' });
        return;
      }

      busyRef.current = true;
      targetRef.current = target;
      setLabel(anchor.textContent?.trim() ?? '');
      setPhase('cover');
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [prefersReducedMotion]);

  const handleComplete = (definition: unknown) => {
    if (definition === 'cover') {
      const target = targetRef.current;
      if (target) {
        // 'instant' bypasses the html scroll-smooth class while the panel hides the jump
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      window.setTimeout(() => setPhase('reveal'), HOLD_MS);
    } else if (definition === 'reveal') {
      setPhase('idle');
      busyRef.current = false;
    }
  };

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={phase}
      variants={{
        idle: { y: '100%', transition: { duration: 0 } },
        cover: { y: '0%', transition: { duration: 0.42, ease: PANEL_EASE } },
        reveal: { y: '-100%', transition: { duration: 0.5, ease: PANEL_EASE } },
      }}
      onAnimationComplete={handleComplete}
      className={`fixed inset-0 z-[65] flex items-center justify-center border-y border-bone/10 bg-obsidian-900 ${
        phase === 'idle' ? 'pointer-events-none invisible' : ''
      }`}
    >
      <span className="block overflow-hidden px-6 pb-[0.14em]">
        <motion.span
          initial={false}
          animate={{ y: phase === 'idle' ? '110%' : '0%' }}
          transition={
            phase === 'idle'
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.1, ease: TEXT_EASE }
          }
          className="block font-display text-4xl font-semibold tracking-tight text-bone sm:text-6xl"
        >
          {label}
        </motion.span>
      </span>
    </motion.div>
  );
}
