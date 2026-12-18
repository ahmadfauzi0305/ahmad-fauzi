import { ArrowUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-obsidian-700 bg-obsidian-950/90 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="font-mono text-xs text-sage">
          © {year} <span className="text-bone">{portfolioData.profile.name}</span>,{' '}
          {portfolioData.profile.location}
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-sage">
          <a
            href="#beranda"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-control-border px-3.5 py-2 text-signal-bright transition-colors hover:border-signal hover:bg-signal/10 active:bg-signal/20"
          >
            Ke Atas
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
