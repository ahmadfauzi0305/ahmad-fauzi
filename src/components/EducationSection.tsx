'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData, TimelineItem } from '@/data/portfolio';
import MaskText from './MaskText';
import SectionFrame from './SectionFrame';

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => word.length > 0 && !word.startsWith('('))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

function InstitutionAvatar({ item }: { item: TimelineItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.logoUrl) && !imgFailed;

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-bone/10 bg-obsidian-950">
      {showImage ? (
        <img
          src={item.logoUrl}
          alt={`Logo ${item.organization}`}
          width={48}
          height={48}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain p-1.5"
        />
      ) : (
        <span
          aria-hidden="true"
          className="font-mono text-xs font-medium text-sage"
        >
          {getInitials(item.organization)}
        </span>
      )}
    </div>
  );
}

export default function EducationSection() {
  return (
    <SectionFrame id="pendidikan" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <MaskText
              text="Riwayat studi dan pengalaman"
              className="font-display text-2xl font-semibold text-bone sm:text-3xl"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-signal/20 border-t border-signal/20">
              {portfolioData.education.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-xs font-semibold tabular-nums text-signal-bright">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-sage">{item.location}</p>
                  </div>

                  <div className="sm:col-span-8">
                    <div className="flex items-start gap-3.5">
                      <InstitutionAvatar item={item} />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold leading-snug text-bone sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm text-sage">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-sage">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-signal-bright/90">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
