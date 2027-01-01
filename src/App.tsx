import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { CONTENT, type Lang, type ProjectCategory } from './data/content';
import { Navbar } from './components/Navbar';
import { SignalCard } from './components/SignalCard';
import { SpotlightCard } from './components/SpotlightCard';
import { Reveal } from './components/Reveal';
import { DriveArenaArchitecture } from './components/DriveArenaArchitecture';
import { CommandPalette } from './components/CommandPalette';

const SECTION_IDS = ['drivearena', 'projects', 'experience', 'academic', 'stack', 'contact'];

function getInitialLang(): Lang {
  const saved = localStorage.getItem('derio_portfolio_lang');
  if (saved === 'en' || saved === 'pt') return saved;
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeTab, setActiveTab] = useState<'product' | 'backend' | 'infra'>('product');
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [copied, setCopied] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    localStorage.setItem('derio_portfolio_lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);

      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('deriooliveira3@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:deriooliveira3@gmail.com';
    }
  }, []);

  const c = CONTENT[lang];
  const currentTab = c.featured.tabs.find((t) => t.id === activeTab) ?? c.featured.tabs[0];
  const visibleProjects =
    category === 'all'
      ? c.projects.items
      : c.projects.items.filter((item) => item.category === category);
  const cvHref = lang === 'pt' ? '/cv-derio-crisostomo-pt.pdf' : '/cv-derio-crisostomo-en.pdf';

  return (
    <div id="top" className="min-h-screen bg-[#090710] text-[#E6EDF3] relative overflow-x-clip">
      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 bg-grid-amethyst opacity-60" />
      <div className="pointer-events-none fixed -top-40 left-1/4 h-96 w-96 rounded-full bg-[#A855F7]/15 blur-[140px]" />
      <div className="pointer-events-none fixed top-1/3 -right-32 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-[140px]" />

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        nav={c.nav}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'pt' : 'en'))}
        onCopyEmail={handleCopyEmail}
      />

      <main className="relative mx-auto max-w-6xl px-4 sm:px-6 pb-24">
        {/* HERO */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3B1E6D] bg-[#161124]/90 px-3.5 py-1.5 text-xs font-mono text-[#D8B4FE]">
                <span className="relative flex h-2 w-2">
                  <span className="anim-radar absolute inline-flex h-full w-full rounded-full bg-[#38BDF8]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
                </span>
                {c.hero.availability}
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative shrink-0">
                  <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#A855F7] via-[#C084FC] to-[#38BDF8] opacity-65 blur-[6px]" />
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-2xl p-[2px] bg-gradient-to-br from-[#A855F7] to-[#38BDF8]">
                    <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#130E22]">
                      <img
                        src="/avatar.jpg"
                        alt="Dério Crisóstomo"
                        className="h-full w-full object-cover object-[52%_36%] scale-125"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#A855F7] mb-1.5">
                    {c.hero.eyebrow}
                  </p>
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F8FAFC]">
                    {c.hero.title}
                  </h1>
                </div>
              </div>

              <p className="text-base sm:text-lg font-medium text-[#D8B4FE]">
                {c.hero.role}
              </p>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                {c.hero.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#drivearena"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A855F7] hover:bg-[#9333EA] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-950/50 transition-colors"
                >
                  {c.hero.ctaPrimary}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={cvHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/45 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 px-4 py-2.5 text-sm font-semibold text-[#38BDF8] transition-colors"
                >
                  <FileDown className="h-4 w-4" />
                  {lang === 'pt' ? 'CV ATS (PDF)' : 'ATS Resume (PDF)'}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B1E6D] bg-[#161124] hover:border-[#A855F7] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors"
                >
                  {c.hero.ctaSecondary}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {c.hero.location}
                </span>
                <span className="hidden sm:inline text-[#3B1E6D]">|</span>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#D8B4FE] transition-colors cursor-pointer"
                >
                  {lang === 'pt' ? 'Pressione Ctrl+K para atalhos rápidos' : 'Press Ctrl+K for quick navigation'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SignalCard location={c.hero.location} lang={lang} />
            </div>
          </div>

          {/* Quick Credential Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {c.hero.quickStats.map((stat, idx) => (
              <Reveal key={stat.value} delayMs={idx * 60}>
                <SpotlightCard className="rounded-xl border border-[#3B1E6D]/70 bg-[#130E22]/85 px-4 py-3.5">
                  <div className="text-sm sm:text-base font-bold text-[#F8FAFC]">{stat.value}</div>
                  <div className="text-xs text-[#94A3B8] mt-0.5">{stat.label}</div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 01 // DRIVEARENA CASE STUDY */}
        <section id="drivearena" className="scroll-mt-24 py-12">
          <Reveal>
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.12)"
              className="rounded-2xl border border-[#3B1E6D] bg-gradient-to-br from-[#161124] via-[#130E22] to-[#0E1726] p-6 sm:p-8 shadow-2xl shadow-purple-950/20"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#3B1E6D]/60">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#A855F7]">
                      {c.featured.eyebrow}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                      {c.featured.status}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{c.featured.title}</h2>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{c.featured.subtitle}</p>
                </div>

                <a
                  href="https://drivearena.com.br"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 px-4 py-2.5 font-mono text-xs font-semibold text-[#38BDF8] transition-colors shrink-0"
                >
                  {c.featured.visitLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Interactive Animated Architecture Diagram */}
              <DriveArenaArchitecture lang={lang} />

              {/* Interactive Architecture Tabs */}
              <div className="mt-6 flex flex-wrap gap-2">
                {c.featured.tabs.map((tab) => {
                  const active = tab.id === activeTab;
                  const Icon =
                    tab.id === 'product' ? Layers : tab.id === 'backend' ? ShieldCheck : Server;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#A855F7] text-white shadow-md shadow-purple-950/50'
                          : 'border border-[#3B1E6D] bg-[#0F0B1A] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#A855F7]/60'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[#3B1E6D]/70 bg-[#0D0918]/90 p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F8FAFC]">
                    {currentTab.heading}
                  </h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">{currentTab.description}</p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
                  {currentTab.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A855F7] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {currentTab.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#3B1E6D] bg-[#161124] px-2.5 py-1 font-mono text-xs text-[#D8B4FE]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* 02 // SELECTED PROJECTS */}
        <section id="projects" className="scroll-mt-24 py-12 space-y-6">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold tracking-wider text-[#A855F7]">
                  {c.projects.eyebrow}
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  {c.projects.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#94A3B8]">{c.projects.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {c.projects.filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCategory(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      category === f.id
                        ? 'bg-[#A855F7] text-white shadow-md shadow-purple-950/50'
                        : 'border border-[#3B1E6D] bg-[#130E22] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleProjects.map((proj, idx) => (
              <Reveal key={proj.id} delayMs={idx * 55}>
                <SpotlightCard className="h-full rounded-2xl border border-[#3B1E6D]/80 bg-[#130E22]/90 p-5 hover:border-[#A855F7] transition-colors">
                  <article className="flex h-full flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-[#F8FAFC]">{proj.title}</h3>
                        {proj.badge && (
                          <span
                            className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              proj.badge.tone === 'cyan'
                                ? 'border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]'
                                : 'border border-[#A855F7]/40 bg-[#A855F7]/15 text-[#D8B4FE]'
                            }`}
                          >
                            {proj.badge.label}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#CBD5E1] leading-relaxed">{proj.summary}</p>
                      <p className="text-xs text-[#94A3B8] leading-relaxed">{proj.details}</p>
                    </div>

                    <div className="mt-5 space-y-3.5 pt-4 border-t border-[#3B1E6D]/50">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-[#0D0918] border border-[#3B1E6D]/70 px-2 py-0.5 font-mono text-[11px] text-[#D8B4FE]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                          >
                            {c.projects.liveLabel}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#D8B4FE] hover:text-white"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            {c.projects.codeLabel}
                          </a>
                        )}
                        {proj.secondaryUrl && (
                          <a
                            href={proj.secondaryUrl.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                          >
                            {proj.secondaryUrl.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 03 // EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 py-12 space-y-6">
          <Reveal>
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#A855F7]">
                {c.experience.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                {c.experience.title}
              </h2>
            </div>
          </Reveal>

          <div className="relative space-y-4 before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#38BDF8] before:via-[#A855F7] before:to-[#3B1E6D]">
            {c.experience.items.map((exp, idx) => (
              <Reveal key={exp.company} delayMs={idx * 70}>
                <div className="relative pl-10">
                  <span
                    className={`absolute left-[10px] top-6 h-3 w-3 rounded-full border-2 border-[#090710] ${
                      exp.current ? 'bg-[#38BDF8]' : 'bg-[#A855F7]'
                    }`}
                  />
                  <SpotlightCard className="rounded-2xl border border-[#3B1E6D]/80 bg-[#130E22]/90 p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                          {exp.role}{' '}
                          <span className="text-[#D8B4FE] font-semibold">@ {exp.company}</span>
                        </h3>
                        {exp.previousRole && (
                          <p className="text-xs text-[#94A3B8] mt-0.5">{exp.previousRole}</p>
                        )}
                      </div>
                      <div className="text-right font-mono text-xs">
                        <div className={exp.current ? 'text-[#38BDF8] font-semibold' : 'text-[#94A3B8]'}>
                          {exp.period}
                        </div>
                        <div className="text-[#64748B] mt-0.5">{exp.location}</div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-[#CBD5E1]">{exp.summary}</p>
                    <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A855F7] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 04 // ACADEMIC & RESEARCH */}
        <section id="academic" className="scroll-mt-24 py-12 space-y-6">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold tracking-wider text-[#A855F7]">
                  {c.academic.eyebrow}
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  {c.academic.title}
                </h2>
              </div>

              <a
                href="http://lattes.cnpq.br/5431932179987596"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#3B1E6D] bg-[#161124] hover:border-[#38BDF8] px-4 py-2 font-mono text-xs font-semibold text-[#38BDF8] transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {c.academic.lattesLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <SpotlightCard className="rounded-2xl border border-[#3B1E6D] bg-[#161124]/90 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B1E6D] bg-[#0D0918] text-[#A855F7] shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                      {c.academic.degreeTitle}
                    </h3>
                    <p className="text-sm text-[#D8B4FE]">{c.academic.degreeSchool}</p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  {c.academic.degreePeriod}
                </span>
              </div>
              <p className="mt-4 text-xs sm:text-sm text-[#94A3B8] border-t border-[#3B1E6D]/60 pt-3">
                <strong className="text-[#E2E8F0]">{c.academic.thesisLabel}:</strong>{' '}
                {c.academic.thesisTitle}
              </p>
            </SpotlightCard>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {c.academic.publications.map((pub, idx) => (
              <Reveal key={pub.title} delayMs={idx * 60}>
                <SpotlightCard
                  spotlightColor={pub.highlight ? 'rgba(56, 189, 248, 0.14)' : 'rgba(168, 85, 247, 0.14)'}
                  className={`h-full rounded-2xl border p-5 space-y-2 ${
                    pub.highlight
                      ? 'border-[#A855F7]/70 bg-gradient-to-br from-[#1D1235] to-[#12192B]'
                      : 'border-[#3B1E6D]/80 bg-[#130E22]/90'
                  }`}
                >
                  <span
                    className={`inline-block rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      pub.highlight
                        ? 'border border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#38BDF8]'
                        : 'border border-[#3B1E6D] bg-[#0D0918] text-[#D8B4FE]'
                    }`}
                  >
                    {pub.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-xs font-mono text-[#94A3B8]">{pub.venue}</p>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] pt-1">{pub.detail}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={80}>
            <div className="rounded-2xl border border-[#3B1E6D]/70 bg-[#130E22]/80 p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D8B4FE] mb-3">
                {c.academic.trainingTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {c.academic.trainingItems.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#3B1E6D]/60 bg-[#0D0918] p-3.5"
                  >
                    <div className="text-xs font-semibold text-[#F8FAFC]">{item.title}</div>
                    <div className="mt-1 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                      <span>{item.org}</span>
                      <span className="text-[#38BDF8]">{item.hours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 05 // CORE STACK */}
        <section id="stack" className="scroll-mt-24 py-12 space-y-6">
          <Reveal>
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#A855F7]">
                {c.stack.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{c.stack.title}</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {c.stack.groups.map((group, idx) => (
              <Reveal key={group.title} delayMs={idx * 60}>
                <SpotlightCard className="h-full rounded-2xl border border-[#3B1E6D]/80 bg-[#130E22]/90 p-5">
                  <h3
                    className={`font-mono text-xs font-bold uppercase tracking-wider mb-3 ${
                      group.accent === 'purple' ? 'text-[#A855F7]' : 'text-[#38BDF8]'
                    }`}
                  >
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#3B1E6D] bg-[#0D0918] px-3 py-1.5 font-mono text-xs text-[#E2E8F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 06 // CONTACT */}
        <section id="contact" className="scroll-mt-24 pt-12">
          <Reveal>
            <SpotlightCard
              spotlightColor="rgba(168, 85, 247, 0.16)"
              className="rounded-2xl border border-[#3B1E6D] bg-gradient-to-br from-[#161124] via-[#130E22] to-[#0E1726] p-6 sm:p-10 text-center space-y-5"
            >
              <p className="font-mono text-xs font-bold tracking-wider text-[#A855F7]">
                {c.contact.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{c.contact.title}</h2>
              <p className="mx-auto max-w-xl text-sm sm:text-base text-[#94A3B8]">
                {c.contact.description}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A855F7] hover:bg-[#9333EA] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? c.contact.copied : 'deriooliveira3@gmail.com'}
                </button>

                <a
                  href="/cv-derio-crisostomo-en.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 px-4 py-2.5 text-sm font-medium text-[#38BDF8] transition-colors"
                >
                  <FileDown className="h-4 w-4" />
                  CV ATS (EN)
                </a>

                <a
                  href="/cv-derio-crisostomo-pt.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 px-4 py-2.5 text-sm font-medium text-[#38BDF8] transition-colors"
                >
                  <FileDown className="h-4 w-4" />
                  CV ATS (PT)
                </a>

                <a
                  href="mailto:deriooliveira3@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B1E6D] bg-[#0D0918] hover:border-[#A855F7] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D8B4FE]" />
                  Email
                </a>

                <a
                  href="https://www.linkedin.com/in/derio-crisostomo/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B1E6D] bg-[#0D0918] hover:border-[#A855F7] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
                </a>

                <a
                  href="https://github.com/DerioEle"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B1E6D] bg-[#0D0918] hover:border-[#A855F7] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4 text-[#D8B4FE]" />
                </a>

                <a
                  href="http://lattes.cnpq.br/5431932179987596"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B1E6D] bg-[#0D0918] hover:border-[#38BDF8] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors"
                >
                  Lattes CV
                  <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#3B1E6D]/50 pt-6 text-xs text-[#64748B] font-mono">
            <span>{c.contact.footerNote}</span>
            <a
              href="https://drivearena.com.br"
              target="_blank"
              rel="noreferrer"
              className="text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
            >
              drivearena.com.br ↗
            </a>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
