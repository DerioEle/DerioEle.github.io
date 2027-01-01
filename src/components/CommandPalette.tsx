import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  FileDown,
  Globe,
  Hash,
  Search,
  X,
} from 'lucide-react';
import type { Lang } from '../data/content';

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: 'section' | 'action' | 'link' | 'cv';
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const isPt = lang === 'pt';
    const jump = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    };
    const openUrl = (url: string) => {
      onClose();
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    return [
      { id: 'da', label: isPt ? 'Ir para DriveArena (GCP & Pagamentos)' : 'Jump to DriveArena (GCP & Payments)', group: isPt ? 'Navegação' : 'Navigation', icon: 'section', run: () => jump('#drivearena') },
      { id: 'proj', label: isPt ? 'Ir para Projetos' : 'Jump to Selected Projects', group: isPt ? 'Navegação' : 'Navigation', icon: 'section', run: () => jump('#projects') },
      { id: 'exp', label: isPt ? 'Ir para Experiência (SiDi / INDT)' : 'Jump to Experience (SiDi / INDT)', group: isPt ? 'Navegação' : 'Navigation', icon: 'section', run: () => jump('#experience') },
      { id: 'acad', label: isPt ? 'Ir para Acadêmico & CBEB 2026' : 'Jump to Academic & CBEB 2026', group: isPt ? 'Navegação' : 'Navigation', icon: 'section', run: () => jump('#academic') },
      { id: 'stack', label: isPt ? 'Ir para Core Stack' : 'Jump to Core Stack', group: isPt ? 'Navegação' : 'Navigation', icon: 'section', run: () => jump('#stack') },
      {
        id: 'cv-en',
        label: isPt ? 'Baixar Currículo ATS (Inglês · PDF)' : 'Download ATS Resume (English · PDF)',
        group: isPt ? 'Ações' : 'Actions',
        icon: 'cv',
        run: () => openUrl('/cv-derio-crisostomo-en.pdf'),
      },
      {
        id: 'cv-pt',
        label: isPt ? 'Baixar Currículo ATS (Português · PDF)' : 'Download ATS Resume (Portuguese · PDF)',
        group: isPt ? 'Ações' : 'Actions',
        icon: 'cv',
        run: () => openUrl('/cv-derio-crisostomo-pt.pdf'),
      },
      {
        id: 'lang',
        label: isPt ? 'Switch language to English (EN)' : 'Mudar idioma para Português (PT-BR)',
        group: isPt ? 'Ações' : 'Actions',
        icon: 'action',
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'email',
        label: isPt ? 'Copiar email (deriooliveira3@gmail.com)' : 'Copy email (deriooliveira3@gmail.com)',
        group: isPt ? 'Ações' : 'Actions',
        icon: 'action',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      { id: 'link-da', label: 'DriveArena (drivearena.com.br)', group: 'Links', icon: 'link', run: () => openUrl('https://drivearena.com.br') },
      { id: 'link-gh', label: 'GitHub (@DerioEle)', group: 'Links', icon: 'link', run: () => openUrl('https://github.com/DerioEle') },
      { id: 'link-li', label: 'LinkedIn (derio-crisostomo)', group: 'Links', icon: 'link', run: () => openUrl('https://www.linkedin.com/in/derio-crisostomo/') },
      { id: 'link-la', label: 'CNPq Lattes CV', group: 'Links', icon: 'link', run: () => openUrl('http://lattes.cnpq.br/5431932179987596') },
    ];
  }, [lang, onClose, onCopyEmail, onToggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[index]) {
        e.preventDefault();
        filtered[index].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, index, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm px-4 pt-20 sm:pt-28"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#3B1E6D] bg-[#130E22] shadow-2xl shadow-purple-950/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#3B1E6D]/70 px-4 py-3">
          <Search className="h-4 w-4 text-[#A855F7] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'pt'
                ? 'Buscar seção, baixar CV ATS ou abrir link...'
                : 'Search section, download ATS resume, or open link...'
            }
            className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[#94A3B8] hover:text-white cursor-pointer"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-[#64748B]">
              {lang === 'pt' ? 'Nenhum comando encontrado.' : 'No matching commands.'}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setIndex(idx)}
                  onClick={item.run}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#A855F7]/20 text-[#F8FAFC] border border-[#A855F7]/50'
                      : 'text-[#CBD5E1] border border-transparent hover:bg-[#1A1230]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    {item.icon === 'section' && <Hash className="h-3.5 w-3.5 text-[#A855F7] shrink-0" />}
                    {item.icon === 'cv' && <FileDown className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />}
                    {item.icon === 'action' &&
                      (item.id === 'email' ? (
                        <Copy className="h-3.5 w-3.5 text-[#D8B4FE] shrink-0" />
                      ) : (
                        <Globe className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                      ))}
                    {item.icon === 'link' && <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#64748B] shrink-0">{item.group}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#3B1E6D]/60 bg-[#0D0918] px-4 py-2 font-mono text-[10px] text-[#64748B]">
          <span>↑↓ {lang === 'pt' ? 'navegar' : 'navigate'} · ↵ {lang === 'pt' ? 'abrir' : 'select'}</span>
          <span>ESC {lang === 'pt' ? 'fechar' : 'close'}</span>
        </div>
      </div>
    </div>
  );
}
