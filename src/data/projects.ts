export type ProjectCategory =
  | 'Full-Stack'
  | 'SaaS & Cloud'
  | 'Web App'
  | 'AI & Tooling';

export type ProjectStatus =
  | 'Production'
  | 'Public Preview'
  | 'Completed'
  | 'In Development';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  projectType: 'Founder Product' | 'Personal Project' | 'Academic Group Project';
  status: ProjectStatus;
  year: string;
  featured: boolean;
  visibility: 'Public' | 'Private';
  summary: string;
  problem: string;
  solution: string;
  myContribution: string;
  architecture: string;
  securityNotes: string;
  testingApproach: string;
  lessonsLearned: string[];
  techStack: string[];
  features: string[];
  coverImage: string;
  gallery: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'kivrenza-flow',
    title: 'Kivrenza Flow',
    subtitle: 'Multi-tenant business workflow and approval automation SaaS',
    category: 'SaaS & Cloud',
    projectType: 'Founder Product',
    status: 'Public Preview',
    year: '2026',
    featured: true,
    visibility: 'Private',
    summary:
      'A multi-tenant workflow and approval automation platform built under Kivrenza Technologies to replace scattered email, spreadsheet, and messaging-based company approvals.',
    problem:
      'Growing teams often track purchase requests, leave approvals, and operational handoffs across WhatsApp messages and spreadsheets, leading to lost accountability, delays, and zero audit history.',
    solution:
      'Built a clean React + TypeScript frontend backed by Hono on Cloudflare Workers and D1 with organization-level tenant isolation, conditional approval routing, self-service employee invitations, operational tasks, and an immutable timeline.',
    myContribution:
      'Solo founder and engineer — designed the multi-tenant D1 schema, Firebase + Cloudflare Access hybrid auth boundaries, visual workflow builder, Light/Dark semantic design system, and Playwright test suite.',
    architecture:
      'Decoupled public interactive demo (browser-local fictional state) separated from the authenticated multi-tenant pilot application running on Cloudflare Workers + D1.',
    securityNotes:
      'Strict server-side JWT verification, verified-email invitation activation, separate Platform Admin Cloudflare Access policy, and tenant-scoped queries on every endpoint.',
    testingApproach:
      'Automated Vitest unit/security tests, tenant isolation verification, and Playwright end-to-end flows across requester and approver roles.',
    lessonsLearned: [
      'Separating public interactive demos from authenticated tenant workspaces eliminates accidental data leakage.',
      'Clear semantic Light/Dark tokens and role-appropriate empty states matter as much as backend routing logic.',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Hono', 'Cloudflare Workers', 'Cloudflare D1', 'Firebase Auth'],
    features: [
      'Multi-tenant organization workspaces with role-based permissions',
      'Conditional approval routing and visual Workflow & Form Studio',
      'Self-service expiring employee invitations with verified-email activation',
      'Operational task handoffs, audit timelines, and CSV reporting',
    ],
    coverImage: '/projects/portfolio-kivrenza-flow.svg',
    gallery: [],
    liveUrl: 'https://kivrenza-flow.kivrenza.workers.dev/',
  },
  {
    slug: 'mediconnect',
    title: 'MediConnect',
    subtitle: 'Role-based doctor channeling and telemedicine microservices platform',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2026',
    featured: true,
    visibility: 'Private',
    summary:
      'A multi-service healthcare channeling and telemedicine platform connecting patients, doctors, and administrators through authenticated web dashboards and an AI symptom-checking service.',
    problem:
      'Patients often deal with manual appointment booking, scattered medical records, and limited visibility into doctor availability or remote consultation workflows.',
    solution:
      'Architected a role-based platform using Angular + TypeScript on the frontend with Spring Boot (Java) and FastAPI (Python) backend services, MongoDB persistence, JWT authorization, and containerized deployment configuration.',
    myContribution:
      'Contributed to full-stack service architecture, REST API integration across microservices, role-based workflow implementation, and containerization setup as part of the SLIIT academic team.',
    architecture:
      'Angular SPA communicating over REST APIs with modular Spring Boot and FastAPI services backed by MongoDB, packaged with Docker and Kubernetes manifests.',
    securityNotes:
      'JWT-based authentication, strict role separation across Patient, Doctor, and Admin dashboards, and doctor verification workflows.',
    testingApproach:
      'End-to-end manual workflow verification across booking, schedule management, prescription tracking, and payment status flows.',
    lessonsLearned: [
      'Explicit API contracts between Java and Python services prevent integration drift in multi-language teams.',
      'Healthcare workflows require strict role boundaries and clear auditability for prescriptions and verification states.',
    ],
    techStack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'Python', 'FastAPI', 'MongoDB', 'JWT', 'Docker'],
    features: [
      'Patient, doctor, and admin role-based dashboards',
      'Doctor search, availability schedules, and appointment booking',
      'Telemedicine consultation and prescription/record management',
      'Doctor verification workflow and symptom-checking service integration',
    ],
    coverImage: '/projects/mediconnect/1.png',
    gallery: [
      '/projects/mediconnect/1.png',
      '/projects/mediconnect/2.png',
      '/projects/mediconnect/3.png',
      '/projects/mediconnect/4.png',
      '/projects/mediconnect/5.png',
      '/projects/mediconnect/6.png',
    ],
  },
  {
    slug: 'mealmatrix',
    title: 'MealMatrix',
    subtitle: 'Smart university canteen management and real-time food ordering system',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2025',
    featured: true,
    visibility: 'Private',
    summary:
      'A full-stack university canteen digitization platform enabling students to browse menus by location, order ahead, and receive real-time order status updates while staff manage menus and promotions.',
    problem:
      'University canteens relied on manual queues and paper ordering, resulting in peak-hour congestion, inventory mismatches, and poor demand visibility.',
    solution:
      'Built a Next.js + React frontend with a Node.js/Express + MongoDB backend, Socket.IO real-time status notifications, and a Python/Flask/PyTorch service component.',
    myContribution:
      'Built administrative and promotional management workflows alongside full-stack API integration and real-time order tracking features within the SLIIT university project team.',
    architecture:
      'Next.js web application connected to Express REST APIs, Socket.IO event channels for live order updates, MongoDB collections, and an auxiliary Python/Flask service.',
    securityNotes:
      'Role-separated customer, admin, and operational views with validated order state transitions and isolated mock payment flows.',
    testingApproach:
      'Functional end-to-end testing of menu browsing, order-ahead scheduling, live status broadcasts, and admin catalog updates.',
    lessonsLearned: [
      'Real-time WebSocket state synchronization requires clean fallback polling and idempotent order status transitions.',
      'Designing mobile-friendly ordering flows is essential for student-facing campus applications.',
    ],
    techStack: ['Next.js', 'React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Python', 'Flask', 'PyTorch'],
    features: [
      'Location-aware canteen menu browsing and filtering',
      'Order-ahead scheduling and digital receipts',
      'Real-time order status updates via Socket.IO',
      'Admin dashboard for menu, promotions, and inventory control',
    ],
    coverImage: '/projects/2ys2/0.png',
    gallery: [
      '/projects/2ys2/0.png',
      '/projects/2ys2/1.jpg',
      '/projects/2ys2/2.jpg',
      '/projects/2ys2/3.jpg',
      '/projects/2ys2/4.jpg',
    ],
  },
  {
    slug: 'filey',
    title: 'Filey',
    subtitle: 'Browser-accessible PDF, image processing, and OCR utility suite',
    category: 'AI & Tooling',
    projectType: 'Personal Project',
    status: 'Completed',
    year: '2025',
    featured: true,
    visibility: 'Public',
    summary:
      'A self-directed suite of PDF and image utilities combining compression, merging, page management, format conversion, passport-photo formatting, and OCR support.',
    problem:
      'Everyday document tasks like compressing PDFs, merging pages, resizing images, and running OCR are often scattered across ad-heavy third-party sites.',
    solution:
      'Engineered a Vite + React frontend paired with a Java Spring Boot processing API and a lightweight Python OCR helper service.',
    myContribution:
      'Sole designer and developer — built the React UI, Spring Boot document endpoints, and Python OCR helper integration.',
    architecture:
      'React frontend deployed on Vercel communicating with Spring Boot file-processing controllers and a Python OCR worker service.',
    securityNotes:
      'File-type validation, bounded payload handling, and transient processing without permanent storage of user documents.',
    testingApproach:
      'Verified PDF merge, split/reorder, compression, image resizing, and OCR extraction against representative sample documents.',
    lessonsLearned: [
      'Handling binary uploads reliably requires clear MIME validation, streaming cleanup, and responsive progress feedback.',
      'Splitting OCR into a lightweight Python helper keeps the Java backend focused and maintainable.',
    ],
    techStack: ['Java', 'Spring Boot', 'React', 'Vite', 'TypeScript', 'Python'],
    features: [
      'PDF compression, merging, and page rotation/extraction',
      'PDF to DOCX/PPTX conversion endpoints',
      'Image resizing, conversion, and passport photo formatting',
      'Python-backed OCR text extraction helper',
    ],
    coverImage: '/projects/pdf-site/1.png',
    gallery: [
      '/projects/pdf-site/1.png',
      '/projects/pdf-site/2.png',
      '/projects/pdf-site/3.png',
      '/projects/pdf-site/4.png',
    ],
    githubUrl: 'https://github.com/nuwanakanadil/pdf-site',
    liveUrl: 'https://filey-pdf-images.vercel.app/',
  },
  {
    slug: 'rewear',
    title: 'ReWear',
    subtitle: 'Community clothing-swap web platform for sustainable reuse',
    category: 'Web App',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2026',
    featured: false,
    visibility: 'Public',
    summary:
      'A community-focused clothing exchange web platform enabling users to list gently used apparel and coordinate peer-to-peer swaps to reduce textile waste.',
    problem:
      'Encouraging sustainable clothing reuse requires an approachable, structured digital exchange flow rather than informal social media threads.',
    solution:
      'Built a TypeScript + React frontend backed by Node.js, Express, and MongoDB for item listings, browsing, and structured swap workflows.',
    myContribution:
      'Implemented full-stack TypeScript/React components, Express API endpoints, and MongoDB item exchange schemas.',
    architecture:
      'React TypeScript SPA deployed on Vercel backed by RESTful Express endpoints and MongoDB document storage.',
    securityNotes:
      'Authenticated user sessions, input validation on listing uploads, and owner-scoped listing updates.',
    testingApproach:
      'Verified listing creation, swap proposal flows, and responsive layouts across desktop and mobile viewports.',
    lessonsLearned: [
      'Clear item categorization and concise status states reduce friction in peer-to-peer marketplaces.',
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Browse and filter community clothing listings',
      'Create and manage personal swap listings',
      'Structured peer-to-peer exchange flow',
    ],
    coverImage: '/projects/demo/1.png',
    gallery: ['/projects/demo/1.png', '/projects/demo/2.png', '/projects/demo/3.png', '/projects/demo/4.png'],
    githubUrl: 'https://github.com/nuwanakanadil/demo',
    liveUrl: 'https://rewear-clothing-swap-platform.vercel.app/',
  },
  {
    slug: 'bidmaster',
    title: 'BidMaster',
    subtitle: 'Real-time online auction and bidding platform',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2024',
    featured: false,
    visibility: 'Public',
    summary:
      'An academic full-stack auction platform supporting user registration, item listings, real-time bid broadcasts via WebSockets, bid history, and an admin panel.',
    problem:
      'Concurrent auction bidding requires consistent state updates so multiple bidders see the latest highest bid in real time without manual page refreshes.',
    solution:
      'Combined an HTML/CSS/JavaScript frontend with a Node.js + Express backend, WebSocket real-time updates, and MongoDB persistence.',
    myContribution:
      'Worked on backend bidding logic, real-time WebSocket updates, and database persistence for items and bid history.',
    architecture:
      'Express HTTP + WebSocket server coordinating live bid events and persisting validated bids into MongoDB.',
    securityNotes:
      'Server-side bid validation ensuring new bids exceed current highest amounts and authenticated user attribution.',
    testingApproach:
      'Tested concurrent multi-browser bidding sessions, authentication, and admin item moderation.',
    lessonsLearned: [
      'Real-time applications must always treat the server database—never client state—as the source of truth for bid ordering.',
    ],
    techStack: ['Node.js', 'Express', 'WebSockets', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'User registration and authentication',
      'Live WebSocket bid updates and bid history tracking',
      'Admin panel for managing auction items and users',
    ],
    coverImage: '/projects/bidmaster/1.jpg',
    gallery: ['/projects/bidmaster/1.jpg', '/projects/bidmaster/2.jpg', '/projects/bidmaster/3.jpg'],
    githubUrl: 'https://github.com/nuwanakanadil/bidmaster',
  },
  {
    slug: 'trip-vista',
    title: 'TripVista',
    subtitle: 'Java MVC online tour guide and booking web application',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2024',
    featured: false,
    visibility: 'Private',
    summary:
      'A Java MVC web platform for exploring tour packages, viewing destination maps via Google Maps API, registering tour guides, and managing trip bookings.',
    problem:
      'Tour packages, guide assignments, and customer bookings needed a single structured web system instead of disconnected manual records.',
    solution:
      'Implemented a Java Servlets + JSP MVC application backed by MySQL and Apache Tomcat with user authentication, package management, and Google Maps integration.',
    myContribution:
      'Developed Java Servlet controllers, MySQL DAO queries, and JSP views within the SLIIT undergraduate group project.',
    architecture:
      'Classic three-tier Java MVC (JSP views, Servlet controllers, JDBC/MySQL data access layer) deployed on Apache Tomcat.',
    securityNotes:
      'Prepared JDBC statements to prevent SQL injection and session-based authentication for admin vs traveler roles.',
    testingApproach:
      'Verified package CRUD, guide registration, map rendering, and booking flows locally on Apache Tomcat + MySQL.',
    lessonsLearned: [
      'Building without modern meta-frameworks deepens understanding of raw HTTP sessions, servlets, and SQL transaction handling.',
    ],
    techStack: ['Java', 'JSP', 'Servlets', 'MVC', 'MySQL', 'Apache Tomcat', 'Google Maps API'],
    features: [
      'User authentication and saved favorites',
      'Tour package catalog with Google Maps destination views',
      'Tour guide registration, assignment, and admin management',
    ],
    coverImage: '/projects/trip-vista/1.jpg',
    gallery: ['/projects/trip-vista/1.jpg', '/projects/trip-vista/2.jpg', '/projects/trip-vista/3.jpg'],
  },
  {
    slug: 'kivrenza-website',
    title: 'Kivrenza Technologies Website',
    subtitle: 'Static-first corporate platform with edge AI/FAQ assistant',
    category: 'SaaS & Cloud',
    projectType: 'Founder Product',
    status: 'Production',
    year: '2026',
    featured: false,
    visibility: 'Private',
    summary:
      'The official corporate website for Kivrenza Technologies, featuring interactive LKR/USD pricing calculators, product showcase pages, secure inquiry intake, and a deterministic-fallback AI assistant.',
    problem:
      'Needed a fast, credible, zero-recurring-cost corporate platform that clearly communicates software engineering services, transparent pricing, and product offerings.',
    solution:
      'Built with Astro static output, Tailwind CSS v4, Cloudflare Workers, D1 lead intake, Turnstile bot protection, and an isolated AI assistant with deterministic FAQ fallback.',
    myContribution:
      'Sole architect and engineer — responsible for design system, Astro architecture, Workers security controls, pricing calculator, and Playwright regression suite.',
    architecture:
      'Static Astro frontend served on Cloudflare Workers with isolated edge endpoints for Turnstile-verified contact inquiries and quota-bounded AI assistance.',
    securityNotes:
      'Strict CSP headers, Turnstile verification, IP/session rate limiting, transient chat handling, and zero client-side secrets.',
    testingApproach:
      'Automated ESLint, Prettier, Astro check, Vitest unit tests, and Playwright responsive/accessibility tests.',
    lessonsLearned: [
      'Static-first Astro paired with small progressive scripts achieves near-instant load times while keeping infrastructure costs at LKR 0.',
    ],
    techStack: ['Astro', 'TypeScript', 'Tailwind CSS 4', 'Cloudflare Workers', 'Cloudflare D1', 'Playwright'],
    features: [
      'Transparent LKR/USD interactive package and payment calculator',
      'Grounded multilingual FAQ & AI assistant with atomic daily quota guard',
      'Dedicated Kivrenza Flow commercial landing page',
    ],
    coverImage: '/projects/portfolio-kivrenza-web.svg',
    gallery: [],
    liveUrl: 'https://kivrenza.kivrenza.workers.dev/',
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((p) => p.featured);
}
