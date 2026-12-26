import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang, PortfolioContent } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  nav: PortfolioContent['nav'];
}

export function Navbar({ lang, onChangeLang, nav }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#drivearena', label: nav.featured },
    { href: '#projects', label: nav.projects },
    { href: '#experience', label: nav.experience },
    { href: '#academic', label: nav.academic },
    { href: '#stack', label: nav.stack },
    { href: '#contact', label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#3B1E6D]/60 bg-[#090710]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#3B1E6D] bg-[#161124] font-mono text-xs font-bold text-[#D8B4FE] group-hover:border-[#A855F7] transition-colors">
            DC
          </span>
          <span className="font-semibold tracking-tight text-[#F8FAFC] text-sm sm:text-base">
            Dério Crisóstomo
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-[#94A3B8]">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#D8B4FE] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center rounded-lg border border-[#3B1E6D] bg-[#130E22] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#A855F7] text-white font-semibold'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('pt')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                lang === 'pt'
                  ? 'bg-[#A855F7] text-white font-semibold'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              PT
            </button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B1E6D] bg-[#130E22] text-[#D8B4FE]"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[#3B1E6D]/60 bg-[#0D0918] px-4 py-3 flex flex-col gap-2 text-sm text-[#CBD5E1]">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-1.5 px-2 rounded-md hover:bg-[#161124] hover:text-[#D8B4FE]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
