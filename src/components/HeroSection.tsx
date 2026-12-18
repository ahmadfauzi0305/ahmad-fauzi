'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Download,
  MapPin,
  RotateCw,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { useIntroDone } from '@/lib/intro';
import MaskText from './MaskText';

const HeroCard3D = dynamic(() => import('./HeroCard3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] w-full items-center justify-center sm:h-[480px] lg:h-[520px]">
      <div className="tech-panel flex h-[350px] w-[240px] flex-col items-center justify-center rounded-2xl p-6 text-center">
        <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-control-border border-t-signal" />
        <span className="font-mono text-xs text-sage">Memuat card...</span>
      </div>
    </div>
  ),
});

export default function HeroSection() {
  const [isFlipped, setIsFlipped] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const introDone = useIntroDone();
  const { profile } = portfolioData;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Latar belakang bergerak lebih lambat dari teks dan kartu 3D saat di-scroll
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.3]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="relative z-10 flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-16 sm:pt-20 sm:pb-14"
    >
      {/* Studio backdrop tenang dengan efek parallax saat scroll */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: bgParallaxY, opacity: bgOpacity }
        }
        className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_70%_25%,rgba(16,185,129,0.09)_0%,transparent_70%)]" />
        <div className="mx-auto h-full max-w-6xl border-x border-bone/[0.04]" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-3 text-sm font-medium text-sage">
            {profile.department}, {profile.institution}
          </p>

          <MaskText
            as="h1"
            text={profile.name}
            play={introDone}
            delay={0.35}
            className="font-display text-4xl font-semibold tracking-tight text-bone sm:text-6xl lg:text-[68px] lg:leading-[1.04]"
          />

          <p className="mt-4 font-display text-lg font-medium text-signal-bright sm:text-xl">
            {profile.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-sage sm:text-[17px]">
            {profile.heroIntro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-sage">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />
              {profile.location}
            </span>
            <span aria-hidden="true" className="text-control-border">
              ·
            </span>
            <span className="font-mono text-xs tabular-nums">{profile.coordinates}</span>
            <span aria-hidden="true" className="text-control-border">
              ·
            </span>
            <span className="text-bone/90">{profile.availability}</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projek"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-signal px-6 py-3 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-signal-bright active:bg-signal"
            >
              Lihat Projek
            </a>

            <a
              href="#kontak"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-control-border bg-obsidian-900 px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-signal hover:text-signal-bright active:bg-obsidian-800"
            >
              Hubungi Saya
            </a>

            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-control-border bg-obsidian-900 px-5 py-3 text-sm font-medium text-sage transition-colors hover:border-signal hover:text-bone active:bg-obsidian-800"
              >
                <Download className="h-4 w-4 text-sage" aria-hidden="true" />
                Unduh CV
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { y: cardParallaxY }}
          className="relative lg:col-span-5 will-change-transform"
        >
          <HeroCard3D isFlipped={isFlipped} />

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-control-border bg-obsidian-900 px-4 py-2 text-xs font-medium text-bone transition-colors hover:border-signal hover:text-signal-bright active:bg-obsidian-800"
            >
              <RotateCw className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              {isFlipped ? 'Lihat Sisi Depan' : 'Putar Kartu 180°'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
