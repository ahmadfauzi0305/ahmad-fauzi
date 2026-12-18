'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import { portfolioData, ProjectItem } from '@/data/portfolio';
import MaskText from './MaskText';
import SectionFrame from './SectionFrame';

const categories = ['Semua', 'Web App', 'Akademik'] as const;

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filtered =
    activeCategory === 'Semua'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const openProjectModal = (
    project: ProjectItem,
    triggerEl: HTMLButtonElement
  ) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  return (
    <>
    <SectionFrame id="projek" className="py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <MaskText
              text="Projek yang sudah kerjakan"
              className="font-display text-2xl font-semibold text-bone sm:text-3xl"
            />
            <p className="mt-2 text-sm leading-relaxed text-sage">
              Filter berdasarkan kategori untuk melihat ringkasan teknis, tujuan, dan tautan repositori tiap proyek.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] rounded px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-signal font-semibold text-accent-fg'
                      : 'border border-control-border bg-obsidian-900 text-sage hover:border-signal hover:text-bone active:bg-obsidian-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lead project spans 2 columns on desktop when showing all */}
        {filtered.length === 0 ? (
          <div className="tech-panel rounded-xl p-10 text-center">
            <p className="text-sm text-sage">
              Belum ada proyek dalam kategori <span className="text-bone">{activeCategory}</span>.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('Semua')}
              className="mt-4 inline-flex min-h-[44px] items-center rounded border border-control-border px-4 py-2 text-xs font-medium text-signal-bright transition-colors hover:border-signal hover:bg-signal/10"
            >
              Tampilkan Semua Proyek
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => {
              const isLead = activeCategory === 'Semua' && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`tech-panel tech-panel-hover group flex flex-col justify-between rounded-xl p-6 sm:p-7 ${
                    isLead ? 'md:col-span-2 md:flex-row md:items-end md:gap-10' : ''
                  }`}
                >
                  <div className={isLead ? 'md:max-w-2xl' : ''}>
                    <div className="flex items-center justify-between gap-4 font-mono text-xs">
                      <span className="text-signal-bright">{project.category}</span>
                      <span className="text-sage">{project.year}</span>
                    </div>

                    <h3
                      className={`mt-3 font-display font-semibold text-bone transition-colors group-hover:text-signal-bright ${
                        isLead ? 'text-2xl sm:text-3xl' : 'text-xl'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-sage sm:text-[15px]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-sage">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-signal/15 pt-4 ${
                      isLead ? 'md:mt-0 md:shrink-0 md:flex-col md:items-end md:border-t-0 md:pt-0' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => openProjectModal(project, e.currentTarget)}
                      className="inline-flex min-h-[44px] items-center rounded border border-control-border px-4 py-2 text-xs font-semibold text-bone transition-colors hover:border-signal hover:text-signal-bright active:bg-obsidian-800"
                    >
                      Lihat Detail
                    </button>

                    <div className="flex items-center gap-4">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-sage transition-colors hover:text-bone"
                        >
                          <Code2 className="h-4 w-4" aria-hidden="true" />
                          Kode
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-sage transition-colors hover:text-signal-bright"
                        >
                          Demo
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </SectionFrame>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="tech-panel relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border-control-border p-6 sm:p-8"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="absolute top-4 right-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-control-border text-sage transition-colors hover:border-signal hover:text-bone active:bg-obsidian-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 font-mono text-xs text-signal-bright">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 pr-12 font-display text-2xl font-bold text-bone"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-sage">
                {selectedProject.details}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-bone">
                  Poin Utama
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-sage">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-signal-bright">
                {selectedProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-signal/15 pt-5">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-signal px-5 py-2.5 text-xs font-semibold text-accent-fg transition-colors hover:opacity-90 active:bg-signal"
                  >
                    Kunjungi Demo
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-control-border px-5 py-2.5 text-xs font-semibold text-bone transition-colors hover:border-signal hover:text-signal-bright active:bg-obsidian-800"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    Lihat Repositori
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
