import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Monitor, Sparkles } from 'lucide-react';

interface ShowcaseSlide {
  id: string;
  title: string;
  tag: string;
  image: string;
  href: string;
  accent: string;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'kivrenza-flow',
    title: 'Kivrenza Flow',
    tag: 'Workflow SaaS',
    image: '/projects/kivrenza-flow-dashboard.png',
    href: '/projects/kivrenza-flow',
    accent: '#22D3EE',
  },
  {
    id: 'rewear',
    title: 'ReWear',
    tag: 'Marketplace',
    image: '/projects/demo/1.png',
    href: '/projects/rewear',
    accent: '#FF6B00',
  },
  {
    id: 'mediconnect',
    title: 'MediConnect',
    tag: 'Telemedicine',
    image: '/projects/mediconnect/1.png',
    href: '/projects/mediconnect',
    accent: '#34D399',
  },
  {
    id: 'mealmatrix',
    title: 'MealMatrix',
    tag: 'Operations',
    image: '/projects/2ys2/0.png',
    href: '/projects/mealmatrix',
    accent: '#F59E0B',
  },
  {
    id: 'kivrenza-erp',
    title: 'Kivrenza ERP',
    tag: 'Enterprise ERP',
    image: '/projects/kivrenza-erp-dashboard.png',
    href: '/founder',
    accent: '#818CF8',
  },
];

export function HeroWorkstation() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 3, ry: -6, gx: 60, gy: 25 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - py) * 9).toFixed(2)),
      ry: Number(((px - 0.5) * 14).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 3, ry: -6, gx: 60, gy: 25 });
  };

  const active = SLIDES[activeIdx];

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="workstation-stage relative w-full select-none"
    >
      {/* Restrained ambient glow (4–6% calm warmth, zero neon fatigue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-15 blur-3xl transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${active.accent}2e, transparent 68%)`,
        }}
      />

      {/* Realistic 3D-Perspective Laptop Workstation */}
      <div
        className="workstation-chassis relative mx-auto max-w-xl"
        style={
          reducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
        }
      >
        {/* Display Lid */}
        <div className="relative overflow-hidden rounded-t-2xl border border-neutral-700/80 bg-[#0c0c0f] p-2 shadow-2xl sm:p-2.5">
          {/* Top bezel camera & status bar */}
          <div className="mb-1.5 flex items-center justify-between px-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-neutral-700" />
              <span className="h-2 w-2 rounded-full bg-neutral-700" />
              <span className="h-2 w-2 rounded-full bg-neutral-700" />
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-neutral-900 px-2.5 py-0.5 font-mono text-[10px] text-neutral-400">
              <Monitor className="h-2.5 w-2.5 text-accent" />
              <span>{active.title}</span>
              <span className="text-neutral-600">·</span>
              <span style={{ color: active.accent }}>{active.tag}</span>
            </div>
            <a
              href={active.href}
              className="inline-flex items-center gap-0.5 font-mono text-[10px] text-neutral-400 transition hover:text-accent"
              aria-label={`Open ${active.title} details`}
            >
              <span>Open</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* Real Application Screen */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
            <img
              key={active.id}
              src={active.image}
              alt={`${active.title} — ${active.tag} application interface`}
              width="960"
              height="600"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover transition-opacity duration-300"
            />
            {/* Subtle dynamic glass reflection */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.45), transparent 55%)`,
                }}
              />
            )}
          </div>
        </div>

        {/* Aluminum Laptop Base / Hinge */}
        <div className="relative mx-auto h-3.5 w-[104%] -translate-x-[2%] rounded-b-xl border-x border-b border-neutral-700/70 bg-gradient-to-b from-neutral-700 via-neutral-800 to-neutral-900 shadow-lg">
          <div className="mx-auto h-1 w-16 rounded-b-md bg-neutral-950/70" />
        </div>
      </div>

      {/* Accessible Interactive Project Switcher */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label="Switch showcased project on laptop screen">
        {SLIDES.map((slide, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition ${
                isSelected
                  ? 'btn-primary'
                  : 'border border-border-subtle bg-surface text-ink-muted hover:border-accent/40 hover:text-ink'
              }`}
            >
              {isSelected && <Sparkles className="h-3 w-3" />}
              <span>{slide.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
