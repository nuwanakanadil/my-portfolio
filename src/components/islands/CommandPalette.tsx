import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight, Sun, Moon, MessageSquare } from 'lucide-react';

interface PaletteProject {
  title: string;
  subtitle: string;
  href: string;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  href?: string;
  external?: boolean;
  action?: () => void;
}

export function CommandPalette({ projects }: { projects: PaletteProject[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('nn:open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('nn:open-command-palette', onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      { id: 'home', label: 'Home', hint: '/', group: 'Pages', href: '/' },
      { id: 'projects', label: 'Work & Case Studies', hint: '/projects', group: 'Pages', href: '/projects' },
      { id: 'playground', label: 'Interactive Software Playground (6 Demos)', hint: '/playground', group: 'Pages', href: '/playground' },
      { id: 'concepts', label: 'Industry Concepts (Tattoo & Construction)', hint: '/concepts', group: 'Pages', href: '/concepts' },
      { id: 'services', label: 'Development Services & Pricing', hint: '/services', group: 'Pages', href: '/services' },
      { id: 'estimator', label: '7-Step Interactive Project Planner', hint: '/services#estimator', group: 'Pages', href: '/services#estimator' },
      { id: 'about', label: 'About Nuwanaka', hint: '/about', group: 'Pages', href: '/about' },
      { id: 'experience', label: 'Experience & Education', hint: '/experience', group: 'Pages', href: '/experience' },
      { id: 'skills', label: 'Technical Capabilities', hint: '/skills', group: 'Pages', href: '/skills' },
      { id: 'founder', label: 'Kivrenza Technologies (Founder)', hint: '/founder', group: 'Pages', href: '/founder' },
      { id: 'research', label: 'Research Interests', hint: '/research', group: 'Pages', href: '/research' },
      { id: 'lab', label: 'Engineering Lab', hint: '/lab', group: 'Pages', href: '/lab' },
      { id: 'blog', label: 'Technical Writing', hint: '/blog', group: 'Pages', href: '/blog' },
      { id: 'resume', label: 'Recruiter Resume', hint: '/resume', group: 'Pages', href: '/resume' },
      { id: 'contact', label: 'Start a Project / Contact', hint: '/contact?intent=client', group: 'Pages', href: '/contact?intent=client' },
      {
        id: 'fiverr',
        label: 'Hire on Fiverr',
        hint: 'fiverr.com/slnsproduct',
        group: 'External',
        href: 'https://www.fiverr.com/slnsproduct',
        external: true,
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        hint: 'github.com/nuwanakanadil',
        group: 'External',
        href: 'https://github.com/nuwanakanadil',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com',
        group: 'External',
        href: 'https://www.linkedin.com/in/nuwanaka-nadil-9145442a5/',
        external: true,
      },
      {
        id: 'theme-dark',
        label: 'Switch to Dark Theme',
        hint: 'Theme',
        group: 'Actions',
        action: () => {
          document.documentElement.classList.add('dark');
          try {
            localStorage.setItem('nn_theme', 'dark');
          } catch {}
          setOpen(false);
        },
      },
      {
        id: 'theme-light',
        label: 'Switch to Light Theme',
        hint: 'Theme',
        group: 'Actions',
        action: () => {
          document.documentElement.classList.remove('dark');
          try {
            localStorage.setItem('nn_theme', 'light');
          } catch {}
          setOpen(false);
        },
      },
      {
        id: 'assistant',
        label: 'Open Portfolio Knowledge Assistant',
        hint: 'Q&A',
        group: 'Actions',
        action: () => {
          setOpen(false);
          window.dispatchEvent(new CustomEvent('nn:open-assistant'));
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.href}`,
      label: p.title,
      hint: p.subtitle,
      group: 'Projects',
      href: p.href,
    }));

    return [...base, ...projectItems];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
          <Search className="h-4 w-4 text-ink-muted" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, or actions..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-1 text-ink-muted hover:bg-bg hover:text-ink"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-ink-muted">No matching pages or projects.</p>
          ) : (
            filtered.map((item) =>
              item.href ? (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition hover:bg-bg"
                >
                  <div>
                    <span className="font-medium text-ink">{item.label}</span>
                    <span className="ml-2 text-xs text-ink-muted">{item.hint}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-bg"
                >
                  <div className="flex items-center gap-2">
                    {item.id === 'theme-light' && <Sun className="h-3.5 w-3.5 text-accent" />}
                    {item.id === 'theme-dark' && <Moon className="h-3.5 w-3.5 text-accent" />}
                    {item.id === 'assistant' && <MessageSquare className="h-3.5 w-3.5 text-accent" />}
                    <span className="font-medium text-ink">{item.label}</span>
                  </div>
                  <span className="text-xs text-ink-muted">{item.group}</span>
                </button>
              ),
            )
          )}
        </div>
      </div>
    </div>
  );
}
