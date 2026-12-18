'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import MaskText from './MaskText';
import SectionFrame from './SectionFrame';

export default function SkillsSection() {
  return (
    <SectionFrame id="keahlian" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-xl">
          <MaskText
            text="Tools dan Perangkat yang saya gunakan sehari-hari"
            className="font-display text-2xl font-semibold text-bone sm:text-3xl"
          />
        </div>

        {/* Open typographic matrix: no nested boxes */}
        <div className="grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-2">
          {portfolioData.skills.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="border-t border-signal/25 pt-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-bone">
                  {group.category}
                </h3>
                <span className="shrink-0 font-mono text-xs text-signal-bright">
                  {group.code}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-sage">
                {group.description}
              </p>

              <ul className="mt-5 divide-y divide-obsidian-700/80">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col justify-between gap-0.5 py-3 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-bone">
                      {item.name}
                    </span>
                    <span className="text-xs text-sage sm:text-right">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
