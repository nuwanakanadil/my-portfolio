import { profile } from '../data/profile';
import { projects } from '../data/projects';

export interface KnowledgeChunk {
  id: string;
  title: string;
  url: string;
  keywords: string[];
  content: string;
}

export interface AssistantReply {
  answer: string;
  sources: Array<{ title: string; url: string }>;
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
      title: 'Contact & Collaboration',
      url: '/contact',
      keywords: ['contact', 'email', 'phone', 'call', 'reach', 'message', 'linkedin', 'github', 'hire', 'collaborate', 'freelance'],
      content: `Reach ${profile.name} via the contact form at /contact, email (${profile.email}), phone (${profile.phone}), GitHub (${profile.socials.github}), or LinkedIn (${profile.socials.linkedin}).`,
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

  return {
    answer,
    sources,
    mode: 'local-retrieval',
  };
}
