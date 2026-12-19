'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Folder,
  FolderOpen,
  ImageIcon,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { GalleryItem, portfolioData } from '@/data/portfolio';

type FolderKey = 'activities' | 'certificates';

interface FolderConfig {
  key: FolderKey;
  title: string;
  description: string;
  hint: string;
  direction: 'left' | 'right';
  durationSec: number;
  items: GalleryItem[];
}

function PreviewSheet({
  item,
  className,
}: {
  item?: GalleryItem;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  const hasImg = Boolean(item?.imageUrl) && !failed;

  return (
    <div
      className={`overflow-hidden rounded-t-md border border-obsidian-700 bg-obsidian-950 transition-transform duration-300 ease-out ${className}`}
    >
      {hasImg ? (
        <img
          src={item?.imageUrl}
          alt=""
          width={120}
          height={80}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-start justify-end bg-obsidian-850/90 p-2">
          <span className="h-1.5 w-8 rounded-full bg-control-border/40" />
        </div>
      )}
    </div>
  );
}

function GalleryCard({
  item,
  hint,
  onSelect,
}: {
  item: GalleryItem;
  hint: string;
  onSelect: (item: GalleryItem) => void;
}) {
  const [failed, setFailed] = useState(false);
  const hasImg = Boolean(item.imageUrl) && !failed;

  return (
    <figure className="w-[260px] shrink-0 sm:w-[320px]">
      {hasImg ? (
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="group block aspect-[4/3] w-full overflow-hidden rounded-xl border border-obsidian-700 bg-obsidian-900 transition-colors hover:border-signal"
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            width={320}
            height={240}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-control-border bg-obsidian-900 px-4 text-center">
          <ImageIcon className="h-6 w-6 text-sage" aria-hidden="true" />
          <span className="font-mono text-[11px] text-sage">{hint}</span>
        </div>
      )}

      <figcaption className="mt-3 flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-bone">
            {item.title}
          </p>
          <p className="mt-0.5 truncate text-xs text-sage">{item.subtitle}</p>
        </div>
        <span className="shrink-0 font-mono text-xs tabular-nums text-sage">
          {item.year}
        </span>
      </figcaption>
    </figure>
  );
}

/** Repeat small lists enough times so one marquee half fills wide screens seamlessly. */
function buildHalfTrack(items: GalleryItem[]): GalleryItem[] {
  if (items.length === 0) return [];
  const minPerHalf = 5;
  const repeats = Math.max(1, Math.ceil(minPerHalf / items.length));
  const result: GalleryItem[] = [];
  for (let i = 0; i < repeats; i++) {
    result.push(...items);
  }
  return result;
}

export default function AboutGallery() {
  const [openFolder, setOpenFolder] = useState<FolderKey | null>(null);
  const [paused, setPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const folders: FolderConfig[] = [
    {
      key: 'activities',
      title: 'Kegiatan',
      description: 'Dokumentasi organisasi, kepanitiaan, dan aktivitas kampus',
      hint: 'Isi imageUrl (/images/...)',
      direction: 'left',
      durationSec: Math.max(30, portfolioData.about.activities.length * 3.8),
      items: portfolioData.about.activities,
    },
    {
      key: 'certificates',
      title: 'Sertifikat',
      description: 'Arsip sertifikasi, pelatihan, dan pencapaian',
      hint: 'Isi imageUrl (/images/...)',
      direction: 'right',
      durationSec: 26,
      items: portfolioData.about.certificates,
    },
  ];

  const activeConfig = folders.find((f) => f.key === openFolder) ?? null;
  const halfTrack = activeConfig ? buildHalfTrack(activeConfig.items) : [];

  useEffect(() => {
    if (!openFolder && !lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxItem) {
          setLightboxItem(null);
        } else {
          setOpenFolder(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openFolder, lightboxItem]);

  useEffect(() => {
    setPaused(false);
  }, [openFolder]);

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxItem]);

  const handleToggle = (key: FolderKey) => {
    setOpenFolder((prev) => (prev === key ? null : key));
  };

  const lightboxIndex =
    lightboxItem && activeConfig
      ? activeConfig.items.findIndex((i) => i.id === lightboxItem.id)
      : -1;

  const shiftLightbox = (dir: -1 | 1) => {
    if (!activeConfig || lightboxIndex === -1) return;
    const validItems = activeConfig.items.filter((i) => Boolean(i.imageUrl));
    if (validItems.length < 2) return;
    const currIdx = validItems.findIndex((i) => i.id === lightboxItem?.id);
    const nextIdx = (currIdx + dir + validItems.length) % validItems.length;
    setLightboxItem(validItems[nextIdx]);
  };

  return (
    <div className="mt-14 border-t border-obsidian-700 pt-10">
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-lg font-semibold text-bone sm:text-xl">
            Arsip Kegiatan & Sertifikat
          </h3>
          <p className="mt-1 text-sm text-sage">
            Pilih folder untuk membuka galeri otomatis. Arahkan kursor atau klik foto untuk melihat detail.
          </p>
        </div>
      </div>

      {/* Two side-by-side interactive folders */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {folders.map((folder) => {
          const isOpen = openFolder === folder.key;
          const [first, second, third] = folder.items;

          return (
            <button
              key={folder.key}
              type="button"
              onClick={() => handleToggle(folder.key)}
              aria-expanded={isOpen}
              aria-controls="about-gallery-panel"
              className="group relative flex w-full flex-col text-left focus-visible:rounded-2xl"
            >
              <div className="relative h-14 w-full px-3">
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-5 w-28 rounded-t-lg border border-b-0 transition-colors ${
                    isOpen
                      ? 'border-signal bg-signal/15'
                      : 'border-obsidian-700 bg-obsidian-850 group-hover:border-control-border'
                  }`}
                />

                <PreviewSheet
                  item={third}
                  className={`absolute right-10 bottom-0 h-11 w-28 rotate-3 sm:w-32 ${
                    isOpen ? '-translate-y-2.5' : 'group-hover:-translate-y-2'
                  }`}
                />
                <PreviewSheet
                  item={second}
                  className={`absolute bottom-0 left-1/2 h-12 w-28 -translate-x-1/2 -rotate-2 sm:w-32 ${
                    isOpen ? '-translate-y-3' : 'group-hover:-translate-y-2.5'
                  }`}
                />
                <PreviewSheet
                  item={first}
                  className={`absolute bottom-0 left-8 h-12 w-28 -rotate-6 sm:w-32 ${
                    isOpen ? '-translate-y-2' : 'group-hover:-translate-y-1.5'
                  }`}
                />
              </div>

              <div
                className={`relative z-10 flex w-full flex-col justify-between rounded-b-2xl rounded-tr-2xl border p-5 transition-colors sm:p-6 ${
                  isOpen
                    ? 'border-signal bg-obsidian-900'
                    : 'border-obsidian-700 bg-obsidian-900 group-hover:border-control-border group-hover:bg-obsidian-850/70'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {isOpen ? (
                      <FolderOpen
                        className="h-5 w-5 shrink-0 text-signal-bright"
                        aria-hidden="true"
                      />
                    ) : (
                      <Folder
                        className="h-5 w-5 shrink-0 text-sage transition-colors group-hover:text-signal-bright"
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-display text-lg font-semibold text-bone">
                      {folder.title}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-sage">
                    {folder.items.length} item
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-sage">
                  {folder.description}
                </p>

                <span className="mt-4 inline-flex items-center text-xs font-medium text-signal-bright">
                  {isOpen ? 'Tutup folder' : 'Buka folder'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expandable auto-looping marquee gallery panel */}
      <AnimatePresence mode="wait">
        {activeConfig && (
          <motion.div
            key={activeConfig.key}
            id="about-gallery-panel"
            role="region"
            aria-label={`Galeri ${activeConfig.title}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 rounded-2xl border border-obsidian-700 bg-obsidian-900/90 p-5 sm:p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-700 pb-4">
              <div>
                <h4 className="font-display text-base font-semibold text-bone">
                  Folder {activeConfig.title}
                </h4>
                <p className="font-mono text-xs tabular-nums text-sage">
                  {activeConfig.items.length} dokumentasi
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-pressed={paused}
                  aria-label={paused ? 'Putar galeri otomatis' : 'Jeda galeri otomatis'}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-control-border px-3.5 py-2 text-xs font-medium text-sage transition-colors hover:border-signal hover:text-bone active:bg-obsidian-800"
                >
                  {paused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Putar
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      Jeda
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpenFolder(null)}
                  aria-label="Tutup galeri"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-control-border px-3.5 py-2 text-xs font-medium text-bone transition-colors hover:border-signal hover:text-signal-bright active:bg-obsidian-800"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Tutup
                </button>
              </div>
            </div>

            <div className="marquee-container overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
              <div
                style={
                  {
                    '--marquee-duration': `${activeConfig.durationSec}s`,
                  } as React.CSSProperties
                }
                className={`flex w-max will-change-transform ${
                  activeConfig.direction === 'left'
                    ? 'marquee-track-left'
                    : 'marquee-track-right'
                } ${paused || Boolean(lightboxItem) ? 'marquee-paused' : ''}`}
              >
                {/* First half */}
                <div className="flex shrink-0 gap-4 pr-4">
                  {halfTrack.map((item, idx) => (
                    <GalleryCard
                      key={`a-${item.id}-${idx}`}
                      item={item}
                      hint={activeConfig.hint}
                      onSelect={(selected) => setLightboxItem(selected)}
                    />
                  ))}
                </div>
                {/* Exact duplicate half for seamless infinite loop */}
                <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4">
                  {halfTrack.map((item, idx) => (
                    <GalleryCard
                      key={`b-${item.id}-${idx}`}
                      item={item}
                      hint={activeConfig.hint}
                      onSelect={(selected) => setLightboxItem(selected)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen lightbox portaled to body so SectionFrame transform never offsets fixed positioning */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxItem(null)}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={lightboxItem.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl rounded-2xl border border-white/15 bg-[#111312] p-4 sm:p-5"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Tutup pratinjau foto"
                    className="absolute top-3 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/25 bg-[#111312]/90 text-white transition-colors hover:border-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <img
                    src={lightboxItem.imageUrl}
                    alt={lightboxItem.title}
                    className="max-h-[70dvh] w-full rounded-xl object-contain"
                  />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {lightboxItem.title}
                      </p>
                      <p className="text-xs text-white/70">
                        {lightboxItem.subtitle} · {lightboxItem.year}
                      </p>
                    </div>

                    {activeConfig &&
                      activeConfig.items.filter((i) => Boolean(i.imageUrl)).length >
                        1 && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => shiftLightbox(-1)}
                            aria-label="Foto sebelumnya"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:border-white"
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => shiftLightbox(1)}
                            aria-label="Foto berikutnya"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:border-white"
                          >
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
