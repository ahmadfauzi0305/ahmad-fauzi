'use client';

import { useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { NAV_GLIDE_EVENT, SECTIONS, SectionMeta } from '@/lib/sectionThemes';

export default function PageTransition() {
  const prefersReducedMotion = useReducedMotion();
  const [destination, setDestination] = useState<SectionMeta | null>(null);
  const stopAnimRef = useRef<(() => void) | null>(null);
  const badgeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const cancelActiveGlide = () => {
      if (stopAnimRef.current) {
        stopAnimRef.current();
        stopAnimRef.current = null;
      }
      const mainEl = document.getElementById('konten-utama');
      if (mainEl) {
        mainEl.style.transform = '';
      }
    };

    const onUserWheelOrTouch = () => {
      if (stopAnimRef.current) {
        cancelActiveGlide();
        setDestination(null);
      }
    };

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
      if (!hash || hash === '#' || hash === '#konten-utama') return;

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      e.preventDefault();
      cancelActiveGlide();
      if (badgeTimerRef.current) {
        window.clearTimeout(badgeTimerRef.current);
      }

      window.history.pushState(null, '', hash);

      const targetId = hash.slice(1);
      const meta =
        SECTIONS.find((s) => s.id === targetId) ?? {
          id: 'beranda',
          label: anchor.textContent?.trim() || targetId,
          themeLabel: '',
          swatch: '#10B981',
        };

      const headerOffset = targetId === 'beranda' ? 0 : 76;
      const startY = window.scrollY;
      const rawTargetY =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const destY = Math.max(0, Math.min(rawTargetY, maxScroll));
      const distance = Math.abs(destY - startY);

      const durationSec = Math.min(0.88, Math.max(0.48, distance / 2600));

      // Trigger immediate theme color shift & navbar pill spring
      window.dispatchEvent(
        new CustomEvent(NAV_GLIDE_EVENT, {
          detail: { id: targetId, durationMs: durationSec * 1000 + 80 },
        })
      );

      if (prefersReducedMotion || distance < 8) {
        window.scrollTo({ top: destY, behavior: 'instant' });
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
        }
        target.focus({ preventScroll: true });
        return;
      }

      setDestination(meta);
      const mainEl = document.getElementById('konten-utama');

      const controls = animate(0, 1, {
        duration: durationSec,
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (t) => {
          const nextY = startY + (destY - startY) * t;
          window.scrollTo(0, nextY);

          // Subtle depth zoom curve peaking mid-flight (t = 0.5)
          if (mainEl) {
            const wave = Math.sin(t * Math.PI);
            const scale = 1 - wave * 0.018;
            mainEl.style.transform = `scale(${scale.toFixed(4)})`;
          }
        },
        onComplete: () => {
          stopAnimRef.current = null;
          if (mainEl) {
            mainEl.style.transform = '';
          }
          if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1');
          }
          target.focus({ preventScroll: true });

          badgeTimerRef.current = window.setTimeout(() => {
            setDestination(null);
          }, 260);
        },
      });

      stopAnimRef.current = () => controls.stop();
    };

    document.addEventListener('click', onClick);
    window.addEventListener('wheel', onUserWheelOrTouch, { passive: true });
    window.addEventListener('touchstart', onUserWheelOrTouch, { passive: true });

    return () => {
      cancelActiveGlide();
      if (badgeTimerRef.current) {
        window.clearTimeout(badgeTimerRef.current);
      }
      document.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onUserWheelOrTouch);
      window.removeEventListener('touchstart', onUserWheelOrTouch);
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {destination && (
        <motion.div
          key={destination.id}
          aria-hidden="true"
          initial={{ opacity: 0, y: -14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed top-20 left-1/2 z-[55] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-obsidian-700 bg-obsidian-900 px-4 py-1.5 shadow-md"
        >
          <span
            style={{ backgroundColor: destination.swatch }}
            className="h-2 w-2 rounded-full"
          />
          <span className="font-mono text-xs font-medium text-sage">
            {destination.label}
          </span>
          {destination.themeLabel && (
            <>
              <span className="text-control-border">·</span>
              <span className="font-mono text-[11px] text-signal-bright">
                {destination.themeLabel}
              </span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
