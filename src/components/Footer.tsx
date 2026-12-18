import { ArrowUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-section-theme="beranda"
      className="relative z-10 border-t border-[#35353B] bg-[#1B1B1D] py-8 text-[#F5F5F7]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="font-mono text-xs text-[#A8A8B0]">
          © {year} <span className="text-[#F5F5F7]">{portfolioData.profile.name}</span>,{' '}
          {portfolioData.profile.location}
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-[#A8A8B0]">
          <a
            href="#beranda"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#6E6E78] px-3.5 py-2 text-[#34D399] transition-colors hover:border-[#10B981] hover:bg-[#10B981]/10 active:bg-[#10B981]/20"
          >
            Ke Atas
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
