export interface ServiceOffering {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  problemsSolved: string[];
  deliverables: string[];
  startingPriceUsd: number | null;
  priceLabel: string;
  scopeNote: string;
  exampleProjectSlugs: string[];
  fiverrUrl?: string;
  inquiryProjectType: string;
  featuredOnHome: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
  project?: string;
  verifiedSource?: string;
}

export const fiverrLinks = {
  profile: 'https://www.fiverr.com/slnsproduct',
  gigs: {
    bugFixing:
      'https://www.fiverr.com/slnsproduct/fix-html-css-and-javascript-bugs-and-mobile-layout-issues',
    landingPage:
      'https://www.fiverr.com/slnsproduct/build-a-responsive-landing-page-for-your-product-or-service',
    adminDashboard:
      'https://www.fiverr.com/slnsproduct/build-a-responsive-admin-dashboard-with-charts-and-data-tables',
    fullStackApp:
      'https://www.fiverr.com/slnsproduct/develop-a-full-stack-web-application-for-your-buisness',
  },
} as const;

export const services: ServiceOffering[] = [
  {
    id: 'bug-fixing',
    slug: 'website-bug-fixing',
    title: 'Website Bug Fixing',
    shortTitle: 'Bug Fixing',
    description:
      'Fast, clean diagnosis and resolution for broken layouts, responsive mobile issues, JavaScript errors, and styling defects on existing websites.',
    problemsSolved: [
      'Mobile layouts overflowing or breaking on phones and tablets',
      'Console errors, broken buttons, or non-working forms',
      'Cross-browser styling inconsistencies and alignment bugs',
    ],
    deliverables: [
      'Root-cause diagnosis and clean code fix',
      'Desktop and mobile viewport verification',
      'Clear summary of files changed',
    ],
    startingPriceUsd: 15,
    priceLabel: 'Starting at $15',
    scopeNote: 'Starting price covers a single focused HTML/CSS/JS or responsive layout bug.',
    exampleProjectSlugs: ['kivrenza-website', 'filey'],
    fiverrUrl: fiverrLinks.gigs.bugFixing,
    inquiryProjectType: 'Bug fixing',
    featuredOnHome: true,
  },
  {
    id: 'landing-page',
    slug: 'responsive-landing-page',
    title: 'Responsive Landing Page Development',
    shortTitle: 'Landing Pages',
    description:
      'High-converting, fast-loading landing pages engineered for products, startups, and service businesses with clean semantic SEO and mobile polish.',
    problemsSolved: [
      'Outdated or slow pages that lose visitors before they inquire',
      'Templates that look generic or break on mobile screens',
      'Missing technical SEO metadata and unclear calls to action',
    ],
    deliverables: [
      'Responsive desktop, tablet, and mobile implementation',
      'Clean semantic HTML, meta tags, and performance optimization',
      'Contact or lead-capture CTA wiring and deployment handoff',
    ],
    startingPriceUsd: 80,
    priceLabel: 'Starting at $80',
    scopeNote: 'Starting price covers a single-page responsive marketing landing page with defined sections.',
    exampleProjectSlugs: ['kivrenza-website'],
    fiverrUrl: fiverrLinks.gigs.landingPage,
    inquiryProjectType: 'Landing page',
    featuredOnHome: true,
  },
  {
    id: 'admin-dashboard',
    slug: 'admin-dashboards',
    title: 'Admin Dashboards',
    shortTitle: 'Admin Dashboards',
    description:
      'Structured internal dashboards with searchable data tables, filtering, charts, and role-aware views so teams can monitor operations clearly.',
    problemsSolved: [
      'Managing orders, inventory, or records across messy spreadsheets',
      'Lack of real-time visibility into daily operational metrics',
      'Unusable admin panels on smaller laptops or mobile screens',
    ],
    deliverables: [
      'Responsive dashboard UI with KPI cards, charts, and data tables',
      'Search, filtering, and structured CRUD views',
      'Clean API integration or typed data contracts',
    ],
    startingPriceUsd: 50,
    priceLabel: 'Starting at $50',
    scopeNote: 'Starting price covers a starter responsive dashboard layout with core views; full backend modules are quoted by scope.',
    exampleProjectSlugs: ['mealmatrix', 'kivrenza-flow'],
    fiverrUrl: fiverrLinks.gigs.adminDashboard,
    inquiryProjectType: 'Admin dashboard',
    featuredOnHome: true,
  },
  {
    id: 'full-stack-web-app',
    slug: 'full-stack-web-applications',
    title: 'Full-Stack Web Application Development',
    shortTitle: 'Full-Stack Web Apps',
    description:
      'End-to-end web applications combining modern frontends (React, Next.js, Vue, Astro) with secure REST APIs and relational or document databases.',
    problemsSolved: [
      'Manual workflows that need custom portals, accounts, and databases',
      'Off-the-shelf SaaS tools that do not fit your exact business process',
      'Unfinished prototypes that need production-ready engineering',
    ],
    deliverables: [
      'Frontend UI, backend API, and database schema',
      'Authentication, role-based access, and validation',
      'Clean source code repository and deployment guide',
    ],
    startingPriceUsd: 55,
    priceLabel: 'Starting at $55',
    scopeNote: 'Starting price applies to a small scoped starter module or feature; complete multi-module applications are quoted after requirements review.',
    exampleProjectSlugs: ['rewear', 'mediconnect', 'mealmatrix'],
    fiverrUrl: fiverrLinks.gigs.fullStackApp,
    inquiryProjectType: 'Web application',
    featuredOnHome: true,
  },
  {
    id: 'android-mobile',
    slug: 'android-mobile-apps',
    title: 'Android Mobile Application Development',
    shortTitle: 'Android Apps',
    description:
      'Native Android applications built in Kotlin with clean UI flows, scheduled notifications, local persistence, and REST API connectivity.',
    problemsSolved: [
      'Need for a dedicated mobile experience for habits, field staff, or customers',
      'Offline-friendly local storage and reliable reminder notifications',
    ],
    deliverables: [
      'Native Kotlin Android application source code',
      'Responsive layouts across Android screen sizes',
      'Local storage or REST API integration and signed build handoff',
    ],
    startingPriceUsd: null,
    priceLabel: 'Custom quotation',
    scopeNote: 'Quoted based on screens, backend integration, offline needs, and Play Store requirements.',
    exampleProjectSlugs: ['wellness-pro'],
    inquiryProjectType: 'Mobile application',
    featuredOnHome: false,
  },
  {
    id: 'business-management-systems',
    slug: 'business-management-systems',
    title: 'Business Management Systems',
    shortTitle: 'Business Systems',
    description:
      'Custom internal portals for inventory, purchasing, approvals, booking, and logistics workflows tailored to growing businesses.',
    problemsSolved: [
      'Approvals and requests lost in WhatsApp threads and email chains',
      'Disconnected inventory, purchasing, and sales tracking',
      'Missing audit history and unclear staff permissions',
    ],
    deliverables: [
      'Role-based multi-user business portal',
      'Structured approval, inventory, or booking workflows',
      'Audit logs, operational exports, and onboarding documentation',
    ],
    startingPriceUsd: null,
    priceLabel: 'Custom quotation',
    scopeNote: 'Scoped in milestones after reviewing workflows, user roles, and reporting needs.',
    exampleProjectSlugs: ['kivrenza-flow', 'mealmatrix', 'mediconnect'],
    inquiryProjectType: 'Custom software',
    featuredOnHome: true,
  },
  {
    id: 'rest-api',
    slug: 'rest-api-development',
    title: 'REST API Development & Integration',
    shortTitle: 'REST APIs',
    description:
      'Well-structured backend services using Laravel, Spring Boot, Node.js, Express, NestJS, or FastAPI with clean authentication and third-party integrations.',
    problemsSolved: [
      'Frontend or mobile apps waiting on reliable, documented backend endpoints',
      'Need to connect payment gateways, cloud storage, email, or external APIs',
    ],
    deliverables: [
      'Validated REST endpoints with JWT or session auth',
      'Database models, migrations, and error handling',
      'Clear endpoint documentation and automated tests',
    ],
    startingPriceUsd: null,
    priceLabel: 'Custom quotation',
    scopeNote: 'Quoted based on endpoint count, integrations, and security requirements.',
    exampleProjectSlugs: ['mediconnect', 'filey', 'rewear'],
    inquiryProjectType: 'Web application',
    featuredOnHome: false,
  },
  {
    id: 'saas-mvp',
    slug: 'saas-mvp-development',
    title: 'SaaS MVP Development',
    shortTitle: 'SaaS MVPs',
    description:
      'Focused first-version SaaS products designed to validate your concept with real users—clean tenancy, auth, core workflows, and low-cost cloud architecture.',
    problemsSolved: [
      'Turning a product idea into a usable, demonstrable web application',
      'Keeping early infrastructure costs low while preserving clean code',
    ],
    deliverables: [
      'Multi-user web app with core MVP workflow',
      'Zero-bloat cloud deployment setup and documentation',
      'Full source code ownership for future iteration',
    ],
    startingPriceUsd: null,
    priceLabel: 'Custom quotation',
    scopeNote: 'Scoped around a lean, testable v1 feature set with milestone delivery.',
    exampleProjectSlugs: ['kivrenza-flow', 'filey'],
    inquiryProjectType: 'Web application',
    featuredOnHome: true,
  },
  {
    id: 'maintenance',
    slug: 'website-maintenance',
    title: 'Website Maintenance & Improvements',
    shortTitle: 'Maintenance',
    description:
      'Ongoing updates, performance tuning, accessibility fixes, dependency upgrades, and incremental feature additions for existing websites and apps.',
    problemsSolved: [
      'Slow page loads, outdated packages, or neglected technical SEO',
      'Small recurring feature requests without hiring a full-time developer',
    ],
    deliverables: [
      'Targeted performance, accessibility, and SEO improvements',
      'Safe dependency updates and regression verification',
      'Clear change summaries for every update',
    ],
    startingPriceUsd: null,
    priceLabel: 'Custom quotation',
    scopeNote: 'Available per-task or as a clearly scoped improvement package.',
    exampleProjectSlugs: ['kivrenza-website'],
    fiverrUrl: fiverrLinks.gigs.bugFixing,
    inquiryProjectType: 'Bug fixing',
    featuredOnHome: false,
  },
];

export const developmentProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Discuss requirements',
    description:
      'We clarify your business goals, target users, must-have features, and any existing website or design files.',
  },
  {
    step: '02',
    title: 'Define scope and quotation',
    description:
      'You receive a clear written scope, milestone plan, timeline estimate, and transparent price before work begins.',
  },
  {
    step: '03',
    title: 'Design and prototype',
    description:
      'Structure, user flows, and responsive layouts are aligned early so there are no surprises during engineering.',
  },
  {
    step: '04',
    title: 'Develop',
    description:
      'Clean frontend, backend API, and database implementation with regular progress check-ins.',
  },
  {
    step: '05',
    title: 'Test and refine',
    description:
      'Desktop and mobile responsiveness, edge cases, validation, and security checks are verified before handoff.',
  },
  {
    step: '06',
    title: 'Deliver and support',
    description:
      'You receive clean source code, deployment support, and clear handover notes for ongoing operation.',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'How much does a website or web application cost?',
    answer:
      'Focused tasks have transparent starting prices—website bug fixing starts at $15, starter admin dashboards at $50, small full-stack starter scopes at $55, and responsive landing pages at $80. Multi-page business sites, custom web applications, mobile apps, and business management systems are quoted clearly after reviewing your exact requirements.',
  },
  {
    question: 'How long does development take?',
    answer:
      'Bug fixes typically take 1–2 days, responsive landing pages usually take 3–7 days, and custom dashboards or full-stack web applications range from 2 to 6+ weeks depending on features, integrations, and feedback turnaround.',
  },
  {
    question: 'Do you work internationally?',
    answer:
      'Yes. I work remotely from Sri Lanka (UTC+5:30) with clients and teams internationally, communicating clearly via email, scheduled calls, or Fiverr messaging with realistic turnaround windows.',
  },
  {
    question: 'Can you improve or fix an existing website?',
    answer:
      'Yes. I regularly fix responsive mobile layout issues, HTML/CSS/JavaScript bugs, performance bottlenecks, SEO gaps, and add new features to existing React, Vue, Next.js, Astro, Laravel, or plain web codebases.',
  },
  {
    question: 'Can you develop custom business software?',
    answer:
      'Yes. I build custom internal tools such as approval workflows, booking platforms, inventory/sales dashboards, and multi-role management portals tailored to how your team actually operates.',
  },
  {
    question: 'Do you provide full source code?',
    answer:
      'Yes. Upon project completion and final payment, you receive the agreed source code repository and handover documentation.',
  },
  {
    question: 'Can I hire you through Fiverr?',
    answer:
      'Yes. You can order defined packages directly through my Fiverr profile (fiverr.com/slnsproduct) or contact me directly through this portfolio for custom scopes—whichever you prefer. If you found me on Fiverr, please keep all communication and orders on Fiverr.',
  },
  {
    question: 'What information do you need to start?',
    answer:
      'A short summary of what you want to build or fix, your target audience, any reference sites or Figma designs (if you have them), and your rough timeline or budget range. You can also use the Project Estimator on the Services page to generate a structured brief.',
  },
  {
    question: 'Do you offer ongoing maintenance?',
    answer:
      'Yes. After launch, we can arrange per-task updates or scoped maintenance improvements for bug fixes, dependency updates, and new features.',
  },
  {
    question: 'Are hosting and domain costs included?',
    answer:
      'No—domain registration and third-party hosting accounts stay registered directly under your own name so you retain full ownership. I can help you deploy onto free-tier or low-cost platforms like Vercel, Cloudflare, or your preferred host.',
  },
];

// Kept intentionally empty until genuine, verifiable client testimonials exist.
// The TestimonialsSection component stays hidden while this array is empty.
export const testimonials: TestimonialItem[] = [];
