'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { portfolioData } from '@/data/portfolio';

const STORAGE_KEY = 'af_portfolio_intro_seen';
const DURATION_MS = 1400;

export default function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const finishedRef = useRef(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(tiltX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(tiltY, { stiffness: 180, damping: 24, mass: 0.4 });

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Abaikan jika mode privat memblokir sessionStorage
    }
    window.setTimeout(() => {
      setVisible(false);
    }, 180);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    setVisible(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / DURATION_MS);
      const eased = 1 - Math.pow(1 - raw, 3);
      const nextVal = Math.round(eased * 100);
      setProgress(nextVal);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishIntro();
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [finishIntro]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const normX = (e.clientX / window.innerWidth - 0.5) * 2;
    const normY = (e.clientY / window.innerHeight - 0.5) * 2;
    tiltX.set(normX * 14);
    tiltY.set(normY * 10);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const { profile } = portfolioData;
  const formatted = String(progress).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          role="dialog"
          aria-modal="true"
          aria-label="Memuat portofolio Ahmad Fauzi"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] },
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={finishIntro}
          className="fixed inset-0 z-[70] flex flex-col justify-between border-b border-bone/10 bg-[#080A09] px-5 py-6 select-none sm:px-8 sm:py-8"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
            <span className="font-display text-sm font-semibold tracking-wide text-bone">
              {profile.shortTag}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                finishIntro();
              }}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-control-border bg-obsidian-900 px-4 py-2 text-xs font-medium text-sage transition-colors hover:border-signal hover:text-bone active:bg-obsidian-800"
            >
              Lewati
            </button>
          </div>

          <div className="mx-auto w-full max-w-6xl">
            <motion.div
              style={{ x: smoothX, y: smoothY }}
              className="max-w-lg will-change-transform"
            >
              <p className="text-xs font-medium text-sage sm:text-sm">
                {profile.department}, {profile.institution}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-bone sm:text-5xl">
                {profile.name}
              </p>
              <p className="mt-2 text-xs text-sage">
                Gerakkan kursor atau klik di mana saja untuk langsung masuk
              </p>
            </motion.div>
          </div>

          <div className="mx-auto w-full max-w-6xl">
            <div className="flex items-end justify-between gap-4 pb-4">
              <span className="font-mono text-xs text-sage">
                Menyiapkan tampilan
              </span>
              <span className="font-display text-6xl leading-none font-semibold tracking-tight tabular-nums text-bone sm:text-8xl">
                {formatted}
                <span className="ml-1 text-2xl text-signal-bright sm:text-3xl">
                  %
                </span>
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-bone/10">
              <div
                style={{ transform: `scaleX(${progress / 100})` }}
                className="h-full w-full origin-left bg-signal transition-transform duration-75 ease-out will-change-transform"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
