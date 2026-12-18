'use client';

import { useEffect, useState } from 'react';

interface SectionPalette {
  id: string;
  base: string;
  wash: string;
}

const SECTION_PALETTES: SectionPalette[] = [
  {
    id: 'beranda',
    base: '#080A09',
    wash: 'radial-gradient(ellipse 85% 65% at 72% 28%, #0D1714 0%, transparent 72%)',
  },
  {
    id: 'tentang',
    base: '#070B0E',
    wash: 'radial-gradient(ellipse 85% 65% at 22% 38%, #0C181E 0%, transparent 72%)',
  },
  {
    id: 'keahlian',
    base: '#080A10',
    wash: 'radial-gradient(ellipse 85% 65% at 78% 42%, #101422 0%, transparent 72%)',
  },
  {
    id: 'projek',
    base: '#0C0A08',
    wash: 'radial-gradient(ellipse 85% 65% at 28% 35%, #1A140E 0%, transparent 72%)',
  },
  {
    id: 'pendidikan',
    base: '#070C09',
    wash: 'radial-gradient(ellipse 85% 65% at 74% 48%, #0C1913 0%, transparent 72%)',
  },
  {
    id: 'kontak',
    base: '#070D0A',
    wash: 'radial-gradient(ellipse 85% 65% at 50% 60%, #0C1D16 0%, transparent 75%)',
  },
];

export default function BackgroundWrapper() {
  const [activeId, setActiveId] = useState<string>('beranda');

  useEffect(() => {
    let ticking = false;

    const detectActiveSection = () => {
      const probeY = window.innerHeight * 0.45;
      let matched = SECTION_PALETTES[0].id;

      for (const item of SECTION_PALETTES) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = item.id;
        }
      }

      setActiveId((prev) => (prev === matched ? prev : matched));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(detectActiveSection);
      }
    };

    detectActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentPalette =
    SECTION_PALETTES.find((p) => p.id === activeId) ?? SECTION_PALETTES[0];

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: currentPalette.base }}
      className="pointer-events-none fixed inset-0 z-0 transition-colors duration-700 ease-out"
    >
      {SECTION_PALETTES.map((palette) => (
        <div
          key={palette.id}
          style={{ backgroundImage: palette.wash }}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            palette.id === activeId ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
}
