import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Maximize2, Sparkles, X } from 'lucide-react';

type TattooStyle = 'All' | 'Fine Line' | 'Blackwork' | 'Geometric' | 'Neo-Traditional';

interface Artwork {
  id: string;
  title: string;
  style: Exclude<TattooStyle, 'All'>;
  placement: string;
  sessions: string;
  motif: 'lotus' | 'compass' | 'serpent' | 'prism';
}

const ARTWORKS: Artwork[] = [
  { id: 't1', title: 'Minimalist Botanical Lotus', style: 'Fine Line', placement: 'Forearm', sessions: '1 Session', motif: 'lotus' },
  { id: 't2', title: 'Obsidian Compass Rose', style: 'Geometric', placement: 'Upper Arm', sessions: '1 Session', motif: 'compass' },
  { id: 't3', title: 'Monolith Eclipse Band', style: 'Blackwork', placement: 'Sleeve', sessions: '2 Sessions', motif: 'serpent' },
  { id: 't4', title: 'Amber Prism Emblem', style: 'Neo-Traditional', placement: 'Shoulder', sessions: '2 Sessions', motif: 'prism' },
];

function ArtworkSvg({ motif }: { motif: Artwork['motif'] }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full bg-[#09090b]" role="img" aria-label={`Original ${motif} vector artwork`}>
      <defs>
        <radialGradient id={`g-${motif}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#g-${motif})`} />
      {motif === 'lotus' && (
        <g stroke="#f5f5f5" strokeWidth="1.4" fill="none" transform="translate(160,105)">
          <path d="M0 -60 C22 -28, 22 10, 0 42 C-22 10, -22 -28, 0 -60 Z" />
          <path d="M0 -44 C42 -26, 48 16, 0 42 C-48 16, -42 -26, 0 -44 Z" opacity="0.7" />
          <path d="M0 -24 C66 -12, 62 24, 0 42 C-62 24, -66 -12, 0 -24 Z" opacity="0.45" />
          <circle cx="0" cy="-68" r="3" fill="#ff6b00" stroke="none" />
          <line x1="0" y1="48" x2="0" y2="70" stroke="#ff6b00" strokeDasharray="3 3" />
        </g>
      )}
      {motif === 'compass' && (
        <g stroke="#f5f5f5" strokeWidth="1.3" fill="none" transform="translate(160,100)">
          <circle r="58" opacity="0.35" />
          <circle r="44" strokeDasharray="2 4" opacity="0.6" />
          <polygon points="0,-64 11,-11 64,0 11,11 0,64 -11,11 -64,0 -11,-11" />
          <polygon points="0,-34 6,-6 34,0 6,6 0,34 -6,6 -34,0 -6,-6" fill="#ff6b00" fillOpacity="0.25" stroke="#ff6b00" />
          <circle r="4" fill="#ff6b00" stroke="none" />
        </g>
      )}
      {motif === 'serpent' && (
        <g stroke="#f5f5f5" strokeWidth="1.8" fill="none" transform="translate(160,100)">
          <rect x="-78" y="-44" width="156" height="88" rx="44" opacity="0.3" />
          <path d="M-64 26 C-30 -45, 30 45, 64 -26" stroke="#f5f5f5" strokeWidth="2.4" />
          <path d="M-64 -26 C-30 45, 30 -45, 64 26" stroke="#ff6b00" strokeWidth="1.4" opacity="0.85" />
          <circle cx="0" cy="0" r="18" fill="#09090b" stroke="#f5f5f5" />
          <circle cx="0" cy="0" r="6" fill="#ff6b00" stroke="none" />
        </g>
      )}
      {motif === 'prism' && (
        <g stroke="#f5f5f5" strokeWidth="1.5" fill="none" transform="translate(160,102)">
          <polygon points="0,-62 58,42 -58,42" />
          <polygon points="0,-36 36,28 -36,28" stroke="#ff6b00" />
          <line x1="0" y1="-62" x2="0" y2="42" opacity="0.45" />
          <circle cx="0" cy="4" r="10" fill="#ff6b00" fillOpacity="0.25" stroke="#ff6b00" />
        </g>
      )}
    </svg>
  );
}

export function TattooStudioConcept() {
  const [style, setStyle] = useState<TattooStyle>('All');
  const [zoomed, setZoomed] = useState<Artwork | null>(null);
  const [selectedSlot, setSelectedSlot] = useState('Sat · 2:00 PM');
  const [booked, setBooked] = useState(false);

  const visible = style === 'All' ? ARTWORKS : ARTWORKS.filter((a) => a.style === style);

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Business website')}&subject=${encodeURIComponent('Inquiry: Custom Tattoo / Creative Studio Website')}&summary=${encodeURIComponent('Interested in a dark editorial studio website with style-filtered portfolio gallery, artist profile, and appointment booking similar to the Obsidian Ink concept.')}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-border-subtle bg-[#0a0a0d] text-[#f5f5f5]">
      {/* Concept Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 px-6 py-4">
        <div>
          <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-400">
            Concept Project · Fictional Studio (Not Paid Client Work)
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight">Obsidian Ink Atelier</h2>
          <p className="text-xs text-neutral-400">Custom Fine Line &amp; Geometric Tattoo Studio Website Concept</p>
        </div>
        <a
          href={inquiryHref}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff6b00] px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:opacity-90"
        >
          <span>Want a Website Like This?</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Style-Filtered Portfolio Gallery */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Fine Line', 'Blackwork', 'Geometric', 'Neo-Traditional'] as TattooStyle[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition ${
                  style === s
                    ? 'bg-[#ff6b00] text-neutral-950 font-semibold'
                    : 'border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {visible.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setZoomed(art)}
                className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 text-left transition hover:border-orange-500/60"
              >
                <div className="aspect-[16/10] w-full">
                  <ArtworkSvg motif={art.motif} />
                </div>
                <span className="absolute right-2.5 top-2.5 rounded-lg bg-black/75 p-1.5 text-neutral-300 group-hover:text-orange-400">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <div className="p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-orange-400">{art.style}</p>
                  <p className="mt-0.5 font-display text-sm font-bold">{art.title}</p>
                  <p className="text-[11px] text-neutral-400">{art.placement} · {art.sessions}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Artist Profile + Simulated Booking */}
        <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-neutral-800 bg-neutral-950/90 p-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Resident Artist (Fictional)</span>
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold">Ravin Fernando</h3>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Specializing in precision fine-line botanicals and architectural geometry. Sterile single-use equipment and custom consultation before every session.
            </p>

            <div className="mt-5 border-t border-neutral-800 pt-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                <Calendar className="h-3.5 w-3.5 text-orange-400" />
                <span>Consultation Slot (Demo)</span>
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {['Fri · 4:00 PM', 'Sat · 2:00 PM', 'Sun · 11:00 AM', 'Tue · 3:30 PM'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSelectedSlot(slot);
                      setBooked(false);
                    }}
                    className={`rounded-lg px-2.5 py-2 font-mono text-[11px] transition ${
                      selectedSlot === slot
                        ? 'bg-[#ff6b00] font-semibold text-neutral-950'
                        : 'border border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-orange-500/40'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              {booked ? (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Simulated request reserved for {selectedSlot}. Concept demo only.</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="mt-3 w-full rounded-xl bg-white px-4 py-2 text-xs font-bold text-neutral-950 transition hover:bg-neutral-200"
                >
                  Simulate Consultation Request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Artwork Modal */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-3">
              <span className="font-display text-sm font-bold">{zoomed.title} · {zoomed.style}</span>
              <button type="button" onClick={() => setZoomed(null)} className="rounded p-1 text-neutral-400 hover:text-white" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full">
              <ArtworkSvg motif={zoomed.motif} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
