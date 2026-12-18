'use client';

import { useRef } from 'react';
import {
  motion,
  useInView,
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

const MASK_EASE = [0.22, 1, 0.36, 1] as const;

function MaskBlock({
  show,
  delay = 0.22,
  className = '',
  children,
}: {
  show: boolean;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        animate={show ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: MASK_EASE }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const introDone = useIntroDone();
  const heroInView = useInView(heroRef, { amount: 0.25 });
  const showHero = introDone && heroInView;
  const { profile } = portfolioData;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Latar belakang bergerak lebih lambat dari teks dan potret depan saat di-scroll
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.25]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  // Kedalaman pointer halus khusus potret
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const portraitX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const portraitY = useSpring(pointerY, { stiffness: 120, damping: 22 });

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
        <div className="pb-6 sm:pb-16 lg:col-span-7 lg:self-center lg:pb-12">
          <MaskBlock show={showHero} delay={0.2} className="mb-3">
            <p className="text-sm font-medium text-sage">
              {profile.department}, {profile.institution}
            </p>
          </MaskBlock>

          <MaskText
            as="h1"
            text={profile.name}
            play={showHero}
            delay={0.22}
            className="font-display text-4xl font-semibold tracking-tight text-bone sm:text-6xl lg:text-[68px] lg:leading-[1.04]"
          />

          <MaskBlock show={showHero} delay={0.25} className="mt-4">
            <p className="font-display text-lg font-medium text-signal-bright sm:text-xl">
              {profile.role}
            </p>
          </MaskBlock>

          <MaskBlock show={showHero} delay={0.28} className="mt-5 max-w-xl">
            <p className="text-base leading-relaxed text-sage sm:text-[17px]">
              {profile.heroIntro}
            </p>
          </MaskBlock>

          <MaskBlock show={showHero} delay={0.31} className="mt-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-sage">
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
          </MaskBlock>

          <MaskBlock show={showHero} delay={0.34} className="mt-9 py-1">
            <div className="flex flex-wrap items-center gap-3.5">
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
          </MaskBlock>
        </div>

        {/* Potret editorial tanpa kotak kartu dengan kedalaman parallax */}
        <div className="relative mx-auto flex w-full max-w-[360px] items-end justify-center overflow-hidden sm:max-w-[420px] lg:col-span-5 lg:max-w-none">
          {/* Rim-light studio netral di belakang siluet agar baju gelap tetap terpisah jelas dari #1B1B1D */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-6 -z-10 h-[72%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,245,247,0.11)_0%,transparent_70%)]"
          />

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: portraitX, y: portraitParallaxY }
            }
            className="relative w-full will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: '28%' }}
              animate={
                showHero ? { opacity: 1, y: '0%' } : { opacity: 0, y: '28%' }
              }
              transition={{ duration: 0.78, delay: 0.22, ease: MASK_EASE }}
              className="will-change-transform"
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: portraitY }}
                className="relative mx-auto w-[86%] overflow-hidden sm:w-[88%] lg:w-[94%]"
              >
                <img
                  src="/images/hero-portrait.png"
                  alt={`Potret ${profile.name}`}
                  width={856}
                  height={1184}
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full translate-y-[4%] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)] [mask-image:linear-gradient(to_bottom,black_70%,transparent_96%)] [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_96%)]"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
