'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface SectionFrameProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

export default function SectionFrame({
  id,
  className = '',
  children,
}: SectionFrameProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'start 0.3'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.45, 1]);

  return (
    <section
      ref={ref}
      id={id}
      className={`relative z-10 scroll-mt-24 border-t border-obsidian-700/80 ${className}`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { scale, y, opacity }}
        className="origin-top will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
