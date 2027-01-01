import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { ProjectCaseStudy, ProjectCategory } from '../../data/projects';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'Mobile App',
  'SaaS & Cloud',
  'Web App',
  'AI & Tooling',
];

export function ProjectExplorer({ items }: { items: ProjectCaseStudy[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [techFilter, setTechFilter] = useState('All');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 3 ? [...prev, slug] : prev,
    );
  };

  const comparedProjects = useMemo(
    () => items.filter((p) => compareSlugs.includes(p.slug)),
    [items, compareSlugs],
  );

  const topTechnologies = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const tech of item.techStack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return ['All', ...[...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k]) => k)];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (techFilter !== 'All' && !p.techStack.includes(techFilter)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, query, category, techFilter]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl border border-border-subtle bg-surface p-4 md:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by name, problem, or technology..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-border-subtle bg-bg py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        <select
          value={techFilter}
          onChange={(e) => setTechFilter(e.target.value)}
          aria-label="Filter by technology"
          className="rounded-xl border border-border-subtle bg-bg px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
        >
          {topTechnologies.map((tech) => (
            <option key={tech} value={tech}>
              {tech === 'All' ? 'All Technologies' : tech}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-2 md:col-span-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-accent text-neutral-950'
                  : 'border border-border-subtle bg-bg text-ink-muted hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {comparedProjects.length >= 2 && (
        <div className="overflow-x-auto rounded-2xl border border-accent/45 bg-surface p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="font-display text-base font-bold text-ink">
              Side-by-Side Project Comparison ({comparedProjects.length})
            </p>
            <button
              type="button"
              onClick={() => setCompareSlugs([])}
              className="font-mono text-xs text-accent hover:underline"
            >
              Clear Comparison
            </button>
          </div>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-ink-muted">
                <th className="py-2 pr-4 font-mono">Attribute</th>
                {comparedProjects.map((p) => (
                  <th key={p.slug} className="py-2 pr-4 font-display text-sm font-bold text-ink">
                    {p.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              <tr>
                <td className="py-2 pr-4 font-mono text-ink-muted">Type</td>
                {comparedProjects.map((p) => (
                  <td key={p.slug} className="py-2 pr-4 text-ink">{p.projectType}</td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-mono text-ink-muted">Category</td>
                {comparedProjects.map((p) => (
                  <td key={p.slug} className="py-2 pr-4 text-accent">{p.category} · {p.year}</td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-mono text-ink-muted">Tech Stack</td>
                {comparedProjects.map((p) => (
                  <td key={p.slug} className="py-2 pr-4 font-mono text-[11px] text-ink-muted">{p.techStack.join(', ')}</td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-mono text-ink-muted">Architecture</td>
                {comparedProjects.map((p) => (
                  <td key={p.slug} className="py-2 pr-4 text-ink-muted">{p.architecture}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center">
          <p className="font-display text-lg font-semibold text-ink">No projects match your filters</p>
          <p className="mt-1 text-sm text-ink-muted">Try clearing your search query or selecting All categories.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setTechFilter('All');
            }}
            className="mt-4 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-neutral-950"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition hover:border-accent/50"
            >
              <a href={`/projects/${project.slug}`} className="aspect-video overflow-hidden bg-bg-subtle">
                <img
                  src={project.coverImage}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-accent">
                    {project.category} · {project.year}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCompare(project.slug)}
                      aria-pressed={compareSlugs.includes(project.slug)}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] transition ${
                        compareSlugs.includes(project.slug)
                          ? 'bg-accent text-neutral-950 font-semibold'
                          : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/45 hover:text-ink'
                      }`}
                    >
                      {compareSlugs.includes(project.slug) ? 'Comparing ✓' : '+ Compare'}
                    </button>
                    <span className="rounded-full border border-border-subtle bg-bg px-2.5 py-0.5 text-ink-muted">
                      {project.status}
                    </span>
                  </div>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                  <a href={`/projects/${project.slug}`} className="hover:text-accent">
                    {project.title}
                  </a>
                </h2>
                <p className="mt-1 text-xs font-medium text-ink-muted">{project.projectType}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((t) => (
                    <span key={t} className="rounded-md bg-bg px-2 py-0.5 font-mono text-xs text-ink-muted">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs font-semibold sm:text-sm">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={`/projects/${project.slug}`} className="text-accent hover:underline">
                      Case Study →
                    </a>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-ink">
                        Live Demo ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-ink">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                  <a
                    href={`/contact?intent=client&project=${encodeURIComponent(project.title)}&service=${encodeURIComponent(project.recommendedService || 'Web application')}`}
                    className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent hover:text-neutral-950"
                  >
                    Build Something Similar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
