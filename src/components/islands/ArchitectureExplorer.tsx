import { useState } from 'react';
import { Layers, ShieldCheck } from 'lucide-react';

interface ArchSystem {
  id: string;
  name: string;
  subtitle: string;
  layers: Array<{ tier: string; nodes: string[]; detail: string }>;
  security: string;
}

const SYSTEMS: ArchSystem[] = [
  {
    id: 'kivrenza-flow',
    name: 'Kivrenza Flow (Edge Multi-Tenant SaaS)',
    subtitle: 'Decoupled public demo + authenticated Cloudflare Workers & D1 multi-tenant engine',
    layers: [
      { tier: 'Client Layer', nodes: ['React + TypeScript SPA', 'Semantic Light/Dark Tokens', 'Workflow & Form Studio'], detail: 'Static assets served at edge with zero unnecessary runtime overhead.' },
      { tier: 'Edge API & Auth', nodes: ['Hono on Cloudflare Workers', 'Firebase JWT Verification', 'Cloudflare Access Admin'], detail: 'Strict tenant isolation enforced server-side on every request.' },
      { tier: 'Persistence', nodes: ['Cloudflare D1 (SQLite)', 'Tenant-Scoped Tables', 'Immutable Audit Timeline'], detail: 'Zero-cost serverless relational storage with transactional approvals.' },
    ],
    security: 'Verified-email invitations, server-side JWT checks, tenant-scoped SQL queries, separate admin boundary.',
  },
  {
    id: 'mediconnect',
    name: 'MediConnect (Polyglot Microservices)',
    subtitle: 'Spring Boot + FastAPI telemedicine services orchestrated with Docker & Kubernetes',
    layers: [
      { tier: 'Presentation', nodes: ['Angular + TypeScript SPA', 'Patient Dashboard', 'Doctor & Admin Portals'], detail: 'Role-gated views tailored to clinical workflows.' },
      { tier: 'Service Mesh', nodes: ['Spring Boot (Java) Core APIs', 'FastAPI (Python) AI Symptom Service', 'JWT Auth Gateway'], detail: 'Independent services communicating over explicit REST contracts.' },
      { tier: 'Data & Infra', nodes: ['MongoDB Collections', 'Docker Containers', 'Kubernetes Manifests'], detail: 'Reproducible multi-service local and cluster deployments.' },
    ],
    security: 'Role-based access control (RBAC) across Patient, Doctor, and Admin roles with JWT verification.',
  },
  {
    id: 'rewear',
    name: 'ReWear (Full-Stack Marketplace)',
    subtitle: 'Peer-to-peer apparel swapping with media pipeline and real-time messaging',
    layers: [
      { tier: 'Frontend', nodes: ['React + TypeScript', 'Protected Client Routes', 'Responsive Catalog UI'], detail: 'Fast browsing, filtering, and swap request submission.' },
      { tier: 'Application API', nodes: ['Node.js + Express REST', 'Email Verification & JWT', 'Real-Time Messaging'], detail: 'Handles listing lifecycle, swap states, reviews, and moderation.' },
      { tier: 'Storage & Media', nodes: ['MongoDB + Mongoose ODM', 'Cloudinary Media CDN'], detail: 'Offloaded image optimization keeps API responses lightweight.' },
    ],
    security: 'Email verification on signup, JWT-authenticated endpoints, and role-scoped moderation.',
  },
];

export function ArchitectureExplorer() {
  const [selectedId, setSelectedId] = useState(SYSTEMS[0].id);
  const sys = SYSTEMS.find((s) => s.id === selectedId) || SYSTEMS[0];

  return (
    <div className="rounded-3xl border border-border-subtle bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-accent" />
          <div>
            <h2 className="font-display text-lg font-bold text-ink sm:text-xl">Interactive System Architecture Diagrams</h2>
            <p className="text-xs text-ink-muted">Inspect real layered architectures from my shipped and academic systems.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SYSTEMS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                selectedId === s.id
                  ? 'bg-accent text-neutral-950 font-semibold'
                  : 'border border-border-subtle bg-bg text-ink-muted hover:text-ink'
              }`}
            >
              {s.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-display text-base font-bold text-ink">{sys.name}</p>
        <p className="mt-0.5 text-xs text-ink-muted">{sys.subtitle}</p>

        <div className="mt-5 space-y-3">
          {sys.layers.map((layer, idx) => (
            <div key={layer.tier} className="relative rounded-2xl border border-border-subtle bg-bg p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                  0{idx + 1} · {layer.tier}
                </span>
                <span className="text-[11px] text-ink-muted">{layer.detail}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {layer.nodes.map((node) => (
                  <span
                    key={node}
                    className="rounded-xl border border-border-subtle bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink"
                  >
                    {node}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Security Boundary:</strong> {sys.security}
          </span>
        </div>
      </div>
    </div>
  );
}
