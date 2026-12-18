'use client';

import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { useIntroDone } from '@/lib/intro';
import { SECTION_CHANGE_EVENT } from '@/lib/sectionThemes';

const navLinks = [
  { id: 'tentang', href: '#tentang', label: 'Tentang' },
  { id: 'keahlian', href: '#keahlian', label: 'Keahlian' },
  { id: 'projek', href: '#projek', label: 'Projek' },
  { id: 'pendidikan', href: '#pendidikan', label: 'Pendidikan' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('beranda');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const introDone = useIntroDone();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onSectionChange = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        setActiveId(custom.detail);
      }
    };
    window.addEventListener(SECTION_CHANGE_EVENT, onSectionChange);
    return () =>
      window.removeEventListener(SECTION_CHANGE_EVENT, onSectionChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: '-120%', opacity: 0 }}
      animate={introDone ? { y: '0%', opacity: 1 } : { y: '-120%', opacity: 0 }}
      transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        className={`relative mx-auto max-w-5xl overflow-hidden rounded-2xl transition-colors duration-500 ${
          scrolled || mobileOpen
            ? 'border border-obsidian-700 bg-obsidian-900/85 shadow-sm backdrop-blur-md'
            : 'border border-transparent bg-obsidian-900/55 backdrop-blur-md'
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:px-5">
          <a
            href="#beranda"
            className="inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-semibold tracking-wide text-bone transition-colors hover:text-signal-bright"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-signal transition-colors duration-500"
            />
            <span>{portfolioData.profile.shortTag}</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              const isHovered = hoveredId === item.id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredId(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex min-h-[38px] items-center rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-bone'
                      : 'text-sage hover:text-bone'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-signal/40 bg-signal/15"
                    />
                  )}
                  {!isActive && isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-obsidian-800/75"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}

            <a
              href="#kontak"
              aria-current={activeId === 'kontak' ? 'true' : undefined}
              className={`ml-2 inline-flex min-h-[38px] items-center rounded-xl bg-signal px-4 py-1.5 text-xs font-semibold text-accent-fg transition-all hover:opacity-90 active:scale-[0.98] ${
                activeId === 'kontak' ? 'ring-2 ring-bone/40 ring-offset-2 ring-offset-obsidian-900' : ''
              }`}
            >
              Hubungi
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-control-border bg-obsidian-900 px-3 text-xs font-semibold text-bone transition-colors hover:border-signal active:bg-obsidian-800 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>

        {/* Live scroll progress line along the bottom of the floating dock */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
          }}
          className="h-[2px] w-full origin-left bg-signal"
        />

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-obsidian-700 bg-obsidian-900 px-4 py-3 md:hidden"
            >
              <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
                {navLinks.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-signal/15 font-semibold text-bone'
                          : 'text-sage hover:bg-obsidian-850 hover:text-bone'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-signal"
                        />
                      )}
                    </a>
                  );
                })}
                <a
                  href="#kontak"
                  onClick={() => setMobileOpen(false)}
                  aria-current={activeId === 'kontak' ? 'true' : undefined}
                  className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-signal px-3 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90"
                >
                  Hubungi
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
