export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  type: 'experience' | 'education' | 'founder' | 'engineering';
  summary: string;
  highlights: string[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  period: string;
}

export interface LeadershipEntry {
  role: string;
  organization: string;
  details: string;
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
  tagline: 'Full-Stack Software Developer · Founder of Kivrenza Technologies',
  seoTitle: 'Nuwanaka Nadil | Full-Stack Developer & Kivrenza Founder',
  seoDescription:
    'Full-stack developer based in Sri Lanka building custom web applications, websites, dashboards and mobile software for startups and growing businesses worldwide.',
  heroHeadline: 'I build websites and software that make running your business easier.',
  heroSubtitle:
    "I'm Nuwanaka Nadil, a full-stack developer and founder of Kivrenza Technologies. I build custom websites, web applications, mobile apps and business management systems for startups and growing businesses.",
  availability: {
    showBadge: true,
    status: 'Open for freelance & custom software projects',
    remoteNote: 'Working remotely from Sri Lanka (UTC+5:30) for clients worldwide',
    details:
      'Available for freelance web development, custom software, admin dashboards, bug fixing, and engineering collaborations. Working remotely from Sri Lanka while completing my BSc (Hons) Software Engineering degree at SLIIT and gaining full-stack industry experience.',
    isOpen: true,
  },
  location: 'Gampaha, Sri Lanka',
  phone: '+94 71 912 5323',
  phoneHref: '+94719125323',
  email: 'nuwanakanadil123@gmail.com',
  businessEmail: 'kivrenza@gmail.com',
  siteUrl: 'https://www.nuwanakanadil-portfolio.me',
  ogImage: '/og-image.png',
  avatar: '/my-photo.jpg',
  brandLogo: '/source-icon.png',
  siteVerification: {
    // Add your free verification tokens when registering in Search Console / Bing Webmaster Tools
    google: '',
    bing: '',
  },
  analytics: {
    // Opt-in zero-cost analytics ('none' | 'plausible' | 'umami')
    provider: 'none' as 'none' | 'plausible' | 'umami',
    domain: 'www.nuwanakanadil-portfolio.me',
    scriptUrl: '',
    websiteId: '',
  },
  socials: {
    github: 'https://github.com/nuwanakanadil',
    linkedin: 'https://www.linkedin.com/in/nuwanaka-nadil-9145442a5/',
    fiverr: 'https://www.fiverr.com/slnsproduct',
    kivrenza: 'https://kivrenza.kivrenza.workers.dev/',
  },
  experience: [
    {
      role: 'Software Engineering Intern - Full Stack Development',
      company: 'AshkaNet IT Solutions (Private) Limited',
      location: 'Sri Lanka',
      period: 'February 2026 – January 2027',
      highlights: [
        'Develop web application functionality for a client logistics management system using Laravel, Vue.js, PHP, JavaScript, and MySQL.',
        'Implement frontend and backend components to support real-world logistics business workflows.',
        'Contribute to client-focused software development within a startup development team.',
      ],
    },
  ] satisfies ExperienceEntry[],
  education: [
    {
      institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
      program: 'BSc (Hons) in Information Technology — Software Engineering',
      period: '2023 – 2027',
      location: 'Sri Lanka',
      focus: [
        'Fourth-year Software Engineering undergraduate focusing on full-stack web and mobile application engineering',
        'RESTful APIs, microservices architecture, authentication, authorization, and role-based access control',
        'Relational and document database design, containerized deployments, and team-based project leadership',
      ],
    },
  ],
  achievements: [
    {
      title: "Dean's List Nomination",
      issuer: 'SLIIT',
      period: 'Year 1 Semester 1',
    },
    {
      title: 'Java Application Development (Java SE)',
      issuer: 'University of Colombo School of Computing (UCSC)',
      period: '2023',
    },
    {
      title: 'Diploma in Information Technology',
      issuer: 'IMBS Green Campus',
      period: '2020',
    },
    {
      title: 'Diploma in English',
      issuer: 'IMBS Green Campus',
      period: '2020',
    },
  ] satisfies CertificationEntry[],
  leadership: [
    {
      role: 'Batch Representative',
      organization: 'SLIIT',
      details: 'Represented the undergraduate batch and coordinated academic communication between students and faculty.',
    },
    {
      role: 'Team Leader',
      organization: 'SLIIT Academic Projects',
      details: 'Led academic software engineering project teams for five consecutive semesters.',
    },
  ] satisfies LeadershipEntry[],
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
        status: 'Private Demos & Early Evaluation',
        description:
          'Modular multi-tenant ERP platform built on Laravel 13, Vue 3, Inertia 3, and PostgreSQL for trading, wholesale, and inventory-based businesses.',
        url: 'https://kivrenza.kivrenza.workers.dev/products/erp/',
      },
    ],
  },
  skills: [
    {
      id: 'languages',
      title: 'Languages',
      summary: 'Core programming and query languages used across web, backend, and mobile development.',
      items: ['Java', 'JavaScript', 'TypeScript', 'PHP', 'Python', 'Kotlin', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      summary: 'Responsive, component-driven web interfaces built with modern JavaScript frameworks.',
      items: ['React', 'Next.js', 'Vue.js', 'Angular', 'HTML', 'CSS', 'Astro', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      summary: 'Structured server-side applications, microservices, and transactional REST APIs.',
      items: ['Laravel', 'Python', 'Django', 'Spring Boot', 'Node.js', 'Express.js', 'Nest.js', 'FastAPI'],
    },
    {
      id: 'databases',
      title: 'Databases',
      summary: 'Relational schema design, document databases, and ODM/ORM data layers.',
      items: ['MySQL', 'MongoDB', 'Mongoose ODM', 'PostgreSQL'],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      summary: 'Version control, containerization, orchestration, media storage, and cloud deployment.',
      items: ['Git', 'GitHub', 'Docker', 'Kubernetes', 'Cloudinary', 'Cloudflare Workers', 'Vercel'],
    },
    {
      id: 'engineering',
      title: 'Engineering',
      summary: 'End-to-end software architecture, security controls, and full-stack & mobile delivery.',
      items: [
        'REST APIs',
        'Microservices',
        'Database Design',
        'JWT Authentication',
        'Authorization',
        'Role-Based Access Control',
        'Full-Stack Development',
        'Mobile Development',
      ],
    },
  ] satisfies SkillGroup[],
  timeline: [
    {
      period: 'Feb 2026 – Jan 2027',
      title: 'Software Engineering Intern — Full Stack Development',
      organization: 'AshkaNet IT Solutions (Private) Limited, Sri Lanka',
      type: 'experience',
      summary:
        'Developing web application functionality for a client logistics management system using Laravel, Vue.js, PHP, JavaScript, and MySQL within a startup engineering team.',
      highlights: [
        'Develop web application functionality for a client logistics management system using Laravel, Vue.js, PHP, JavaScript, and MySQL.',
        'Implement frontend and backend components to support real-world logistics business workflows.',
        'Contribute to client-focused software development within a startup development team.',
      ],
    },
    {
      period: '2026 — Present',
      title: 'Founder & Full-Stack Builder',
      organization: 'Kivrenza Technologies',
      type: 'founder',
      summary:
        'Building commercial web platforms, workflow SaaS (Kivrenza Flow), and modular ERP foundations while balancing undergraduate studies.',
      highlights: [
        'Designed and shipped static-first Astro platforms and Cloudflare Workers edge applications.',
        'Architected multi-tenant RBAC, transactional workflows, and automated Playwright/Vitest pipelines.',
      ],
    },
    {
      period: '2025 — 2026',
      title: 'Full-Stack, Microservices & Mobile Systems',
      organization: 'SLIIT Academic & Personal Engineering',
      type: 'engineering',
      summary:
        'Built ReWear, MediConnect (microservices telemedicine), Filey (PDF/image platform), MealMatrix (smart canteen), and Wellness Pro (Kotlin mobile app) while leading project teams.',
      highlights: [
        'Led academic project teams for five consecutive semesters and served as SLIIT Batch Representative.',
        'Worked across React, Angular, Next.js, Spring Boot, FastAPI, Node.js, Kotlin, MongoDB, Docker, and Kubernetes.',
      ],
    },
    {
      period: '2023 — 2024',
      title: 'BSc (Hons) Software Engineering Foundations',
      organization: 'SLIIT · TripVista & BitMaster',
      type: 'education',
      summary:
        'Earned a Year 1 Semester 1 Dean’s List Nomination and built TripVista (Java web app) and BitMaster (real-time bidding platform).',
      highlights: [
        'Mastered OOP, Java SE/web development, relational database design, and real-time bidding workflows.',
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
      title: 'Microservices & Cloud-Native Deployment Patterns',
      status: 'Research Interest',
      summary:
        'Exploring service boundaries, JWT authorization, container orchestration with Docker and Kubernetes, and resilient API communication for distributed healthcare and logistics platforms.',
      areas: ['Microservices', 'Kubernetes', 'REST APIs'],
    },
  ] satisfies ResearchTopic[],
  uses: {
    editor: ['VS Code', 'Android Studio', 'IntelliJ IDEA', 'Git & GitHub', 'Postman'],
    languages: ['Java', 'TypeScript', 'JavaScript', 'PHP', 'Python', 'Kotlin', 'SQL'],
    frameworks: ['Laravel', 'Vue.js', 'React', 'Next.js', 'Angular', 'Spring Boot', 'Node.js', 'FastAPI'],
    infrastructure: ['Docker', 'Kubernetes', 'MySQL', 'MongoDB', 'Cloudinary', 'Cloudflare Workers', 'Vercel'],
  },
} as const;
