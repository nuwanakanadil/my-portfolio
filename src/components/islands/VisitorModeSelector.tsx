import { useEffect, useState } from 'react';
import { Briefcase, Code2, RotateCcw, UserCheck, ArrowRight } from 'lucide-react';
import { fiverrLinks } from '../../data/services';

type VisitorMode = 'default' | 'client' | 'recruiter' | 'developer';

const STORAGE_KEY = 'nn_visitor_mode';

const MODE_CONFIG: Record<
  Exclude<VisitorMode, 'default'>,
  {
    label: string;
    shortLabel: string;
    summary: string;
    links: Array<{ label: string; href: string; external?: boolean; primary?: boolean }>;
  }
> = {
  client: {
    label: "I'm looking to hire a developer",
    shortLabel: 'Hire a Developer',
    summary: 'Jump straight to transparent pricing, interactive software demos, and project inquiries.',
    links: [
      { label: 'Services & Pricing', href: '/services', primary: true },
      { label: 'Try Live Demos', href: '/playground' },
      { label: '7-Step Estimator', href: '/services#estimator' },
      { label: 'Fiverr Packages ↗', href: fiverrLinks.profile, external: true },
      { label: 'Start a Project', href: '/contact?intent=client' },
    ],
  },
  recruiter: {
    label: "I'm a recruiter",
    shortLabel: 'Recruiter',
    summary: 'Quick access to my print-ready resume, AshkaNet internship, SLIIT Software Engineering track, and verified work.',
    links: [
      { label: 'Recruiter Resume', href: '/resume', primary: true },
      { label: 'Experience & SLIIT', href: '/experience' },
      { label: 'All 9 Projects', href: '/projects' },
      { label: 'Tech Capabilities', href: '/skills' },
      { label: 'Contact for Roles', href: '/contact?intent=recruiter' },
    ],
  },
  developer: {
    label: "I'm exploring your engineering work",
    shortLabel: 'Engineering',
    summary: 'Explore architecture diagrams, interactive client-side experiments, public GitHub repos, and engineering notes.',
    links: [
      { label: 'Engineering Lab', href: '/lab', primary: true },
      { label: 'Software Playground', href: '/playground' },
      { label: 'Technical Writing', href: '/blog' },
      { label: 'Research Notes', href: '/research' },
      { label: 'GitHub ↗', href: 'https://github.com/nuwanakanadil', external: true },
    ],
  },
};

export function VisitorModeSelector() {
  const [mode, setMode] = useState<VisitorMode>('default');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as VisitorMode | null;
      if (saved && (saved === 'client' || saved === 'recruiter' || saved === 'developer')) {
        setMode(saved);
      }
    } catch {}
  }, []);

  const choose = (next: VisitorMode) => {
    setMode(next);
    try {
      if (next === 'default') localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  };

  const activeConfig = mode === 'default' ? null : MODE_CONFIG[mode];

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface/90 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Tailor your view (optional):
          </span>
          <button
            type="button"
            onClick={() => choose('client')}
            aria-pressed={mode === 'client'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
              mode === 'client'
                ? 'bg-accent text-neutral-950'
                : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/45 hover:text-ink'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Hire a Developer</span>
          </button>
          <button
            type="button"
            onClick={() => choose('recruiter')}
            aria-pressed={mode === 'recruiter'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
              mode === 'recruiter'
                ? 'bg-accent text-neutral-950'
                : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/45 hover:text-ink'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            <span>Recruiter</span>
          </button>
          <button
            type="button"
            onClick={() => choose('developer')}
            aria-pressed={mode === 'developer'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
              mode === 'developer'
                ? 'bg-accent text-neutral-950'
                : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/45 hover:text-ink'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Engineering</span>
          </button>
        </div>

        {mode !== 'default' && (
          <button
            type="button"
            onClick={() => choose('default')}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition hover:text-accent"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {activeConfig && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3">
          <p className="text-xs text-ink-muted">{activeConfig.summary}</p>
          <div className="flex flex-wrap gap-2">
            {activeConfig.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  link.primary
                    ? 'bg-accent text-neutral-950 hover:opacity-90'
                    : 'border border-border-subtle bg-bg text-ink hover:border-accent/50'
                }`}
              >
                <span>{link.label}</span>
                {!link.external && <ArrowRight className="h-3 w-3" />}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
