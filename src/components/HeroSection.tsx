'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Download, MapPin } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { useIntroDone } from '@/lib/intro';
import MaskText from './MaskText';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const introDone = useIntroDone();
  const { profile } = portfolioData;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Latar belakang bergerak lebih lambat dari teks dan potret depan saat di-scroll
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.25]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const watermarkParallaxY = useTransform(scrollYProgress, [0, 1], [0, 96]);

  // Kedalaman pointer halus khusus potret
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const portraitX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const portraitY = useSpring(pointerY, { stiffness: 120, damping: 22 });
  const watermarkX = useTransform(portraitX, (v) => v * -1.4);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerX.set(nx * 8);
    pointerY.set(ny * 6);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="beranda"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-0 sm:pt-28"
    >
      {/* Lapisan studio backdrop parallax */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: bgParallaxY, opacity: bgOpacity }
        }
        className="pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_72%_48%,rgba(255,255,255,0.075)_0%,transparent_72%)]" />
        <div className="mx-auto h-full max-w-6xl border-x border-bone/[0.05]" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-end gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="pb-6 sm:pb-16 lg:col-span-7 lg:self-center lg:pb-12"
        >
          <p className="mb-3 text-sm font-medium text-sage">
            {profile.department}, {profile.institution}
          </p>

          <MaskText
            as="h1"
            text={profile.name}
            play={introDone}
            delay={0.3}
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
            <span className="font-mono text-xs tabular-nums">
              {profile.coordinates}
            </span>
            <span aria-hidden="true" className="text-control-border">
              ·
            </span>
            <span className="text-bone/90">{profile.availability}</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projek"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-signal px-6 py-3 text-sm font-semibold text-accent-fg transition-colors hover:opacity-90 active:scale-[0.98]"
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

        {/* Potret editorial tanpa kotak kartu dengan kedalaman parallax */}
        <div className="relative mx-auto flex w-full max-w-[360px] items-end justify-center sm:max-w-[420px] lg:col-span-5 lg:max-w-none">
          {/* Tipografi watermark tipis di belakang bahu untuk memberi dimensi */}
          <motion.span
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { x: watermarkX, y: watermarkParallaxY }
            }
            className="pointer-events-none absolute top-8 left-1/2 -z-10 -translate-x-1/2 font-display text-[88px] leading-none font-semibold tracking-tighter text-bone/[0.045] select-none sm:text-[116px] lg:top-6 lg:text-[128px]"
          >
            FAUZI
          </motion.span>

          {/* Rim-light studio netral di belakang siluet agar baju gelap tetap terpisah jelas dari #1B1B1D */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-6 -z-10 h-[72%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,245,247,0.11)_0%,transparent_70%)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : { x: portraitX, y: portraitParallaxY }
            }
            className="relative w-full will-change-transform"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: portraitY }}
              className="relative mx-auto w-[86%] sm:w-[88%] lg:w-[94%]"
            >
              <img
                src="/images/hero-portrait.png"
                alt={`Potret ${profile.name}`}
                width={856}
                height={1184}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
              />
            </motion.div>

            {/* Gradasi halus di dasar potret agar menyatu mulus ke lantai section */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
