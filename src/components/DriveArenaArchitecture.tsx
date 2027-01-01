import { useState } from 'react';
import { CreditCard, Database, Globe, HardDrive, Server } from 'lucide-react';
import type { Lang } from '../data/content';

type NodeId = 'pwa' | 'cloudrun' | 'postgres' | 'payments' | 'r2';

interface NodeInfo {
  id: NodeId;
  label: string;
  sub: string;
  tone: 'purple' | 'cyan';
  en: { title: string; desc: string; badges: string[] };
  pt: { title: string; desc: string; badges: string[] };
}

const NODES: NodeInfo[] = [
  {
    id: 'pwa',
    label: 'React PWA',
    sub: 'Vite · TanStack Query',
    tone: 'purple',
    en: {
      title: 'Frontend PWA (Courtside & Admin)',
      desc: 'Installable React 18 + TypeScript app with typed API contracts auto-generated from the backend OpenAPI 3 schema.',
      badges: ['React 18', 'TypeScript', 'OpenAPI Types', 'PWA'],
    },
    pt: {
      title: 'Frontend PWA (Quadra & Administração)',
      desc: 'Aplicação instalável em React 18 + TypeScript com contratos tipados gerados automaticamente do schema OpenAPI 3 do backend.',
      badges: ['React 18', 'TypeScript', 'OpenAPI Types', 'PWA'],
    },
  },
  {
    id: 'cloudrun',
    label: 'GCP Cloud Run',
    sub: 'NestJS 10 · DEV / PROD',
    tone: 'cyan',
    en: {
      title: 'Containerized API on Google Cloud Run',
      desc: 'Modular NestJS API versioned in GCP Artifact Registry with GitHub Actions CI/CD, E2E contract tests, rotating JWT auth, RBAC, and post-deploy smoke tests.',
      badges: ['GCP Cloud Run', 'Artifact Registry', 'NestJS 10', 'CI/CD E2E'],
    },
    pt: {
      title: 'API Containerizada no Google Cloud Run',
      desc: 'API modular em NestJS versionada no GCP Artifact Registry com CI/CD no GitHub Actions, testes E2E, JWT rotacionado, RBAC e smoke tests pós-deploy.',
      badges: ['GCP Cloud Run', 'Artifact Registry', 'NestJS 10', 'CI/CD E2E'],
    },
  },
  {
    id: 'postgres',
    label: 'PostgreSQL 16',
    sub: 'Prisma ORM · Multi-Tenant',
    tone: 'purple',
    en: {
      title: 'Relational Data & Multi-Tenant Isolation',
      desc: 'Strict academy-level tenant boundaries with Prisma migrations, idempotent seeding, and transactional integrity for tournaments and tuition.',
      badges: ['PostgreSQL 16', 'Prisma ORM', 'Multi-Tenant', 'Migrations'],
    },
    pt: {
      title: 'Dados Relacionais & Isolamento Multi-Tenant',
      desc: 'Separação estrita por escolinha com migrations Prisma, seed idempotente e integridade transacional para torneios e mensalidades.',
      badges: ['PostgreSQL 16', 'Prisma ORM', 'Multi-Tenant', 'Migrations'],
    },
  },
  {
    id: 'payments',
    label: 'Billing & Payments',
    sub: 'Subscriptions · Events',
    tone: 'purple',
    en: {
      title: 'SaaS Billing, Paid Registrations & Tuition',
      desc: 'Dedicated billing, paid-registrations, and tuition modules with subscription guards and automated financial tracking per academy.',
      badges: ['SaaS Billing', 'Paid Registrations', 'Tuition', 'Guards'],
    },
    pt: {
      title: 'Billing SaaS, Inscrições Pagas & Mensalidades',
      desc: 'Módulos dedicados de cobrança, inscrições pagas de etapas e controle de mensalidades com guards de assinatura por escolinha.',
      badges: ['Billing SaaS', 'Inscrições Pagas', 'Mensalidades', 'Guards'],
    },
  },
  {
    id: 'r2',
    label: 'Cloudflare R2',
    sub: 'Encrypted Backups · Jobs',
    tone: 'cyan',
    en: {
      title: 'GCP Cloud Run Jobs → Encrypted R2 Storage',
      desc: 'Cloud Run Jobs automatically synced on every deploy run scheduled, encrypted PostgreSQL backups to S3-compatible R2 with tested restore tooling.',
      badges: ['Cloud Run Jobs', 'Encrypted Backups', 'Cloudflare R2', 'Media'],
    },
    pt: {
      title: 'GCP Cloud Run Jobs → Armazenamento R2 Criptografado',
      desc: 'Cloud Run Jobs sincronizados a cada deploy executam backups criptografados do PostgreSQL no R2 (S3-compatível) com restore validado.',
      badges: ['Cloud Run Jobs', 'Backup Criptografado', 'Cloudflare R2', 'Mídia'],
    },
  },
];

export function DriveArenaArchitecture({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<NodeId>('cloudrun');
  const activeNode = NODES.find((n) => n.id === selected) ?? NODES[1];
  const info = activeNode[lang];

  const getIcon = (id: NodeId) => {
    switch (id) {
      case 'pwa':
        return Globe;
      case 'cloudrun':
        return Server;
      case 'postgres':
        return Database;
      case 'payments':
        return CreditCard;
      case 'r2':
        return HardDrive;
    }
  };

  return (
    <div className="mt-6 rounded-xl border border-[#3B1E6D]/80 bg-[#0B0815]/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#D8B4FE]">
          {lang === 'pt'
            ? 'Arquitetura Interativa · clique em qualquer camada'
            : 'Interactive Architecture · click any layer'}
        </span>
        <span className="font-mono text-[11px] text-[#38BDF8]">
          GCP Cloud Run · DEV / PROD
        </span>
      </div>

      {/* Animated Flow Diagram */}
      <div className="relative grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
        {/* Left: PWA */}
        <div className="md:col-span-3">
          <NodeButton
            node={NODES[0]}
            Icon={getIcon('pwa')}
            selected={selected === 'pwa'}
            onClick={() => setSelected('pwa')}
          />
        </div>

        {/* Animated Flow Connector 1 */}
        <div className="hidden md:flex md:col-span-1 items-center justify-center">
          <svg viewBox="0 0 64 24" className="w-full h-6 overflow-visible">
            <line x1="2" y1="12" x2="62" y2="12" stroke="#3B1E6D" strokeWidth="2" strokeDasharray="4 4" />
            <circle r="3.5" fill="#38BDF8">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 2 12 L 62 12" />
            </circle>
          </svg>
        </div>

        {/* Center: GCP Cloud Run */}
        <div className="md:col-span-3">
          <NodeButton
            node={NODES[1]}
            Icon={getIcon('cloudrun')}
            selected={selected === 'cloudrun'}
            onClick={() => setSelected('cloudrun')}
          />
        </div>

        {/* Animated Flow Connector 2 */}
        <div className="hidden md:flex md:col-span-1 items-center justify-center">
          <svg viewBox="0 0 64 90" className="w-full h-24 overflow-visible">
            <path d="M 2 45 C 24 45, 28 15, 62 15" fill="none" stroke="#3B1E6D" strokeWidth="1.8" strokeDasharray="4 4" />
            <path d="M 2 45 L 62 45" fill="none" stroke="#3B1E6D" strokeWidth="1.8" strokeDasharray="4 4" />
            <path d="M 2 45 C 24 45, 28 75, 62 75" fill="none" stroke="#3B1E6D" strokeWidth="1.8" strokeDasharray="4 4" />
            <circle r="3" fill="#A855F7">
              <animateMotion dur="2.2s" repeatCount="indefinite" path="M 2 45 C 24 45, 28 15, 62 15" />
            </circle>
            <circle r="3" fill="#D8B4FE">
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 2 45 L 62 45" />
            </circle>
            <circle r="3" fill="#38BDF8">
              <animateMotion dur="2.8s" repeatCount="indefinite" path="M 2 45 C 24 45, 28 75, 62 75" />
            </circle>
          </svg>
        </div>

        {/* Right Stack: Postgres + Payments + R2 */}
        <div className="md:col-span-3 space-y-2.5">
          <NodeButton
            node={NODES[2]}
            Icon={getIcon('postgres')}
            selected={selected === 'postgres'}
            onClick={() => setSelected('postgres')}
            compact
          />
          <NodeButton
            node={NODES[3]}
            Icon={getIcon('payments')}
            selected={selected === 'payments'}
            onClick={() => setSelected('payments')}
            compact
          />
          <NodeButton
            node={NODES[4]}
            Icon={getIcon('r2')}
            selected={selected === 'r2'}
            onClick={() => setSelected('r2')}
            compact
          />
        </div>
      </div>

      {/* Selected Node Detail Bar */}
      <div className="rounded-lg border border-[#3B1E6D] bg-[#140E24] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs sm:text-sm font-semibold text-[#F8FAFC]">{info.title}</div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">{info.desc}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 shrink-0 sm:max-w-[230px] sm:justify-end">
          {info.badges.map((b) => (
            <span
              key={b}
              className="rounded border border-[#3B1E6D] bg-[#0B0815] px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function NodeButton({
  node,
  Icon,
  selected,
  onClick,
  compact = false,
}: {
  node: NodeInfo;
  Icon: React.ComponentType<{ className?: string }>;
  selected: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-xl border transition-all cursor-pointer ${
        compact ? 'px-3 py-2.5' : 'px-3.5 py-4'
      } ${
        selected
          ? 'border-[#A855F7] bg-[#1F143A] shadow-lg shadow-purple-950/50'
          : 'border-[#3B1E6D]/80 bg-[#130E22] hover:border-[#A855F7]/60'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
            node.tone === 'cyan'
              ? 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]'
              : 'border-[#A855F7]/40 bg-[#A855F7]/15 text-[#D8B4FE]'
          }`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="text-xs font-bold text-[#F8FAFC] truncate">{node.label}</div>
          <div className="font-mono text-[10px] text-[#94A3B8] truncate">{node.sub}</div>
        </div>
      </div>
    </button>
  );
}
