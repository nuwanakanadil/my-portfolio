import { useState } from 'react';
import { ArrowRight, Building2, HardHat } from 'lucide-react';

type BuildCategory = 'All' | 'Commercial' | 'Residential' | 'Industrial';

const CONCEPT_PROJECTS = [
  { id: 'c1', name: 'Harborview Logistics Park', category: 'Industrial' as const, area: '42,000 sq ft', stage: 'Completed Concept' },
  { id: 'c2', name: 'Crestline Office Tower', category: 'Commercial' as const, area: '18,500 sq ft', stage: 'Structural Phase' },
  { id: 'c3', name: 'Kandy Hillside Villas', category: 'Residential' as const, area: '12,200 sq ft', stage: 'Handover Concept' },
];

const PHASES = [
  { step: '01', title: 'Site Survey & Blueprint', detail: 'Geotechnical study, CAD schematics & cost estimation.' },
  { step: '02', title: 'Foundation & Structure', detail: 'Reinforced concrete, steel framing & safety audits.' },
  { step: '03', title: 'MEP & Facade Systems', detail: 'Electrical, HVAC, glazing & weatherproofing.' },
  { step: '04', title: 'Commissioning & Handover', detail: 'Quality sign-off, as-built drawings & maintenance schedule.' },
];

export function ConstructionConcept() {
  const [revealPct, setRevealPct] = useState(55);
  const [cat, setCat] = useState<BuildCategory>('All');
  const visible = cat === 'All' ? CONCEPT_PROJECTS : CONCEPT_PROJECTS.filter((p) => p.category === cat);

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Business website')}&subject=${encodeURIComponent('Inquiry: Construction / Architecture Company Website')}&summary=${encodeURIComponent('Interested in a professional construction or architecture company website with blueprint-to-building interactive visuals, project filtering & inquiry workflow.')}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-bg-subtle/60 px-6 py-4">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Concept Project · Fictional Company (Not Paid Client Work)
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-ink">Apex Ridge Construction</h2>
          <p className="text-xs text-ink-muted">Commercial &amp; Structural Engineering Website Concept</p>
        </div>
        <a
          href={inquiryHref}
          className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:opacity-90"
        >
          <span>Want a Website Like This?</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="space-y-6 p-6">
        {/* Interactive Blueprint-to-Building Visual Transition */}
        <div className="rounded-2xl border border-border-subtle bg-bg p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-ink">
              <Building2 className="h-4 w-4 text-accent" />
              <span>Blueprint-to-Building Interactive Transition</span>
            </span>
            <span className="font-mono text-accent">{revealPct}% Completed Elevation</span>
          </div>

          <div className="relative mt-3 h-52 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0a192f] sm:h-64">
            {/* Layer 1: Blueprint Wireframe */}
            <svg viewBox="0 0 800 280" className="h-full w-full" aria-label="Architectural CAD blueprint wireframe">
              <defs>
                <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1e3a5f" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="280" fill="url(#bp-grid)" />
              <g stroke="#38bdf8" strokeWidth="1.5" fill="none">
                <rect x="120" y="60" width="220" height="175" strokeDasharray="5 3" />
                <rect x="340" y="34" width="280" height="201" />
                <line x1="120" y1="115" x2="620" y2="115" opacity="0.6" />
                <line x1="120" y1="175" x2="620" y2="175" opacity="0.6" />
                <line x1="410" y1="34" x2="410" y2="235" opacity="0.5" />
                <line x1="480" y1="34" x2="480" y2="235" opacity="0.5" />
                <line x1="550" y1="34" x2="550" y2="235" opacity="0.5" />
                <line x1="70" y1="235" x2="730" y2="235" stroke="#94a3b8" />
                <text x="130" y="50" fill="#7dd3fc" fontSize="12" fontFamily="monospace">ELEVATION A-01 · CAD BLUEPRINT</text>
              </g>
            </svg>

            {/* Layer 2: Completed Architectural Elevation (Clipped by slider) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - revealPct}% 0 0)` }}
            >
              <svg viewBox="0 0 800 280" className="h-full w-full" aria-label="Completed architectural building elevation">
                <defs>
                  <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#141418" />
                    <stop offset="100%" stopColor="#1f1a17" />
                  </linearGradient>
                </defs>
                <rect width="800" height="280" fill="url(#sky-grad)" />
                <rect x="120" y="60" width="220" height="175" fill="#1e2028" stroke="#3f3f46" strokeWidth="2" />
                <rect x="340" y="34" width="280" height="201" fill="#27272a" stroke="#52525b" strokeWidth="2" />
                {/* Illuminated architectural windows */}
                {[74, 126, 178].map((y) => (
                  <g key={y}>
                    <rect x="142" y={y} width="76" height="32" rx="2" fill="#ff9a44" fillOpacity="0.22" stroke="#ff6b00" strokeOpacity="0.5" />
                    <rect x="236" y={y} width="82" height="32" rx="2" fill="#ff9a44" fillOpacity="0.16" stroke="#ff6b00" strokeOpacity="0.4" />
                    <rect x="364" y={y - 16} width="104" height="34" rx="2" fill="#f5f5f5" fillOpacity="0.12" stroke="#a1a1aa" strokeOpacity="0.4" />
                    <rect x="488" y={y - 16} width="108" height="34" rx="2" fill="#ff6b00" fillOpacity="0.25" stroke="#ff6b00" strokeOpacity="0.6" />
                  </g>
                ))}
                <line x1="70" y1="235" x2="730" y2="235" stroke="#ff6b00" strokeWidth="2.5" />
                <text x="130" y="50" fill="#ff9a44" fontSize="12" fontFamily="monospace">COMPLETED STRUCTURE · APEX RIDGE</text>
              </svg>
            </div>

            {/* Divider line */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-accent shadow-lg"
              style={{ left: `${revealPct}%` }}
            />
          </div>

          <label className="mt-3 flex items-center gap-3 text-xs text-ink-muted">
            <span className="font-mono text-[10px]">Blueprint</span>
            <input
              type="range"
              min="0"
              max="100"
              value={revealPct}
              onChange={(e) => setRevealPct(Number(e.target.value))}
              aria-label="Slide between CAD blueprint and completed building"
              className="w-full accent-orange-500"
            />
            <span className="font-mono text-[10px]">Built</span>
          </label>
        </div>

        {/* Category Filter + Project Cards */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 font-display text-base font-bold text-ink">
              <HardHat className="h-4 w-4 text-accent" />
              <span>Concept Project Portfolio</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Commercial', 'Residential', 'Industrial'] as BuildCategory[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] ${
                    cat === c ? 'bg-accent text-neutral-950 font-semibold' : 'border border-border-subtle bg-bg text-ink-muted'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {visible.map((p) => (
              <div key={p.id} className="rounded-xl border border-border-subtle bg-bg p-4">
                <span className="font-mono text-[10px] uppercase text-accent">{p.category}</span>
                <h3 className="mt-1 font-display text-sm font-bold text-ink">{p.name}</h3>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">{p.area} · {p.stage}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Construction Timeline */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((ph) => (
            <div key={ph.step} className="rounded-xl border border-border-subtle bg-bg p-3.5">
              <span className="font-mono text-xs font-bold text-accent">{ph.step}</span>
              <p className="mt-1 font-display text-xs font-bold text-ink">{ph.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">{ph.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
