export type ProjectCategory =
  | 'Full-Stack'
  | 'SaaS & Cloud'
  | 'Web App'
  | 'Mobile App'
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
  targetAudience?: string;
  commercialCapabilities?: string[];
  businessValue?: string;
  recommendedService?: string;
  repoNote?: string;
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
    slug: 'rewear',
    title: 'ReWear',
    subtitle: 'Full-Stack Apparel Swapping Platform',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2026',
    featured: true,
    visibility: 'Public',
    summary:
      'A full-stack apparel swapping platform for listing, browsing, and exchanging clothing, complete with swap requests, reviews, notifications, real-time communication, and administration functionality.',
    targetAudience: 'Peer-to-peer marketplaces, community commerce startups, and circular-economy platforms.',
    commercialCapabilities: [
      'Marketplace listing & exchange workflows',
      'User authentication & email verification',
      'Cloud image uploads & moderation',
      'Reviews, notifications & admin panel',
    ],
    businessValue:
      'Demonstrates the exact foundation needed for custom buyer/seller marketplaces, rental platforms, or community exchange apps.',
    recommendedService: 'Web application',
    repoNote: 'Public GitHub repository (originally named "demo" in my GitHub account).',
    problem:
      'Encouraging sustainable clothing reuse requires a structured, trustworthy digital exchange platform with verified accounts, clear swap workflows, and moderation tools rather than informal social media threads.',
    solution:
      'Built a React + TypeScript frontend backed by Node.js, Express.js, MongoDB, and Mongoose with registration, email verification, JWT authentication, protected routes, Cloudinary image storage, and real-time communication.',
    myContribution:
      'Developed full-stack listing, browsing, swap request, review, notification, and administration features along with email verification, JWT protected routes, and Cloudinary media integration.',
    architecture:
      'React TypeScript SPA communicating with RESTful Node.js/Express.js APIs, MongoDB via Mongoose ODM, Cloudinary image hosting, and real-time communication channels.',
    securityNotes:
      'Email verification on registration, JWT-based authentication, protected frontend/backend routes, and role-scoped administration controls.',
    testingApproach:
      'Verified registration, email verification, listing uploads, swap request lifecycle, reviews, notifications, and responsive layouts across devices.',
    lessonsLearned: [
      'Combining email verification with JWT-protected routes builds trust in peer-to-peer exchange marketplaces.',
      'Offloading apparel photo uploads to Cloudinary keeps backend APIs lightweight and fast.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Cloudinary'],
    features: [
      'Listing, browsing, and exchanging clothing with structured swap requests',
      'User registration, email verification, JWT authentication, and protected routes',
      'Reviews, notifications, real-time communication, and admin management',
      'Cloudinary image storage for apparel listings',
    ],
    coverImage: '/projects/demo/1.png',
    gallery: ['/projects/demo/1.png', '/projects/demo/2.png', '/projects/demo/3.png', '/projects/demo/4.png'],
    githubUrl: 'https://github.com/nuwanakanadil/demo',
    liveUrl: 'https://rewear-clothing-swap-platform.vercel.app/',
  },
  {
    slug: 'mediconnect',
    title: 'MediConnect',
    subtitle: 'Microservices-Based Telemedicine Platform',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2026',
    featured: true,
    visibility: 'Private',
    summary:
      'A microservices-based telemedicine platform built in a four-member team with role-based patient, doctor, and administrator dashboards, backend microservices, and AI symptom prediction.',
    targetAudience: 'Clinics, healthcare providers, appointment-driven service businesses, and multi-role portals.',
    commercialCapabilities: [
      'Appointment & booking management',
      'Role-based patient, doctor & admin dashboards',
      'Polyglot microservices & REST APIs',
      'Containerized Docker & Kubernetes architecture',
    ],
    businessValue:
      'Shows how complex multi-role portals with scheduling, notifications, and modular backend services can be engineered cleanly.',
    recommendedService: 'Custom software',
    problem:
      'Patients often face fragmented appointment booking, scattered medical workflows, and limited access to remote consultations and early symptom guidance.',
    solution:
      'Designed backend microservices and REST APIs using Spring Boot (Java) and FastAPI (Python) with an Angular + TypeScript frontend, JWT authentication, MongoDB persistence, Docker support, and Kubernetes deployment configuration.',
    myContribution:
      'Collaborated in a four-member team to design backend microservices and REST APIs for authentication, patient and doctor management, appointments, telemedicine, payments, notifications, and AI symptom prediction, plus Docker and Kubernetes setup.',
    architecture:
      'Angular TypeScript SPA integrated with polyglot Spring Boot and FastAPI microservices backed by MongoDB, containerized with Docker and deployed via Kubernetes manifests.',
    securityNotes:
      'JWT-based authentication, strict role-based access control across Patient, Doctor, and Administrator dashboards, and verified doctor onboarding.',
    testingApproach:
      'End-to-end verification across appointment scheduling, telemedicine sessions, payments, notifications, AI symptom prediction, and containerized startup.',
    lessonsLearned: [
      'Explicit REST API contracts between Spring Boot and FastAPI services keep multi-language microservices cohesive.',
      'Docker and Kubernetes configurations make multi-service healthcare systems reproducible across environments.',
    ],
    techStack: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'FastAPI', 'Python', 'MongoDB', 'Docker', 'Kubernetes'],
    features: [
      'Role-based patient, doctor, and administrator dashboards',
      'Microservices for auth, patient/doctor management, appointments, telemedicine, payments, and notifications',
      'FastAPI-powered AI symptom prediction service',
      'JWT authentication, MongoDB persistence, Docker, and Kubernetes deployment configuration',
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
    slug: 'filey',
    title: 'Filey',
    subtitle: 'Document & Image Processing Platform',
    category: 'AI & Tooling',
    projectType: 'Personal Project',
    status: 'Completed',
    year: '2025',
    featured: true,
    visibility: 'Public',
    summary:
      'A document and image processing platform for PDF merging, splitting, compression, and image-to-PDF, PDF-to-DOCX, and PDF-to-PowerPoint conversion.',
    targetAudience: 'SaaS tool founders, document-heavy teams, and businesses needing automated file workflows.',
    commercialCapabilities: [
      'Binary file upload & document conversion',
      'Spring Boot REST API processing pipelines',
      'Clean self-service web utility UX',
    ],
    businessValue:
      'Demonstrates fast, reliable web utility and SaaS MVP architecture for file-processing or conversion products.',
    recommendedService: 'Web application',
    repoNote: 'Public GitHub repository (pdf-site).',
    problem:
      'Everyday document tasks such as merging, splitting, compressing, and converting PDFs are frequently scattered across slow, ad-heavy online tools.',
    solution:
      'Built Spring Boot REST APIs in Java and integrated a React frontend focused on reliable binary file handling and fast document processing performance.',
    myContribution:
      'Designed and developed the complete platform end-to-end — Spring Boot REST APIs, document conversion pipelines, and the React user interface.',
    architecture:
      'React frontend deployed on Vercel communicating with Java Spring Boot REST APIs engineered for reliable file uploads, transformations, and downloads.',
    securityNotes:
      'File-type validation, bounded payload handling, and transient processing without permanent storage of user documents.',
    testingApproach:
      'Verified PDF merging, splitting, compression, image-to-PDF, PDF-to-DOCX, and PDF-to-PowerPoint conversion across varied sample documents.',
    lessonsLearned: [
      'Reliable binary file handling requires strict MIME checks, stream cleanup, and clear user feedback.',
      'Optimizing server-side document pipelines directly improves conversion throughput and stability.',
    ],
    techStack: ['React', 'Spring Boot', 'Java', 'REST APIs'],
    features: [
      'PDF merging, splitting, and compression',
      'Image-to-PDF, PDF-to-DOCX, and PDF-to-PowerPoint conversion',
      'Spring Boot REST APIs engineered for reliable file handling',
      'Clean React frontend with responsive processing feedback',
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
    slug: 'mealmatrix',
    title: 'MealMatrix',
    subtitle: 'Smart Canteen Management System',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2025',
    featured: true,
    visibility: 'Private',
    summary:
      'A smart canteen management system built with Next.js featuring System Administrator and Sales & Promotions modules for menu management, inventory control, promotions, and sales analytics.',
    targetAudience: 'Restaurants, cafeterias, retail outlets, and inventory-driven SMEs.',
    commercialCapabilities: [
      'Inventory & menu control',
      'Sales analytics & operational dashboards',
      'Promotions & campaign management',
      'Role-based admin workflows',
    ],
    businessValue:
      'Demonstrates practical business dashboards combining stock control, sales tracking, and promotions in one web portal.',
    recommendedService: 'Admin dashboard',
    problem:
      'University canteens relied on manual queues and disconnected spreadsheets, causing peak-hour bottlenecks, stock discrepancies, and limited visibility into sales performance.',
    solution:
      'Implemented role-based access and full frontend-backend integration in Next.js for menu management, inventory tracking, promotional campaigns, and sales analytics dashboards.',
    myContribution:
      'Developed System Administrator and Sales & Promotions functionality, including menu management, inventory control, promotions, sales analytics, and role-based access workflows.',
    architecture:
      'Next.js full-stack web application with role-based access control, REST APIs, real-time order updates, and analytics reporting for canteen operations.',
    securityNotes:
      'Role-based access control separating System Administrators, staff, and student users with validated operational workflows.',
    testingApproach:
      'Functional end-to-end verification of menu updates, inventory adjustments, promotional rules, role permissions, and sales analytics.',
    lessonsLearned: [
      'Clear role-based workflows streamline daily operations for both canteen administrators and customers.',
      'Integrating inventory control directly with menu and promotion states prevents overselling during peak hours.',
    ],
    techStack: ['Next.js', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
    features: [
      'System Administrator module for menu management and inventory control',
      'Sales & Promotions module with campaign management and sales analytics',
      'Role-based access control and frontend-backend integration',
      'Streamlined digital canteen ordering and management workflows',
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
    slug: 'wellness-pro',
    title: 'Wellness Pro',
    subtitle: 'Mobile Wellness Application',
    category: 'Mobile App',
    projectType: 'Personal Project',
    status: 'Completed',
    year: '2025',
    featured: false,
    visibility: 'Private',
    summary:
      'An independently developed Kotlin mobile wellness application featuring habit tracking, hydration reminders, task management, and calming music suggestions.',
    problem:
      'Users juggling study and work schedules often struggle to maintain daily hydration, positive habits, and stress-relief routines across separate apps.',
    solution:
      'Built a cohesive Android mobile application in Kotlin combining habit tracking, scheduled hydration reminders, task management, and calming music suggestions with local persistence.',
    myContribution:
      'Independently handled the complete mobile development lifecycle — UI design, Kotlin implementation, scheduled notifications, and local data storage.',
    architecture:
      'Native Android application written in Kotlin with structured UI components, notification scheduling for hydration reminders, and persistent on-device storage.',
    securityNotes:
      'Privacy-friendly local data storage keeping personal wellness habits and daily tasks on-device.',
    testingApproach:
      'Tested habit creation, daily check-ins, reminder notification triggers, task state persistence, and responsive layouts across Android screen sizes.',
    lessonsLearned: [
      'Owning the entire mobile lifecycle from UI design to notifications reinforces user-centered engineering.',
      'Reliable background reminder scheduling is critical for daily habit and hydration apps.',
    ],
    techStack: ['Kotlin', 'Android', 'Mobile Development', 'Notifications', 'Local Storage'],
    features: [
      'Daily habit tracking and progress monitoring',
      'Scheduled hydration reminders via mobile notifications',
      'Integrated personal task management',
      'Calming music suggestions for focus and relaxation',
    ],
    coverImage: '/projects/portfolio-wellness-pro.svg',
    gallery: [],
  },
  {
    slug: 'kivrenza-flow',
    title: 'Kivrenza Flow',
    subtitle: 'Multi-tenant business workflow and approval automation SaaS',
    category: 'SaaS & Cloud',
    projectType: 'Founder Product',
    status: 'Public Preview',
    year: '2026',
    featured: false,
    visibility: 'Private',
    summary:
      'A multi-tenant workflow and approval automation platform built under Kivrenza Technologies to replace scattered email, spreadsheet, and messaging-based company approvals.',
    targetAudience: 'Growing SMEs, operations managers, and teams replacing WhatsApp/email approvals.',
    commercialCapabilities: [
      'Multi-tenant SaaS workspace isolation',
      'Conditional multi-stage approval workflows',
      'Operational task handoffs & audit history',
      'Zero-bloat edge architecture on Cloudflare Workers',
    ],
    businessValue:
      'Shows end-to-end commercial SaaS product engineering from tenant isolation to visual workflow configuration.',
    recommendedService: 'Custom software',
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
    coverImage: '/projects/kivrenza-flow-dashboard.png',
    gallery: ['/projects/kivrenza-flow-dashboard.png'],
    liveUrl: 'https://kivrenza-flow.kivrenza.workers.dev/',
  },
  {
    slug: 'trip-vista',
    title: 'TripVista',
    subtitle: 'Java Web Application for Tour Guide & Booking Management',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2024',
    featured: false,
    visibility: 'Private',
    summary:
      'A Java MVC web application for tour booking and administration, featuring tour package catalogs, Google Maps destination views, and tour guide assignment logic.',
    problem:
      'Tour packages, guide assignments, and customer bookings needed a single structured web system instead of disconnected manual records.',
    solution:
      'Implemented administration and booking modules in a Java Servlets + JSP MVC web application backed by MySQL and Apache Tomcat, including tour guide assignment logic.',
    myContribution:
      'Developed administration and booking modules for the Java web application, including tour guide assignment logic, MySQL DAO queries, and JSP views.',
    architecture:
      'Classic three-tier Java MVC (JSP views, Servlet controllers, JDBC/MySQL data access layer) deployed on Apache Tomcat.',
    securityNotes:
      'Prepared JDBC statements to prevent SQL injection and session-based authentication for admin vs traveler roles.',
    testingApproach:
      'Verified booking workflows, tour guide assignment logic, package CRUD, and map rendering on Apache Tomcat + MySQL.',
    lessonsLearned: [
      'Building without modern meta-frameworks deepens understanding of raw HTTP sessions, servlets, and SQL transaction handling.',
    ],
    techStack: ['Java', 'JSP', 'Servlets', 'MVC', 'MySQL', 'Apache Tomcat', 'Google Maps API'],
    features: [
      'Administration and booking modules with tour guide assignment logic',
      'Tour package catalog with Google Maps destination views',
      'User authentication and saved favorites',
    ],
    coverImage: '/projects/trip-vista/1.jpg',
    gallery: ['/projects/trip-vista/1.jpg', '/projects/trip-vista/2.jpg', '/projects/trip-vista/3.jpg'],
  },
  {
    slug: 'bidmaster',
    title: 'BitMaster',
    subtitle: 'Real-Time Online Bidding & Auction Management Platform',
    category: 'Full-Stack',
    projectType: 'Academic Group Project',
    status: 'Completed',
    year: '2024',
    featured: false,
    visibility: 'Public',
    summary:
      'A full-stack auction platform featuring real-time bidding, automatic highest-bid detection, and administration functionality for product and auction management.',
    problem:
      'Concurrent auction bidding requires consistent state updates so multiple bidders see the latest highest bid in real time without manual page refreshes.',
    solution:
      'Combined an HTML/CSS/JavaScript frontend with a Node.js + Express backend, WebSocket real-time bidding, automatic highest-bid detection, and MongoDB persistence.',
    myContribution:
      'Implemented real-time bidding, automatic highest-bid detection, and administration functionality for product and auction management.',
    architecture:
      'Express HTTP + WebSocket server coordinating live bid events and persisting validated bids into MongoDB.',
    securityNotes:
      'Server-side bid validation ensuring new bids exceed current highest amounts and authenticated user attribution.',
    testingApproach:
      'Tested concurrent multi-browser bidding sessions, automatic highest-bid detection, authentication, and admin auction moderation.',
    lessonsLearned: [
      'Real-time applications must always treat the server database—never client state—as the source of truth for bid ordering.',
    ],
    techStack: ['Node.js', 'Express.js', 'WebSockets', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Real-time bidding with live WebSocket updates',
      'Automatic highest-bid detection and bid history tracking',
      'Administration functionality for product and auction management',
    ],
    coverImage: '/projects/bidmaster/1.jpg',
    gallery: ['/projects/bidmaster/1.jpg', '/projects/bidmaster/2.jpg', '/projects/bidmaster/3.jpg'],
    githubUrl: 'https://github.com/nuwanakanadil/bidmaster',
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
