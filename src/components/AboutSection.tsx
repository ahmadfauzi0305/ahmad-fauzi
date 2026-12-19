'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import AboutGallery from './AboutGallery';
import MaskText from './MaskText';
import SectionFrame from './SectionFrame';

export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <SectionFrame id="tentang" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <MaskText
              text={about.heading}
              className="font-display text-2xl font-semibold leading-snug text-bone sm:text-4xl"
            />
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-sage">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </motion.div>

          {/* Open definition list without a redundant card wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 lg:pt-8"
          >
            <div className="border-t border-signal/30 pt-4">
              <div className="mb-3 flex items-center justify-between font-mono text-xs text-sage">
                <span className="text-signal-bright">Ringkasan Profil</span>
                <span>Bandarlampung</span>
              </div>
              <dl className="divide-y divide-signal/15">
                {about.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-sage">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-bone sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>

        <AboutGallery />
      </div>
    </SectionFrame>
  );
}
