export type Lang = 'en' | 'pt';

export type ProjectCategory = 'all' | 'web' | 'embedded' | 'mobile';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge?: { label: string; tone: 'cyan' | 'purple' };
  stack: string[];
  summary: string;
  details: string;
  repoUrl?: string;
  secondaryUrl?: { label: string; url: string };
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  previousRole?: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export interface AcademicItem {
  tag: string;
  highlight?: boolean;
  title: string;
  venue: string;
  detail: string;
}

export interface PortfolioContent {
  nav: {
    featured: string;
    projects: string;
    experience: string;
    academic: string;
    stack: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    role: string;
    bio: string;
    availability: string;
    ctaPrimary: string;
    ctaSecondary: string;
    location: string;
    quickStats: { value: string; label: string }[];
  };
  featured: {
    eyebrow: string;
    title: string;
    status: string;
    subtitle: string;
    visitLabel: string;
    tabs: {
      id: 'product' | 'backend' | 'infra';
      label: string;
      heading: string;
      description: string;
      bullets: string[];
      tags: string[];
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    items: ProjectItem[];
    codeLabel: string;
    liveLabel: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    items: ExperienceItem[];
  };
  academic: {
    eyebrow: string;
    title: string;
    degreeTitle: string;
    degreeSchool: string;
    degreePeriod: string;
    thesisLabel: string;
    thesisTitle: string;
    lattesLabel: string;
    publications: AcademicItem[];
    trainingTitle: string;
    trainingItems: { title: string; org: string; hours: string }[];
  };
  stack: {
    eyebrow: string;
    title: string;
    groups: { title: string; accent: 'purple' | 'cyan'; items: string[] }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    copyEmail: string;
    copied: string;
    footerNote: string;
  };
}

export const CONTENT: Record<Lang, PortfolioContent> = {
  en: {
    nav: {
      featured: 'DriveArena',
      projects: 'Projects',
      experience: 'Experience',
      academic: 'Academic',
      stack: 'Stack',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'SOFTWARE & ELECTRONICS ENGINEER',
      title: 'Dério Crisóstomo',
      role: 'Backend, AWS Cloud & Applied AI @ SiDi Manaus · Creator of DriveArena',
      bio: 'Electronic Engineer graduated from UEA building production APIs, cloud infrastructure, and applied AI workflows. My work spans from low-level C/C++ and embedded wearables to multi-tenant web platforms running for real users.',
      availability: 'Open to engineering roles & select product builds',
      ctaPrimary: 'Explore DriveArena',
      ctaSecondary: 'Get in touch',
      location: 'Manaus, AM · Brazil',
      quickStats: [
        { value: 'SiDi Manaus', label: 'Backend & AWS Cloud' },
        { value: 'DriveArena', label: 'Live Multi-Tenant SaaS' },
        { value: 'CBEB 2026', label: 'Biomedical Paper Co-author' },
        { value: 'UEA · 2025', label: 'B.Sc. Electronic Engineering' },
      ],
    },
    featured: {
      eyebrow: '01 // IN PRODUCTION',
      title: 'DriveArena',
      status: 'IN PRODUCTION',
      subtitle:
        'Multi-tenant SaaS platform running on Google Cloud Platform (GCP) for table tennis academies and tournament operations — uniting daily class management, tuition & paid registrations, ITTF group stages, live scoring, and knockout brackets for active users.',
      visitLabel: 'Visit drivearena.com.br',
      tabs: [
        {
          id: 'product',
          label: 'Product & Payments',
          heading: 'Built for real clubs, paid events, and tournament days',
          description:
            'Designed end-to-end as an installable PWA covering academy operations, billing/payments, and competition management on mobile and desktop.',
          bullets: [
            'Academy & financial management: student rosters, attendance, tuition tracking, analytics, and multi-school isolation.',
            'Payments & billing: SaaS subscription billing and paid tournament registrations integrated into the multi-tenant flow.',
            'Full competition engine: ITTF-compliant group stages, fast digital scorekeeping, automatic tie-breakers, knockout brackets, and category promotion/relegation.',
          ],
          tags: ['React 18', 'TypeScript', 'Vite', 'TanStack Query', 'Payments & Billing', 'PWA'],
        },
        {
          id: 'backend',
          label: 'Backend & Security',
          heading: 'Modular NestJS API engineered for financial & multi-tenant integrity',
          description:
            'Clean domain-driven modules (billing, paid registrations, tuition, competition engine, media, email, analytics) backed by strict security controls.',
          bullets: [
            'Strict multi-tenant isolation per academy with RBAC roles and subscription guards.',
            'JWT authentication with rotating refresh tokens, bcrypt hashing, Helmet security headers, and global Throttler rate limiting.',
            'PostgreSQL 16 + Prisma ORM migrations, media processing with Sharp, OpenAPI 3 contract generation for the frontend, and Swagger locked down in production.',
          ],
          tags: ['NestJS 10', 'PostgreSQL 16', 'Prisma ORM', 'JWT Rotation', 'RBAC', 'OpenAPI 3'],
        },
        {
          id: 'infra',
          label: 'GCP Infra & Ops',
          heading: 'Google Cloud Run, multi-environment CI/CD & encrypted backups',
          description:
            'Production cloud infrastructure engineered for automated delivery, isolated DEV/PROD environments, and resilient disaster recovery.',
          bullets: [
            'Containerized API deployed to Google Cloud Platform (GCP Cloud Run) with Docker images versioned in GCP Artifact Registry across DEV and PROD environments.',
            'Automated GitHub Actions CI/CD running Prisma validation, unit tests, E2E contract tests against live PostgreSQL 16 containers, and post-deploy remote smoke tests.',
            'GCP Cloud Run Jobs automatically synced on each deploy for scheduled, encrypted PostgreSQL backups to Cloudflare R2 (S3-compatible) with tested restore tooling.',
          ],
          tags: ['GCP Cloud Run', 'Artifact Registry', 'Cloud Run Jobs', 'Docker', 'Cloudflare R2', 'Jest E2E'],
        },
      ],
    },
    projects: {
      eyebrow: '02 // SELECTED PROJECTS',
      title: 'Engineering across the full stack',
      subtitle: 'From real-time C concurrency and ESP32 wearables to mobile apps and production cloud services.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'web', label: 'Web & SaaS' },
        { id: 'embedded', label: 'Embedded & Systems' },
        { id: 'mobile', label: 'Mobile' },
      ],
      codeLabel: 'Source Code',
      liveLabel: 'Live App',
      items: [
        {
          id: 'drivearena',
          title: 'DriveArena',
          category: 'web',
          badge: { label: 'IN PRODUCTION', tone: 'cyan' },
          stack: ['GCP Cloud Run', 'NestJS', 'React', 'PostgreSQL 16', 'Payments', 'Cloudflare R2'],
          summary: 'Multi-tenant SaaS on GCP for table tennis academies, billing/payments, and ITTF tournaments.',
          details: 'Private production repositories. Cloud Run + Artifact Registry (DEV/PROD), Cloud Run Jobs, encrypted R2 backups, and E2E CI/CD.',
          liveUrl: 'https://drivearena.com.br',
        },
        {
          id: 'parkinsonwatch',
          title: 'ParkinsonWatch',
          category: 'embedded',
          badge: { label: 'CBEB 2026 PAPER', tone: 'cyan' },
          stack: ['C++', 'ESP32', 'PlatformIO', 'arduinoFFT', 'BLE', 'JavaScript'],
          summary: 'Wearable prototype on LilyGO TTGO T-Watch 2020 V2 for Parkinsonian resting tremor monitoring.',
          details: 'Electronic Engineering capstone at UEA. Performs on-device FFT frequency analysis and streams JSON telemetry via NimBLE to a companion web dashboard.',
          repoUrl: 'https://github.com/DerioEle/ParkinsonWatch',
          secondaryUrl: { label: 'Web Dashboard', url: 'https://github.com/DerioEle/ParkinsonWatchWeb' },
        },
        {
          id: 'appselva',
          title: 'APPSELVA',
          category: 'mobile',
          badge: { label: 'ON HIATUS', tone: 'purple' },
          stack: ['React Native', 'JavaScript', 'Mobile'],
          summary: 'Educational mobile app focused on sustainability and environmental awareness.',
          details: 'Initiated during the Excellence Pillar fellowship at Academia STEM (UEA / Samsung). Currently paused with plans to resume and expand.',
          repoUrl: 'https://github.com/DerioEle/APPSELVA',
        },
        {
          id: 'concorrente',
          title: 'trabalho-concorrente',
          category: 'embedded',
          stack: ['C', 'POSIX Threads', 'IPC', 'Mutex / Semaphores', 'Shared Memory'],
          summary: 'Real-time concurrent order management simulator built in pure C.',
          details: 'Multi-process and multi-threaded producer-consumer architecture using POSIX message queues, shared memory monitoring, condition variables, and signal handling.',
          repoUrl: 'https://github.com/DerioEle/trabalho-concorrente',
        },
        {
          id: 'devtitans',
          title: 'DevTITANS-Hands-On-Android',
          category: 'mobile',
          stack: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Gradle'],
          summary: 'Hands-on Android engineering apps and exercises from the DevTITANS program.',
          details: 'Includes Jetpack Compose explorations and practical Kotlin Android modules built during the program.',
          repoUrl: 'https://github.com/DerioEle/DevTITANS-Hands-On-Android',
        },
        {
          id: 'finance-flask',
          title: 'finance-app-flask',
          category: 'web',
          stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite'],
          summary: 'Personal finance web app with accounts, income/expense CRUD, and monthly charts.',
          details: 'Clean MVC separation with monthly/yearly filtering, cashflow evolution charts, and confirmation modals.',
          repoUrl: 'https://github.com/DerioEle/finance-app-flask',
        },
      ],
    },
    experience: {
      eyebrow: '03 // EXPERIENCE',
      title: 'Career trajectory',
      items: [
        {
          role: 'Software Developer Jr',
          company: 'SiDi Manaus',
          previousRole: 'Previously: Software Development Engineer in Test (May – Sep 2026)',
          period: 'Oct 2026 – Present',
          location: 'Manaus, AM · Hybrid',
          current: true,
          summary:
            'Full backend development lifecycle, AWS cloud engineering, and heavy process automation powered by AI integrations across engineering and operational workflows.',
          highlights: [
            'Automating complex engineering and operational processes through AI integrations and cloud-native workflows.',
            'Building and evolving RESTful APIs, microservices, and relational/non-relational database schemas on AWS.',
            'Previously architected CI/CD testing pipelines with Allure 3 web reporting (cutting 30 min of manual work per run) and Jira workflow automations.',
          ],
        },
        {
          role: 'Software Developer',
          company: 'INDT — Instituto de Desenvolvimento Tecnológico',
          previousRole: 'Previously: Software Test Developer Intern (Sep 2023 – May 2025)',
          period: 'May 2025 – Apr 2026',
          location: 'Manaus, AM · Hybrid',
          summary:
            'Nearly 3 years building software for test automation, developer productivity, and applied LLM systems using Python and Java.',
          highlights: [
            'Built structured automation frameworks and CI/CD pipelines with Pytest, Jenkins, and Android ADB.',
            'Implemented AI agents using tool calling, RAG, and fine-tuning for contextual decision-making.',
            'Designed an automated code reviewer integrated with Gemini CLI to catch logic issues before human review.',
          ],
        },
        {
          role: 'R&D Fellow (Excellence & Permanence Pillars)',
          company: 'Academia STEM — UEA / Samsung',
          period: 'Nov 2021 – Oct 2023',
          location: 'Manaus, AM',
          summary:
            'Two years of applied R&D spanning electrical systems modeling, sustainability mobile engineering, and technical leadership.',
          highlights: [
            'Developed AppSelva in React Native as an educational tool for sustainability and environmental awareness.',
            'Modeled and simulated electrical systems aimed at energy efficiency on the UEA campus.',
          ],
        },
      ],
    },
    academic: {
      eyebrow: '04 // ACADEMIC & RESEARCH',
      title: 'Engineering foundation & publications',
      degreeTitle: 'B.Sc. in Electronic Engineering',
      degreeSchool: 'Universidade do Estado do Amazonas (UEA)',
      degreePeriod: '2021 – 2025',
      thesisLabel: 'Capstone Thesis',
      thesisTitle:
        'Prototype of a Wearable Device for Resting Tremor Data Capture in People with Parkinson’s Disease (Advisor: Prof. Fábio de Sousa Cardoso)',
      lattesLabel: 'View Full CNPq Lattes CV',
      publications: [
        {
          tag: 'CBEB 2026',
          highlight: true,
          title: 'Development of a Wearable Device Prototype for Parkinsonian Resting Tremor Monitoring',
          venue: 'Congresso Brasileiro de Engenharia Biomédica (SBEB) · Fortaleza, Brazil · 2026',
          detail: 'Co-authored scientific paper presenting the wearable embedded prototype and signal capture architecture.',
        },
        {
          tag: '4º ENAEPE · 2025',
          title: 'Multi-Sensor Wearable Prototype for Resting Tremor Data Acquisition in Parkinson’s Disease',
          venue: 'Encontro Nacional de Ensino, Pesquisa, Extensão e Inovação da UEA · 2025',
          detail: 'Lead author and presenter — funded Undergraduate Scientific Initiation research (2024–2025).',
        },
        {
          tag: 'ASAC · 2022–2023',
          title: 'Modeling and Simulation of Energy-Efficiency Variables at Escola Normal Superior (UEA)',
          venue: '2nd Amazon STEM Academy Conference (Amplla Editora) & IV Brazilian Congress of Development · 2023',
          detail: 'Published expanded abstract and conference presentations on modeling, simulation, and data science.',
        },
        {
          tag: 'UEA RESEARCH · 2023–2024',
          title: 'Virtual Lab Environments for Dynamic Systems Analysis, Modeling & Simulation',
          venue: 'Undergraduate Scientific Initiation · Electronic Engineering (UEA)',
          detail: 'Built virtual simulation environments to support practical Electronic Engineering coursework.',
        },
      ],
      trainingTitle: 'Selected Complementary Training',
      trainingItems: [
        { title: 'Generative AI & LLMs for Natural Language Processing', org: 'Data Science Academy', hours: '96h · 2025' },
        { title: 'Real-Time Microcontroller Systems', org: 'UEA Extension', hours: '40h · 2024' },
        { title: 'Data Science Fundamentals for Engineering', org: 'UEA Extension', hours: '12h · 2022' },
      ],
    },
    stack: {
      eyebrow: '05 // CORE STACK',
      title: 'Tools I build with',
      groups: [
        {
          title: 'Backend & Cloud',
          accent: 'purple',
          items: ['TypeScript', 'NestJS', 'Node.js', 'Python', 'Java', 'AWS', 'GCP (Cloud Run)', 'PostgreSQL', 'Prisma', 'Cloudflare R2'],
        },
        {
          title: 'Frontend & Mobile',
          accent: 'purple',
          items: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Native', 'Kotlin', 'Android'],
        },
        {
          title: 'AI, DevOps & QA',
          accent: 'cyan',
          items: ['LLMs (RAG / Tool Calling)', 'Docker', 'GitHub Actions', 'Jenkins', 'Pytest', 'Jest', 'Allure 3', 'OpenAPI'],
        },
        {
          title: 'Systems & Electronics',
          accent: 'cyan',
          items: ['C', 'C++', 'POSIX (Threads / IPC)', 'Android ADB', 'ESP32 / PlatformIO', 'BLE', 'FFT / IoT'],
        },
      ],
    },
    contact: {
      eyebrow: '06 // CONTACT',
      title: 'Let’s build something solid',
      description:
        'Whether you are hiring for backend/cloud engineering or looking to build a reliable software product from scratch, feel free to reach out.',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      footerNote: 'Dério Crisóstomo · Built with React, TypeScript & Electric Amethyst.',
    },
  },

  pt: {
    nav: {
      featured: 'DriveArena',
      projects: 'Projetos',
      experience: 'Experiência',
      academic: 'Acadêmico',
      stack: 'Stack',
      contact: 'Contato',
    },
    hero: {
      eyebrow: 'ENGENHEIRO DE SOFTWARE & ELETRÔNICA',
      title: 'Dério Crisóstomo',
      role: 'Backend, AWS Cloud & IA Aplicada @ SiDi Manaus · Criador do DriveArena',
      bio: 'Engenheiro Eletrônico formado pela UEA construindo APIs em produção, infraestrutura em nuvem e fluxos com IA aplicada. Minha base vai do C/C++ e sistemas vestíveis embarcados até plataformas web multi-tenant rodando para usuários reais.',
      availability: 'Aberto a oportunidades de engenharia e projetos sob demanda',
      ctaPrimary: 'Conhecer o DriveArena',
      ctaSecondary: 'Entrar em contato',
      location: 'Manaus, AM · Brasil',
      quickStats: [
        { value: 'SiDi Manaus', label: 'Backend & AWS Cloud' },
        { value: 'DriveArena', label: 'SaaS Multi-Tenant no Ar' },
        { value: 'CBEB 2026', label: 'Coautor de Artigo Biomédico' },
        { value: 'UEA · 2025', label: 'Engenharia Eletrônica' },
      ],
    },
    featured: {
      eyebrow: '01 // EM PRODUÇÃO',
      title: 'DriveArena',
      status: 'EM PRODUÇÃO',
      subtitle:
        'Plataforma SaaS multi-tenant rodando no Google Cloud Platform (GCP) para gestão de escolinhas e competições de tênis de mesa — reunindo gestão de turmas, mensalidades, inscrições pagas, grupos padrão ITTF, súmula rápida e mata-mata com usuários ativos.',
      visitLabel: 'Acessar drivearena.com.br',
      tabs: [
        {
          id: 'product',
          label: 'Produto & Pagamentos',
          heading: 'Feito para escolinhas reais, eventos pagos e dias de etapa',
          description:
            'Desenhado de ponta a ponta como PWA instalável, cobrindo operação diária, cobranças/pagamentos e gestão de torneios no celular e desktop.',
          bullets: [
            'Gestão diária e financeira da escolinha: alunos, turmas, chamadas, mensalidades, analytics e isolamento entre organizações.',
            'Pagamentos e cobrança: fluxo de assinaturas SaaS e inscrições pagas de torneios integrados à arquitetura multi-tenant.',
            'Motor completo de competições: grupos padrão ITTF, súmula rápida, critérios de desempate, mata-mata e mudança automática de categoria.',
          ],
          tags: ['React 18', 'TypeScript', 'Vite', 'TanStack Query', 'Pagamentos & Billing', 'PWA'],
        },
        {
          id: 'backend',
          label: 'Backend & Segurança',
          heading: 'API modular em NestJS pensada para integridade financeira e multi-tenant',
          description:
            'Módulos bem isolados (billing, inscrições pagas, mensalidades, motor de competições, mídia, email e analytics) com controles rigorosos de segurança.',
          bullets: [
            'Isolamento multi-tenant estrito por escolinha com RBAC e guards de assinatura.',
            'Autenticação JWT com rotação de refresh tokens, hash bcrypt, cabeçalhos Helmet e rate limiting global com Throttler.',
            'PostgreSQL 16 + Prisma ORM com migrations, processamento de imagens com Sharp, tipagem gerada via OpenAPI 3 para o frontend e Swagger bloqueado em produção.',
          ],
          tags: ['NestJS 10', 'PostgreSQL 16', 'Prisma ORM', 'JWT Rotation', 'RBAC', 'OpenAPI 3'],
        },
        {
          id: 'infra',
          label: 'Infra GCP & Ops',
          heading: 'Google Cloud Run, CI/CD multi-ambiente e backups criptografados',
          description:
            'Infraestrutura em nuvem focada em entregas automatizadas, separação limpa entre DEV/PROD e recuperação resiliente de dados.',
          bullets: [
            'API containerizada publicada no Google Cloud Platform (GCP Cloud Run) com imagens Docker versionadas no GCP Artifact Registry em ambientes DEV e PROD.',
            'CI/CD no GitHub Actions executando validação Prisma, testes unitários, testes de contrato E2E contra containers PostgreSQL 16 e smoke tests remotos pós-deploy.',
            'GCP Cloud Run Jobs sincronizados automaticamente a cada deploy para backups criptografados e agendados do PostgreSQL no Cloudflare R2 (S3-compatível) com restore validado.',
          ],
          tags: ['GCP Cloud Run', 'Artifact Registry', 'Cloud Run Jobs', 'Docker', 'Cloudflare R2', 'Jest E2E'],
        },
      ],
    },
    projects: {
      eyebrow: '02 // PROJETOS SELECIONADOS',
      title: 'Engenharia de ponta a ponta',
      subtitle: 'De concorrência em C e dispositivos vestíveis em ESP32 até apps mobile e serviços em nuvem.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'web', label: 'Web & SaaS' },
        { id: 'embedded', label: 'Embarcados & Sistemas' },
        { id: 'mobile', label: 'Mobile' },
      ],
      codeLabel: 'Código',
      liveLabel: 'Acessar',
      items: [
        {
          id: 'drivearena',
          title: 'DriveArena',
          category: 'web',
          badge: { label: 'EM PRODUÇÃO', tone: 'cyan' },
          stack: ['GCP Cloud Run', 'NestJS', 'React', 'PostgreSQL 16', 'Pagamentos', 'Cloudflare R2'],
          summary: 'SaaS multi-tenant no GCP para escolinhas, pagamentos/cobrança e competições ITTF.',
          details: 'Repositórios privados em produção. Cloud Run + Artifact Registry (DEV/PROD), Cloud Run Jobs, backups criptografados no R2 e CI/CD E2E.',
          liveUrl: 'https://drivearena.com.br',
        },
        {
          id: 'parkinsonwatch',
          title: 'ParkinsonWatch',
          category: 'embedded',
          badge: { label: 'ARTIGO CBEB 2026', tone: 'cyan' },
          stack: ['C++', 'ESP32', 'PlatformIO', 'arduinoFFT', 'BLE', 'JavaScript'],
          summary: 'Protótipo vestível no LilyGO TTGO T-Watch 2020 V2 para monitoramento de tremor de repouso no Parkinson.',
          details: 'TCC de Engenharia Eletrônica na UEA. Executa análise FFT embarcada e envia telemetria JSON via NimBLE para um painel web dedicado.',
          repoUrl: 'https://github.com/DerioEle/ParkinsonWatch',
          secondaryUrl: { label: 'Painel Web', url: 'https://github.com/DerioEle/ParkinsonWatchWeb' },
        },
        {
          id: 'appselva',
          title: 'APPSELVA',
          category: 'mobile',
          badge: { label: 'EM PAUSA', tone: 'purple' },
          stack: ['React Native', 'JavaScript', 'Mobile'],
          summary: 'Aplicativo mobile educacional focado em sustentabilidade e meio ambiente.',
          details: 'Iniciado como bolsista do pilar Excelência na Academia STEM (UEA / Samsung). Atualmente pausado, com planos de retomada.',
          repoUrl: 'https://github.com/DerioEle/APPSELVA',
        },
        {
          id: 'concorrente',
          title: 'trabalho-concorrente',
          category: 'embedded',
          stack: ['C', 'POSIX Threads', 'IPC', 'Mutex / Semáforos', 'Memória Compartilhada'],
          summary: 'Simulador concorrente de central de pedidos em tempo real desenvolvido em C puro.',
          details: 'Arquitetura produtor-consumidor com múltiplos processos e threads, filas de mensagens POSIX, memória compartilhada e sincronização.',
          repoUrl: 'https://github.com/DerioEle/trabalho-concorrente',
        },
        {
          id: 'devtitans',
          title: 'DevTITANS-Hands-On-Android',
          category: 'mobile',
          stack: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Gradle'],
          summary: 'Aplicações práticas e exercícios de engenharia Android desenvolvidos no programa DevTITANS.',
          details: 'Inclui módulos em Kotlin e Jetpack Compose voltados ao ecossistema Android.',
          repoUrl: 'https://github.com/DerioEle/DevTITANS-Hands-On-Android',
        },
        {
          id: 'finance-flask',
          title: 'finance-app-flask',
          category: 'web',
          stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite'],
          summary: 'Aplicação web de controle financeiro pessoal com dashboard e evolução mensal.',
          details: 'CRUD completo de contas, receitas e despesas com filtros por período e separação clara entre backend e frontend.',
          repoUrl: 'https://github.com/DerioEle/finance-app-flask',
        },
      ],
    },
    experience: {
      eyebrow: '03 // EXPERIÊNCIA',
      title: 'Trajetória profissional',
      items: [
        {
          role: 'Software Developer Jr',
          company: 'SiDi Manaus',
          previousRole: 'Anteriormente: Software Development Engineer in Test (Mai – Set 2026)',
          period: 'Out 2026 – Atual',
          location: 'Manaus, AM · Híbrido',
          current: true,
          summary:
            'Desenvolvimento backend, engenharia em nuvem AWS e forte atuação automatizando processos operacionais e de engenharia com integração de Inteligência Artificial.',
          highlights: [
            'Automação de múltiplos processos internos e de engenharia integrando soluções de IA a fluxos em nuvem.',
            'Desenvolvimento e evolução de APIs RESTful, microsserviços e modelagem de bancos relacionais e não-relacionais na AWS.',
            'Anteriormente estruturou pipelines CI/CD de testes com relatórios web via Allure 3 (reduzindo 30 min por execução) e automações no Jira.',
          ],
        },
        {
          role: 'Software Developer',
          company: 'INDT — Instituto de Desenvolvimento Tecnológico',
          previousRole: 'Anteriormente: Estagiário em Automação de Testes (Set 2023 – Mai 2025)',
          period: 'Mai 2025 – Abr 2026',
          location: 'Manaus, AM · Híbrido',
          summary:
            'Quase 3 anos desenvolvendo soluções de automação de testes, produtividade de engenharia e aplicações inteligentes com Python, Java e LLMs.',
          highlights: [
            'Frameworks estruturados de automação e pipelines CI/CD com Pytest, Jenkins e Android ADB.',
            'Implementação de agentes de IA utilizando tool calling, RAG e fine-tuning para tomada de decisão contextual.',
            'Criação de um revisor de código automatizado integrado ao Gemini CLI para filtrar falhas lógicas antes da revisão humana.',
          ],
        },
        {
          role: 'Bolsista de P&D (Pilares Excelência & Permanência)',
          company: 'Academia STEM — UEA / Samsung',
          period: 'Nov 2021 – Out 2023',
          location: 'Manaus, AM',
          summary:
            'Dois anos em P&D unindo modelagem de sistemas elétricos para eficiência energética e desenvolvimento mobile voltado à sustentabilidade.',
          highlights: [
            'Desenvolvimento do AppSelva em React Native como ferramenta educacional sobre sustentabilidade e meio ambiente.',
            'Modelagem e simulação de sistemas eletrônicos para eficiência energética na UEA.',
          ],
        },
      ],
    },
    academic: {
      eyebrow: '04 // ACADÊMICO & PESQUISA',
      title: 'Formação em engenharia e publicações',
      degreeTitle: 'Bacharelado em Engenharia Eletrônica',
      degreeSchool: 'Universidade do Estado do Amazonas (UEA)',
      degreePeriod: '2021 – 2025',
      thesisLabel: 'Trabalho de Conclusão de Curso',
      thesisTitle:
        'Protótipo de um Dispositivo Vestível para Captura de Dados de Tremor de Repouso de Pessoas com a Doença de Parkinson (Orientador: Prof. Fábio de Sousa Cardoso)',
      lattesLabel: 'Ver Currículo Lattes Completo (CNPq)',
      publications: [
        {
          tag: 'CBEB 2026',
          highlight: true,
          title: 'Development of a Wearable Device Prototype for Parkinsonian Resting Tremor Monitoring',
          venue: 'Congresso Brasileiro de Engenharia Biomédica (SBEB) · Fortaleza, CE · 2026',
          detail: 'Coautoria de artigo científico apresentando o protótipo vestível embarcado e a arquitetura de captura de tremor.',
        },
        {
          tag: '4º ENAEPE · 2025',
          title: 'Protótipo de Dispositivo Vestível para Captura de Dados de Tremor de Repouso utilizando Múltiplos Sensores',
          venue: 'Encontro Nacional de Ensino, Pesquisa, Extensão e Inovação da UEA · 2025',
          detail: 'Autor principal e apresentador — pesquisa de Iniciação Científica bolsista (2024–2025).',
        },
        {
          tag: 'ASAC · 2022–2023',
          title: 'Modelagem e Simulação do Comportamento de Variáveis de Importância Energética na Escola Normal Superior',
          venue: '2nd Amazon STEM Academy Conference (Amplla Editora) & IV Brazilian Congress of Development · 2023',
          detail: 'Resumo expandido publicado em anais e apresentações em congresso sobre modelagem, simulação e ciência de dados.',
        },
        {
          tag: 'PESQUISA UEA · 2023–2024',
          title: 'Elaboração de Ambientes Virtuais para Análise, Modelagem e Simulação de Sistemas Dinâmicos',
          venue: 'Iniciação Científica · Engenharia Eletrônica (UEA)',
          detail: 'Criação de ambientes virtuais para apoiar aulas práticas de sistemas dinâmicos na graduação.',
        },
      ],
      trainingTitle: 'Formação Complementar Selecionada',
      trainingItems: [
        { title: 'IA Generativa e LLMs para Processamento de Linguagem Natural', org: 'Data Science Academy', hours: '96h · 2025' },
        { title: 'Capacitação em Sistemas Microcontrolados de Tempo Real', org: 'Extensão UEA', hours: '40h · 2024' },
        { title: 'Fundamentos de Ciência dos Dados para Engenharias', org: 'Extensão UEA', hours: '12h · 2022' },
      ],
    },
    stack: {
      eyebrow: '05 // STACK PRINCIPAL',
      title: 'Tecnologias do dia a dia',
      groups: [
        {
          title: 'Backend & Cloud',
          accent: 'purple',
          items: ['TypeScript', 'NestJS', 'Node.js', 'Python', 'Java', 'AWS', 'GCP (Cloud Run)', 'PostgreSQL', 'Prisma', 'Cloudflare R2'],
        },
        {
          title: 'Frontend & Mobile',
          accent: 'purple',
          items: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Native', 'Kotlin', 'Android'],
        },
        {
          title: 'IA, DevOps & QA',
          accent: 'cyan',
          items: ['LLMs (RAG / Tool Calling)', 'Docker', 'GitHub Actions', 'Jenkins', 'Pytest', 'Jest', 'Allure 3', 'OpenAPI'],
        },
        {
          title: 'Sistemas & Eletrônica',
          accent: 'cyan',
          items: ['C', 'C++', 'POSIX (Threads / IPC)', 'Android ADB', 'ESP32 / PlatformIO', 'BLE', 'FFT / IoT'],
        },
      ],
    },
    contact: {
      eyebrow: '06 // CONTATO',
      title: 'Vamos construir algo sólido',
      description:
        'Seja para uma oportunidade em engenharia backend/cloud ou para tirar um produto de software do papel com arquitetura de verdade, pode mandar mensagem.',
      copyEmail: 'Copiar email',
      copied: 'Copiado!',
      footerNote: 'Dério Crisóstomo · Feito com React, TypeScript & Electric Amethyst.',
    },
  },
};
