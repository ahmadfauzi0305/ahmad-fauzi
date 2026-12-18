'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#projek', label: 'Projek' },
  { href: '#pendidikan', label: 'Pendidikan' },
  { href: '#kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-signal/20 bg-obsidian-950/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#beranda"
          className="inline-flex min-h-[44px] items-center font-display text-sm font-semibold tracking-wide text-bone transition-colors hover:text-signal-bright"
        >
          {portfolioData.profile.shortTag}
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-sage transition-colors hover:text-bone"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#kontak"
            className="inline-flex min-h-[40px] items-center rounded border border-signal/50 bg-signal/10 px-4 py-1.5 text-sm font-medium text-signal-bright transition-colors hover:border-signal hover:bg-signal hover:text-obsidian-950 active:bg-signal-bright"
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
          className="inline-flex min-h-[44px] items-center gap-2 rounded border border-control-border bg-obsidian-950/90 px-3 text-sm font-medium text-bone transition-colors hover:border-signal active:bg-obsidian-800 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-b border-signal/20 bg-obsidian-950 px-5 py-4 md:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded px-3 text-sm font-medium text-sage transition-colors hover:bg-obsidian-850 hover:text-signal-bright active:bg-obsidian-800"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
