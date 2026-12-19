'use client';

import { useEffect, useRef, useState } from 'react';
import {
  applySectionTheme,
  NAV_GLIDE_EVENT,
  SECTIONS,
} from '@/lib/sectionThemes';

export default function BackgroundWrapper() {
  const [activeId, setActiveId] = useState<string>('beranda');
  const activeIdRef = useRef<string>('beranda');
  const glideLockUntilRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;

    const updateActive = (nextId: string) => {
      if (activeIdRef.current === nextId) return;
      activeIdRef.current = nextId;
      setActiveId(nextId);
      applySectionTheme(nextId);
    };

    const detectActiveSection = () => {
      if (performance.now() < glideLockUntilRef.current) {
        ticking = false;
        return;
      }

      const probeY = window.innerHeight * 0.45;
      let matched: string = SECTIONS[0].id;

      for (const item of SECTIONS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = item.id;
        }
      }

      updateActive(matched);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(detectActiveSection);
      }
    };

    const onNavGlide = (e: Event) => {
      const custom = e as CustomEvent<{ id: string; durationMs: number }>;
      if (!custom.detail?.id) return;
      glideLockUntilRef.current =
        performance.now() + (custom.detail.durationMs ?? 720);
      updateActive(custom.detail.id);
    };

    applySectionTheme(SECTIONS[0].id);
    detectActiveSection();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener(NAV_GLIDE_EVENT, onNavGlide);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener(NAV_GLIDE_EVENT, onNavGlide);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-obsidian-950 transition-colors duration-700 ease-out"
      />

      {/* Interactive desktop section rail */}
      <nav
        aria-label="Indikator posisi section"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col gap-2 xl:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Lompat ke ${sec.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex min-h-[28px] items-center justify-end gap-2.5 px-1"
            >
              <span
                className={`rounded-md border border-obsidian-700 bg-obsidian-900 px-2 py-0.5 font-mono text-[11px] text-bone transition-all duration-200 ${
                  isActive
                    ? 'opacity-100'
                    : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-6 w-2 bg-signal'
                    : 'h-2 w-2 bg-control-border group-hover:bg-bone'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
