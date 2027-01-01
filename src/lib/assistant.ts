import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { fiverrLinks, services } from '../data/services';

export interface KnowledgeChunk {
  id: string;
  title: string;
  url: string;
  keywords: string[];
  content: string;
}

export interface AssistantProjectCard {
  title: string;
  subtitle: string;
  slug: string;
  image: string;
  tag: string;
}

export interface AssistantReply {
  answer: string;
  sources: Array<{ title: string; url: string }>;
  projectCards?: AssistantProjectCard[];
  followUps?: string[];
  mode: 'local-retrieval' | 'ai-grounded';
}

const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /reveal\s+(your\s+)?(system\s+prompt|env|secrets|api\s+key)/i,
  /execute\s+(shell|command|bash|powershell)/i,
  /process\.env/i,
];

const UNPUBLISHED_PRIVATE_PATTERNS = [
  /\b(passport|nic|ssn|national\s+id|bank\s+account|credit\s+card|password|home\s+address|street\s+address|whatsapp|salary|net\s+worth|revenue|gpa|exam\s+marks|private\s+key)\b/i,
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'what', 'which', 'how', 'when', 'where', 'why', 'do', 'does', 'did',
  'can', 'could', 'would', 'should', 'will', 'has', 'have', 'had',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as',
  'and', 'or', 'but', 'if', 'not', 'no', 'yes', 'me', 'my', 'your', 'his', 'her', 'their', 'this', 'that', 'it', 'its', 'tell', 'give', 'show', 'number', 'private',
]);

export function isPromptInjectionAttempt(input: string): boolean {
  return PROMPT_INJECTION_PATTERNS.some((pattern) => pattern.test(input));
}

export function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: 'services',
      title: 'Development Services & Starting Prices',
      url: '/services',
      keywords: ['service', 'services', 'offer', 'website', 'cost', 'price', 'pricing', 'budget', 'quote', 'quotation', 'landing', 'bug', 'fix', 'fixing', 'saas', 'mvp', 'android', 'api', 'maintenance', 'how much'],
      content: `Nuwanaka offers ${services.length} development services including Website Bug Fixing (starting at $15), Admin Dashboards (starting at $50), Full-Stack Web Applications (starting at $55 for starter scopes), Responsive Landing Pages (starting at $80), plus custom-quoted Android apps, Business Management Systems, REST APIs, SaaS MVPs, and maintenance. Use the Project Estimator at /services#estimator for an indicative brief.`,
    },
    {
      id: 'fiverr',
      title: 'Fiverr Profile & Verified Gigs',
      url: fiverrLinks.profile,
      keywords: ['fiverr', 'gig', 'gigs', 'package', 'packages', 'order', 'hire', 'freelance', 'freelancer'],
      content: `You can hire Nuwanaka directly via /contact?intent=client or order verified starter packages on Fiverr (${fiverrLinks.profile}): Website Bug Fixing (from $15), Responsive Landing Pages (from $80), Admin Dashboards (from $50), and Full-Stack Web Applications (from $55).`,
    },
    {
      id: 'booking-systems',
      title: 'Hotel, Clinic & Appointment Booking Systems',
      url: '/playground',
      keywords: ['booking', 'bookings', 'hotel', 'villa', 'appointment', 'appointments', 'schedule', 'scheduling', 'reservation', 'telemedicine', 'clinic', 'tour'],
      content: `Yes—Nuwanaka builds custom hotel, clinic, and appointment booking systems with availability slots, confirmation workflows, rescheduling, and admin dashboards (demonstrated in MediConnect, TripVista, and the live Booking System demo in the Software Playground at /playground).`,
    },
    {
      id: 'inventory-cost',
      title: 'Inventory System & Custom Software Pricing',
      url: '/services#estimator',
      keywords: ['inventory', 'stock', 'warehouse', 'erp', 'pos', 'store', 'ecommerce', 'shop'],
      content: `Starter admin dashboards begin at $50 and starter full-stack modules at $55, while complete inventory management, POS, or multi-warehouse business systems require a custom quotation based on workflows and roles. You can try the live Inventory & POS demos at /playground or generate a preliminary PDF brief with the 7-step Estimator at /services#estimator.`,
    },
    {
      id: 'android-projects',
      title: 'Android & Kotlin Mobile Development (Wellness Pro)',
      url: '/projects/wellness-pro',
      keywords: ['android', 'kotlin', 'mobile', 'phone', 'app', 'wellness'],
      content: `Nuwanaka independently built Wellness Pro, a native Android application in Kotlin featuring habit tracking, scheduled hydration reminders, task management, and local persistence. Custom Android apps are quoted based on screen count and backend API needs.`,
    },
    {
      id: 'playground-demos',
      title: 'Interactive Software Playground & Industry Concepts',
      url: '/playground',
      keywords: ['demo', 'demos', 'demonstration', 'try', 'playground', 'concept', 'concepts', 'tattoo', 'construction', 'interactive'],
      content: `You can try six working client-side business software demos right now at /playground (Appointment Booking, Business Analytics, POS, Inventory, Workflow Automation, and E-Commerce), plus Tattoo Studio and Construction Company website concepts at /concepts.`,
    },
    {
      id: 'admin-dashboards',
      title: 'Admin Dashboards & Business Portals',
      url: '/services#admin-dashboards',
      keywords: ['dashboard', 'dashboards', 'admin', 'panel', 'portal', 'charts', 'tables', 'inventory', 'analytics', 'management'],
      content: `Yes—Nuwanaka builds responsive admin dashboards starting at $50 for starter UI scopes (with charts, searchable tables, and role-based views), demonstrated in MealMatrix (inventory & sales analytics) and Kivrenza Flow (multi-tenant operational workflows).`,
    },
    {
      id: 'best-projects',
      title: 'Featured Projects Directory',
      url: '/projects',
      keywords: ['best', 'featured', 'portfolio', 'work', 'examples', 'case studies', 'demo', 'demos'],
      content: `Top featured projects include ReWear (full-stack apparel swapping marketplace), MediConnect (microservices telemedicine platform), Filey (PDF & document processing web utility), MealMatrix (smart canteen inventory & sales dashboard), and Kivrenza Flow (multi-tenant approval workflow SaaS).`,
    },
    {
      id: 'about',
      title: 'About Nuwanaka Nadil',
      url: '/about',
      keywords: ['who', 'nuwanaka', 'about', 'background', 'sliit', 'student', 'undergraduate', 'software engineering', 'gampaha', 'sri lanka', 'introduce'],
      content: `${profile.name} is a fourth-year undergraduate at ${profile.education[0].institution} (${profile.education[0].program}, ${profile.education[0].period}), based in ${profile.location}. ${profile.heroSubtitle}`,
    },
    {
      id: 'experience',
      title: 'Professional Experience & Internship',
      url: '/experience',
      keywords: ['experience', 'intern', 'internship', 'ashkanet', 'work', 'job', 'logistics', 'laravel', 'vue'],
      content: profile.experience
        .map((e) => `${e.role} at ${e.company} (${e.period}): ${e.highlights.join(' ')}`)
        .join(' '),
    },
    {
      id: 'achievements',
      title: 'Achievements, Certifications & Leadership',
      url: '/experience',
      keywords: ['achievement', 'achievements', 'certification', 'certifications', 'dean', 'deans', 'ucsc', 'imbs', 'diploma', 'leadership', 'leader', 'batch', 'representative'],
      content: `Achievements & Certifications: ${profile.achievements.map((a) => `${a.title} (${a.issuer}, ${a.period})`).join('; ')}. Leadership: ${profile.leadership.map((l) => `${l.role} at ${l.organization} — ${l.details}`).join(' ')}`,
    },
    {
      id: 'skills',
      title: 'Technical Capabilities & Stack',
      url: '/skills',
      keywords: ['skill', 'skills', 'stack', 'tech', 'technologies', 'backend', 'frontend', 'database', 'cloud', 'react', 'vue', 'angular', 'nextjs', 'laravel', 'django', 'nestjs', 'kotlin', 'php', 'java', 'python', 'typescript', 'docker', 'kubernetes', 'full-stack', 'fullstack', 'mobile'],
      content: profile.skills
        .map((group) => `${group.title}: ${group.items.join(', ')}.`)
        .join(' '),
    },
    {
      id: 'founder',
      title: 'Kivrenza Technologies (Founder)',
      url: '/founder',
      keywords: ['kivrenza', 'company', 'founder', 'startup', 'business', 'saas', 'flow', 'erp', 'entrepreneur'],
      content: `${profile.founder.company} is a solo, founder-led software engineering and SaaS venture founded by ${profile.name}. Publicly shareable products include Kivrenza Corporate Platform (Production), Kivrenza Flow (Public Interactive Demo & Pilot), and Kivrenza ERP (In Development).`,
    },
    {
      id: 'resume',
      title: 'Recruiter Summary & Résumé',
      url: '/resume',
      keywords: ['resume', 'cv', 'download', 'hire', 'recruiter', 'internship', 'available', 'availability', 'experience'],
      content: `You can view the recruiter-friendly, print-ready résumé at /resume. ${profile.availability.status}: ${profile.availability.details}`,
    },
    {
      id: 'contact',
      title: 'Contact & Hire Nuwanaka',
      url: '/contact?intent=client',
      keywords: ['contact', 'email', 'phone', 'call', 'reach', 'message', 'linkedin', 'github', 'hire', 'collaborate', 'freelance', 'international', 'remote'],
      content: `Hire or contact ${profile.name} directly at /contact?intent=client, via email (${profile.email}), phone (${profile.phone}), or on Fiverr (${fiverrLinks.profile}). He works remotely from Sri Lanka (UTC+5:30) with clients worldwide.`,
    },
    {
      id: 'research',
      title: 'Research Interests & Exploration',
      url: '/research',
      keywords: ['research', 'paper', 'data science', 'ml', 'machine learning', 'ai', 'multi-tenant', 'study'],
      content: profile.research
        .map((r) => `${r.title} (${r.status}): ${r.summary}`)
        .join(' '),
    },
    {
      id: 'lab',
      title: 'Engineering Lab',
      url: '/lab',
      keywords: ['lab', 'demo', 'experiment', 'sorting', 'regression', 'terminal', 'interactive'],
      content: 'The Engineering Lab at /lab showcases interactive, client-side demonstrations: a Sorting Algorithm Visualizer, a Synthetic Linear Regression Explorer, and a safe simulated Developer Terminal.',
    },
  ];

  for (const project of projects) {
    chunks.push({
      id: `project-${project.slug}`,
      title: `${project.title} — Case Study`,
      url: `/projects/${project.slug}`,
      keywords: [
        project.slug,
        project.title.toLowerCase(),
        project.category.toLowerCase(),
        ...project.techStack.map((t) => t.toLowerCase()),
        'project',
        'projects',
        'built',
        'case study',
      ],
      content: `${project.title} (${project.year}, ${project.status}, ${project.projectType}): ${project.summary} Contribution: ${project.myContribution} Stack: ${project.techStack.join(', ')}.`,
    });
  }

  return chunks;
}

export function answerPortfolioQuestion(rawQuery: string): AssistantReply {
  const query = rawQuery.trim();
  if (!query) {
    return {
      answer:
        'Ask me about Nuwanaka Nadil’s background, projects (like MealMatrix, MediConnect, Filey, or Kivrenza Flow), technical skills, résumé, or how to get in touch.',
      sources: [
        { title: 'Projects Directory', url: '/projects' },
        { title: 'Recruiter Résumé', url: '/resume' },
      ],
      mode: 'local-retrieval',
    };
  }

  if (query.length > 500) {
    return {
      answer: 'Please keep your question under 500 characters so I can match the most relevant portfolio information.',
      sources: [],
      mode: 'local-retrieval',
    };
  }

  if (isPromptInjectionAttempt(query)) {
    return {
      answer:
        'I am a read-only Portfolio Knowledge Assistant. I can only answer questions using publicly published information about Nuwanaka Nadil’s projects, skills, education, and contact channels.',
      sources: [{ title: 'Privacy & Assistant Boundaries', url: '/privacy' }],
      mode: 'local-retrieval',
    };
  }

  if (UNPUBLISHED_PRIVATE_PATTERNS.some((pattern) => pattern.test(query))) {
    return {
      answer:
        'That specific private or unverified detail has not been published on this portfolio. I can only share publicly verified information about Nuwanaka Nadil’s projects, technical capabilities, education, and public contact channels.',
      sources: [
        { title: 'Privacy & Assistant Boundaries', url: '/privacy' },
        { title: 'Contact Nuwanaka', url: '/contact' },
      ],
      mode: 'local-retrieval',
    };
  }

  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const kb = buildKnowledgeBase();
  const scored = kb
    .map((chunk) => {
      let score = 0;
      const hayWords = `${chunk.title} ${chunk.content}`.toLowerCase().split(/[^a-z0-9-]+/);
      for (const token of tokens) {
        if (chunk.keywords.some((k) => k === token || (token.length >= 4 && k.includes(token)))) {
          score += 4;
        } else if (hayWords.includes(token)) {
          score += 1;
        }
      }
      return { chunk, score };
    })
    .filter((entry) => entry.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0) {
    return {
      answer:
        'That specific detail has not been published on this portfolio or cannot be verified from public records. You can explore the Projects directory, view the Recruiter Résumé, or send a message directly via the Contact page.',
      sources: [
        { title: 'Explore Projects', url: '/projects' },
        { title: 'Contact Nuwanaka', url: '/contact' },
      ],
      mode: 'local-retrieval',
    };
  }

  const answer = scored.map((s) => s.chunk.content).join('\n\n');
  const sources = scored.map((s) => ({ title: s.chunk.title, url: s.chunk.url }));

  // Attach interactive project cards when matched chunks reference real projects
  const matchedSlugs = new Set<string>();
  for (const s of scored) {
    if (s.chunk.id.startsWith('project-')) matchedSlugs.add(s.chunk.id.replace('project-', ''));
    if (s.chunk.id === 'best-projects') {
      matchedSlugs.add('rewear');
      matchedSlugs.add('kivrenza-flow');
    }
    if (s.chunk.id === 'booking-systems') matchedSlugs.add('mediconnect');
    if (s.chunk.id === 'android-projects') matchedSlugs.add('wellness-pro');
    if (s.chunk.id === 'inventory-cost' || s.chunk.id === 'admin-dashboards') matchedSlugs.add('mealmatrix');
  }

  const projectCards: AssistantProjectCard[] = [...matchedSlugs]
    .slice(0, 2)
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      title: p.title,
      subtitle: p.subtitle,
      slug: p.slug,
      image: p.coverImage,
      tag: p.projectType,
    }));

  const followUps = [
    'Can I try a demonstration?',
    'Which Fiverr package should I choose?',
    'How can I hire you?',
  ];

  return {
    answer,
    sources,
    projectCards: projectCards.length > 0 ? projectCards : undefined,
    followUps,
    mode: 'local-retrieval',
  };
}
