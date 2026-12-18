export interface SectionMeta {
  id: 'beranda' | 'tentang' | 'keahlian' | 'projek' | 'pendidikan' | 'kontak';
  label: string;
  themeLabel: string;
  swatch: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'beranda', label: 'Beranda', themeLabel: 'Obsidian', swatch: '#10B981' },
  { id: 'tentang', label: 'Tentang', themeLabel: 'Paper Light', swatch: '#065F46' },
  { id: 'keahlian', label: 'Keahlian', themeLabel: 'Midnight', swatch: '#38BDF8' },
  { id: 'projek', label: 'Projek', themeLabel: 'Pure White', swatch: '#0F766E' },
  { id: 'pendidikan', label: 'Pendidikan', themeLabel: 'Warm Sand', swatch: '#9A3412' },
  { id: 'kontak', label: 'Kontak', themeLabel: 'Deep Pine', swatch: '#34D399' },
];

export const SECTION_CHANGE_EVENT = 'af:section-change';
export const NAV_GLIDE_EVENT = 'af:nav-glide';

export function applySectionTheme(id: string) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.sectionTheme = id;
  window.dispatchEvent(new CustomEvent(SECTION_CHANGE_EVENT, { detail: id }));
}
