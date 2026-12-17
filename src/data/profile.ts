export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  type: 'education' | 'founder' | 'engineering';
  summary: string;
  highlights: string[];
}

export interface ResearchTopic {
  title: string;
  status: 'Research Interest' | 'Ongoing Exploration' | 'Proposal Stage';
  summary: string;
  areas: string[];
}

export const profile = {
  name: 'Nuwanaka Nadil',
  initials: 'NN',
  tagline: 'Software Engineering & Data Science Undergraduate · Founder of Kivrenza Technologies',
  heroHeadline: 'I build software that turns complex problems into meaningful digital solutions.',
  heroSubtitle:
    'Undergraduate at SLIIT specializing in Data Science and Full-Stack Software Engineering, building production web platforms, workflow SaaS products, and practical cloud systems in Sri Lanka.',
  availability: {
    status: 'Open to Internships & Collaborations',
    details:
      'Seeking software engineering internships, practical engineering roles, and selected freelance or startup collaborations.',
    isOpen: true,
  },
  location: 'Gampaha, Sri Lanka',
  email: 'nuwanakanadil123@gmail.com',
  businessEmail: 'kivrenza@gmail.com',
  siteUrl: 'https://www.nuwanakanadil-portfolio.me',
  avatar: '/my-photo.jpg',
  socials: {
    github: 'https://github.com/nuwanakanadil',
    linkedin: 'https://www.linkedin.com/in/nuwanaka-nadil-9145442a5/',
    kivrenza: 'https://kivrenza.kivrenza.workers.dev/',
  },
  education: [
    {
      institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
      program: 'B.Sc. (Hons) in Information Technology — Specializing in Data Science',
      period: 'Undergraduate (In Progress)',
      location: 'Sri Lanka',
      focus: [
        'Software engineering principles, object-oriented design, and full-stack web architectures',
        'Data science fundamentals, statistical reasoning, Python tooling, and machine learning concepts',
        'Relational and document database design, RESTful APIs, and team-based capstone delivery',
      ],
    },
  ],
  founder: {
    company: 'Kivrenza Technologies',
    website: 'https://kivrenza.kivrenza.workers.dev/',
    role: 'Founder & Software Engineer',
    summary:
      'A solo, founder-led software engineering and SaaS venture in Sri Lanka focused on pragmatic, technology-agnostic web platforms, workflow automation, and business software.',
    principles: [
      'Technology-agnostic engineering — selecting tools based on requirements, security, maintainability, and lifecycle cost rather than hype.',
      'Zero-bloat, fast web experiences built with strong security defaults and verifiable automated tests.',
      'Honest product positioning — clearly separating production releases, public previews, and products under active development.',
    ],
    products: [
      {
        name: 'Kivrenza Corporate Platform',
        status: 'Production',
        description:
          'Static-first Astro & Cloudflare Workers corporate platform with multilingual FAQ/AI assistance and secure inquiry routing.',
        url: 'https://kivrenza.kivrenza.workers.dev/',
      },
      {
        name: 'Kivrenza Flow',
        status: 'Public Interactive Demo & Pilot',
        description:
          'Multi-tenant business workflow and approval automation SaaS for structured requests, conditional routing, operational tasks, and audit trails.',
        url: 'https://kivrenza-flow.kivrenza.workers.dev/',
      },
      {
        name: 'Kivrenza ERP',
        status: 'In Development',
        description:
          'Modular multi-tenant ERP platform built on Laravel 13, Vue 3, Inertia 3, and PostgreSQL for SME inventory, procurement, sales, and management finance.',
        url: '',
      },
    ],
  },
  skills: [
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      summary: 'Accessible, responsive, performance-conscious web interfaces using modern component architectures.',
      items: ['TypeScript', 'React', 'Vue.js', 'Astro', 'Angular', 'Next.js', 'Tailwind CSS', 'HTML5 & Semantic CSS'],
    },
    {
      id: 'backend',
      title: 'Backend Engineering',
      summary: 'Structured server-side systems, authentication flows, REST APIs, and transactional business logic.',
      items: ['PHP & Laravel', 'Node.js & Express', 'Hono', 'Java & Spring Boot', 'Python & FastAPI', 'REST APIs', 'JWT & RBAC', 'WebSockets'],
    },
    {
      id: 'databases',
      title: 'Databases & Data Modeling',
      summary: 'Relational schema design, indexing, multi-tenant isolation, and document stores.',
      items: ['PostgreSQL', 'MySQL', 'SQLite & Cloudflare D1', 'MongoDB', 'Drizzle ORM', 'Eloquent ORM'],
    },
    {
      id: 'data-science',
      title: 'Data Science & Applied ML',
      summary: 'Undergraduate specialization in data analysis, modeling workflows, and practical AI integration.',
      items: ['Python', 'PyTorch (Academic)', 'OCR Pipelines', 'Regression & Classification Basics', 'Grounded Retrieval Assistants'],
    },
    {
      id: 'cloud',
      title: 'Cloud, DevOps & Deployment',
      summary: 'Reproducible builds, containerization, edge/serverless hosting, and automated CI pipelines.',
      items: ['Cloudflare Workers', 'Vercel', 'Docker & Compose', 'Git & GitHub Actions', 'Linux Basics', 'Playwright & Vitest'],
    },
    {
      id: 'practices',
      title: 'Software Engineering Practices',
      summary: 'Writing maintainable, testable, security-aware code with clear architectural boundaries.',
      items: ['MVC & Modular Monoliths', 'Automated Testing', 'Tenant Isolation', 'WCAG 2.2 AA Focus', 'Technical Documentation'],
    },
  ] satisfies SkillGroup[],
  timeline: [
    {
      period: '2026 — Present',
      title: 'Founder & Full-Stack Builder',
      organization: 'Kivrenza Technologies',
      type: 'founder',
      summary:
        'Building commercial web platforms, workflow SaaS (Kivrenza Flow), and modular ERP foundations while balancing undergraduate studies.',
      highlights: [
        'Designed and shipped static-first Astro platforms and Cloudflare Workers edge applications.',
        'Architected multi-tenant RBAC, transactional workflows, and automated Playwright/PHPUnit/Vitest pipelines.',
      ],
    },
    {
      period: '2025 — 2026',
      title: 'Full-Stack Systems & Microservices Capstones',
      organization: 'SLIIT Academic & Self-Directed Engineering',
      type: 'engineering',
      summary:
        'Built multi-service healthcare (MediConnect), smart canteen (MealMatrix), PDF/OCR tooling (Filey), and peer-to-peer web platforms (ReWear).',
      highlights: [
        'Worked across Spring Boot, FastAPI, Laravel, React, Angular, Next.js, MongoDB, and MySQL.',
        'Practiced real-time Socket.IO updates, JWT authentication, and containerized deployment workflows.',
      ],
    },
    {
      period: '2024',
      title: 'Web Engineering & MVC Foundations',
      organization: 'SLIIT Undergraduate Studies',
      type: 'education',
      summary:
        'Built foundational full-stack projects including TripVista (Java Servlets/JSP MVC) and BidMaster (real-time WebSocket auction app).',
      highlights: [
        'Mastered core OOP, relational schema design, HTTP lifecycles, and collaborative Git workflows.',
      ],
    },
  ] satisfies TimelineEntry[],
  research: [
    {
      title: 'Applied Software Architecture for Multi-Tenant SME Platforms',
      status: 'Ongoing Exploration',
      summary:
        'Studying practical trade-offs between edge serverless architectures (Cloudflare Workers + D1) and traditional relational modular monoliths (Laravel + PostgreSQL) for cost-constrained Sri Lankan SMEs.',
      areas: ['Multi-Tenancy', 'Cloud Cost Engineering', 'Relational Integrity'],
    },
    {
      title: 'Grounded Retrieval & Deterministic Fallbacks for Domain Assistants',
      status: 'Ongoing Exploration',
      summary:
        'Investigating hybrid retrieval-first assistants that remain reliable, hallucination-resistant, and usable at zero inference cost when LLM quotas are unavailable.',
      areas: ['Information Retrieval', 'Prompt Security', 'Graceful Degradation'],
    },
    {
      title: 'Data Science & Applied Machine Learning in Operational Systems',
      status: 'Research Interest',
      summary:
        'Exploring how demand forecasting, anomaly detection, and lightweight classification models can assist inventory and canteen/retail operations without opaque black-box automation.',
      areas: ['Data Science', 'Predictive Analytics', 'Human-in-the-Loop AI'],
    },
  ] satisfies ResearchTopic[],
  uses: {
    editor: ['VS Code', 'Git & GitHub CLI', 'Postman'],
    languages: ['TypeScript', 'PHP 8.4', 'Python', 'Java', 'SQL'],
    frameworks: ['Astro', 'React', 'Vue 3', 'Laravel 13', 'Hono', 'Tailwind CSS 4'],
    infrastructure: ['Cloudflare Workers & D1', 'Vercel', 'Docker Desktop', 'PostgreSQL', 'SQLite'],
  },
} as const;
