import { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import type { Lang, PortfolioContent } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  nav: PortfolioContent['nav'];
  activeSection: string;
  scrollProgress: number;
  onOpenPalette: () => void;
}

export function Navbar({
  lang,
  onChangeLang,
  nav,
  activeSection,
  scrollProgress,
  onOpenPalette,
}: NavbarProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { id: 'drivearena', href: '#drivearena', label: nav.featured },
    { id: 'projects', href: '#projects', label: nav.projects },
    { id: 'experience', href: '#experience', label: nav.experience },
    { id: 'academic', href: '#academic', label: nav.academic },
    { id: 'stack', href: '#stack', label: nav.stack },
    { id: 'contact', href: '#contact', label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#3B1E6D]/60 bg-[#090710]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#3B1E6D] bg-[#161124] font-mono text-xs font-bold text-[#D8B4FE] group-hover:border-[#A855F7] transition-colors">
            DC
          </span>
          <span className="font-semibold tracking-tight text-[#F8FAFC] text-sm sm:text-base">
            Dério Crisóstomo
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-5 text-sm">
          {links.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors ${
                  active ? 'text-[#F8FAFC] font-medium' : 'text-[#94A3B8] hover:text-[#D8B4FE]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#A855F7] to-[#38BDF8] transition-all duration-300 ${
                    active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#3B1E6D] bg-[#130E22] hover:border-[#A855F7] px-2.5 py-1.5 font-mono text-[11px] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            title="Command Palette (Ctrl+K)"
          >
            <Command className="h-3 w-3 text-[#A855F7]" />
            <span>Ctrl+K</span>
          </button>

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

      {/* Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#38BDF8] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {open && (
        <nav className="md:hidden border-t border-[#3B1E6D]/60 bg-[#0D0918] px-4 py-3 flex flex-col gap-2 text-sm text-[#CBD5E1]">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`py-1.5 px-2 rounded-md ${
                activeSection === item.id
                  ? 'bg-[#1F143A] text-[#F8FAFC] font-medium'
                  : 'hover:bg-[#161124] hover:text-[#D8B4FE]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
