import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Copy,
  ExternalLink,
  FileDown,
} from 'lucide-react';
import { fiverrLinks } from '../../data/services';
import { profile } from '../../data/profile';
import { trackEvent } from '../../lib/analytics';

export type EstimatorProjectType =
  | 'Landing page'
  | 'Business website'
  | 'Web application'
  | 'Admin dashboard'
  | 'Mobile application'
  | 'Bug fixing'
  | 'Custom software';

const STEPS = [
  'Industry',
  'App Type',
  'Features',
  'Design',
  'Timeline',
  'Budget',
  'Summary',
] as const;

const INDUSTRIES = [
  'SaaS / Technology',
  'Retail & E-Commerce',
  'Healthcare / Clinic',
  'Hotel / Villa / Hospitality',
  'Restaurant / Cafe',
  'Construction / Real Estate',
  'Tattoo / Creative Studio / Salon',
  'Logistics / Wholesale',
  'Personal / Other',
] as const;

const PROJECT_TYPES: EstimatorProjectType[] = [
  'Landing page',
  'Business website',
  'Web application',
  'Admin dashboard',
  'Mobile application',
  'Bug fixing',
  'Custom software',
];

const OPTIONAL_FEATURES = [
  'Authentication',
  'Database',
  'Administration',
  'Payment integration',
  'Booking system',
  'API integration',
  'File uploads',
  'Analytics',
  'Deployment',
  'Existing design',
] as const;

const PAGE_COUNTS = ['1 page', '2–5 pages', '6+ pages'] as const;

const DESIGN_PREFS = [
  'Clean dark/light studio UI',
  'I already have Figma / designs',
  'Minimal corporate layout',
  'Needs full UI/UX design',
] as const;

const TIMELINES = [
  'Flexible (2–4 weeks)',
  'Standard (1–2 weeks)',
  'Urgent (within 7 days)',
  'Milestone-based (1–3 months)',
] as const;

const BUDGETS = [
  'Under $100 (Starter scope / fix)',
  '$100 – $300',
  '$300 – $1,000',
  '$1,000+ (Custom software)',
  'Not sure yet — please advise',
] as const;

export interface EstimateResult {
  priceDisplay: string;
  isCustomQuote: boolean;
  recommendedService: string;
  suggestedStack: string[];
  phases: string[];
  scopeExplanation: string;
  fiverrUrl?: string;
  fiverrLabel?: string;
}

export function calculateProjectEstimate(
  projectType: EstimatorProjectType,
  pageCount: string,
  selectedFeatures: string[],
): EstimateResult {
  const hasComplexBackend = selectedFeatures.some((f) =>
    ['Payment integration', 'Booking system', 'File uploads'].includes(f),
  );
  const hasAnyBackend = selectedFeatures.some((f) =>
    [
      'Authentication',
      'Database',
      'Administration',
      'API integration',
      'Payment integration',
      'Booking system',
      'File uploads',
    ].includes(f),
  );

  if (projectType === 'Bug fixing') {
    const isStarter = !hasComplexBackend && selectedFeatures.length <= 2;
    return {
      priceDisplay: isStarter ? 'Starting at $15' : 'Custom quote required',
      isCustomQuote: !isStarter,
      recommendedService: isStarter ? 'Website Bug Fixing' : 'Website Maintenance & Improvements',
      suggestedStack: ['HTML / CSS', 'JavaScript / TypeScript', 'React / Vue / Astro'],
      phases: ['1. Reproduce & diagnose root cause', '2. Implement clean fix', '3. Desktop & mobile QA handoff'],
      scopeExplanation: isStarter
        ? 'Verified Fiverr starting price for a focused HTML/CSS/JS or mobile layout fix.'
        : 'Multiple complex requirements exceed a single starter bug-fix scope.',
      fiverrUrl: fiverrLinks.gigs.bugFixing,
      fiverrLabel: 'Order Bug Fixing on Fiverr',
    };
  }

  if (projectType === 'Landing page') {
    const isStarter = pageCount === '1 page' && !hasAnyBackend;
    return {
      priceDisplay: isStarter ? 'Starting at $80' : 'Custom quote required',
      isCustomQuote: !isStarter,
      recommendedService: isStarter
        ? 'Responsive Landing Page Development'
        : 'Responsive Landing Page / Full-Stack Web App',
      suggestedStack: ['Astro / Next.js', 'Tailwind CSS', 'TypeScript', 'Semantic SEO'],
      phases: ['1. Content & wireframe alignment', '2. Responsive UI & SEO build', '3. Cross-device QA & handoff'],
      scopeExplanation: isStarter
        ? 'Verified Fiverr starting price for a single responsive marketing landing page.'
        : 'Multi-page layouts or backend integrations require a custom quotation.',
      fiverrUrl: fiverrLinks.gigs.landingPage,
      fiverrLabel: 'Order Landing Page on Fiverr',
    };
  }

  if (projectType === 'Admin dashboard') {
    const isStarter = !hasComplexBackend && pageCount !== '6+ pages';
    return {
      priceDisplay: isStarter ? 'Starting at $50' : 'Custom quote required',
      isCustomQuote: !isStarter,
      recommendedService: isStarter ? 'Admin Dashboards' : 'Admin Dashboards & Business Systems',
      suggestedStack: ['React / Vue 3', 'TypeScript', 'Tailwind CSS', 'REST API / PostgreSQL'],
      phases: ['1. KPI & data table architecture', '2. Dashboard UI & filters', '3. API wiring & role testing'],
      scopeExplanation: isStarter
        ? 'Verified Fiverr starting price for a starter responsive admin dashboard with charts & tables.'
        : 'Multi-module dashboards with payments, bookings, or 6+ views are quoted by scope.',
      fiverrUrl: fiverrLinks.gigs.adminDashboard,
      fiverrLabel: 'Order Admin Dashboard on Fiverr',
    };
  }

  if (projectType === 'Web application') {
    const isStarter = !hasComplexBackend && pageCount !== '6+ pages' && selectedFeatures.length <= 3;
    return {
      priceDisplay: isStarter ? 'Starting at $55' : 'Custom quote required',
      isCustomQuote: !isStarter,
      recommendedService: isStarter
        ? 'Full-Stack Web Application Development'
        : 'Full-Stack Web Application / SaaS MVP',
      suggestedStack: ['React / Next.js / Laravel', 'TypeScript', 'PostgreSQL / MySQL', 'JWT Auth'],
      phases: ['1. Architecture & DB schema', '2. API & frontend build', '3. Auth/security QA & handover'],
      scopeExplanation: isStarter
        ? 'Verified Fiverr starting price for a small scoped starter module; full apps are quoted after discovery.'
        : 'Multi-feature web applications are quoted transparently by milestone.',
      fiverrUrl: fiverrLinks.gigs.fullStackApp,
      fiverrLabel: 'View Full-Stack Gig on Fiverr',
    };
  }

  if (projectType === 'Mobile application') {
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Android Mobile Application Development',
      suggestedStack: ['Kotlin', 'Android Jetpack', 'Local Storage / REST API'],
      phases: ['1. Mobile UX flows', '2. Native Kotlin implementation', '3. Device testing & signed build'],
      scopeExplanation: 'Native Kotlin Android apps are scoped based on screens, offline storage, and APIs.',
    };
  }

  if (projectType === 'Business website') {
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Responsive Business Website',
      suggestedStack: ['Astro / Next.js', 'Tailwind CSS', 'TypeScript', 'SEO Structured Data'],
      phases: ['1. Information architecture', '2. Multi-page responsive build', '3. SEO & performance QA'],
      scopeExplanation: 'Multi-page business websites are quoted based on page count and integrations.',
      fiverrUrl: fiverrLinks.gigs.landingPage,
      fiverrLabel: 'View Landing Page Gig on Fiverr',
    };
  }

  return {
    priceDisplay: 'Custom quote required',
    isCustomQuote: true,
    recommendedService: 'Business Management Systems / Custom Software',
    suggestedStack: ['Laravel / Spring Boot / Node.js', 'React / Vue 3', 'PostgreSQL', 'RBAC Security'],
    phases: ['1. Workflow & data discovery', '2. Milestone backend & UI delivery', '3. UAT & handover'],
    scopeExplanation: 'Custom internal software and multi-role platforms are quoted clearly after reviewing your workflow.',
  };
}

export function ProjectEstimator() {
  const [step, setStep] = useState(0);
  const [industry, setIndustry] = useState<string>(INDUSTRIES[0]);
  const [projectType, setProjectType] = useState<EstimatorProjectType>('Landing page');
  const [pageCount, setPageCount] = useState<string>('1 page');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [designPref, setDesignPref] = useState<string>(DESIGN_PREFS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [budget, setBudget] = useState<string>(BUDGETS[4]);
  const [copied, setCopied] = useState(false);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat],
    );
    trackEvent('estimator_used', { projectType, feature: feat });
  };

  const estimate = useMemo(
    () => calculateProjectEstimate(projectType, pageCount, selectedFeatures),
    [projectType, pageCount, selectedFeatures],
  );

  const summaryText = useMemo(() => {
    const reqs = selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'Core essentials only';
    return [
      'PRELIMINARY NON-BINDING PROJECT BRIEF',
      `Industry: ${industry}`,
      `Application Type: ${projectType} (${pageCount})`,
      `Required Features: ${reqs}`,
      `Design Preference: ${designPref}`,
      `Preferred Timeline: ${timeline}`,
      `Budget Range: ${budget}`,
      `Recommended Service: ${estimate.recommendedService}`,
      `Suggested Tech Stack: ${estimate.suggestedStack.join(', ')}`,
      `Indicative Pricing: ${estimate.priceDisplay}`,
    ].join('\n');
  }, [industry, projectType, pageCount, selectedFeatures, designPref, timeline, budget, estimate]);

  const contactHref = useMemo(() => {
    const params = new URLSearchParams({
      intent: 'client',
      service: projectType,
      timeline,
      subject: `Project Brief: ${projectType} (${industry})`,
      summary: summaryText,
    });
    return `/contact?${params.toString()}`;
  }, [projectType, industry, timeline, summaryText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      trackEvent('estimator_used', { projectType, action: 'copy_summary' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPdfBrief = () => {
    trackEvent('estimator_used', { projectType, action: 'download_pdf_brief' });
    const w = window.open('', '_blank', 'width=840,height=960');
    if (!w) return;
    const esc = (s: string) =>
      s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const reqs = selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'Core essentials only';
    w.document.write(`<!doctype html><html><head><title>Preliminary Project Brief — Nuwanaka Nadil</title>
    <style>
      body { font-family: 'Segoe UI', Inter, Arial, sans-serif; color: #0a0a0c; margin: 0; padding: 36px; line-height: 1.5; }
      .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #ff6b00; padding-bottom: 16px; }
      .brand h1 { margin: 0; font-size: 22px; }
      .brand p { margin: 2px 0 0; font-size: 12px; color: #52525b; }
      .badge { background: #fff6ed; border: 1px solid #ff6b00; color: #c2410c; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; }
      .notice { margin: 18px 0; padding: 12px 14px; background: #f4f4f5; border-left: 4px solid #ff6b00; font-size: 12px; }
      table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 13px; }
      td { padding: 9px 10px; border-bottom: 1px solid #e4e4e7; vertical-align: top; }
      td.k { width: 32%; font-weight: 700; color: #3f3f46; }
      h2 { font-size: 15px; margin: 22px 0 8px; color: #0a0a0c; }
      ul { margin: 0; padding-left: 20px; font-size: 13px; }
      .footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid #e4e4e7; font-size: 11px; color: #52525b; display: flex; justify-content: space-between; }
    </style></head><body>
    <div class="header">
      <div class="brand">
        <h1>Nuwanaka Nadil · Kivrenza Technologies</h1>
        <p>Full-Stack Software Developer · Remote from Sri Lanka</p>
      </div>
      <div class="badge">PRELIMINARY NON-BINDING BRIEF</div>
    </div>
    <div class="notice">
      <strong>Notice:</strong> This document is an automatically generated preliminary project brief based on your selections. It is not a binding quotation or contract. Final scope, milestones, and pricing are confirmed after a direct requirements discussion.
    </div>
    <h2>Project Specification Summary</h2>
    <table>
      <tr><td class="k">Business Industry</td><td>${esc(industry)}</td></tr>
      <tr><td class="k">Application Type</td><td>${esc(projectType)} (${esc(pageCount)})</td></tr>
      <tr><td class="k">Required Features</td><td>${esc(reqs)}</td></tr>
      <tr><td class="k">Design Preference</td><td>${esc(designPref)}</td></tr>
      <tr><td class="k">Preferred Timeline</td><td>${esc(timeline)}</td></tr>
      <tr><td class="k">Budget Range</td><td>${esc(budget)}</td></tr>
      <tr><td class="k">Recommended Service</td><td>${esc(estimate.recommendedService)}</td></tr>
      <tr><td class="k">Indicative Pricing</td><td><strong>${esc(estimate.priceDisplay)}</strong> — ${esc(estimate.scopeExplanation)}</td></tr>
    </table>
    <h2>Suggested Technical Approach</h2>
    <p style="font-size:13px;margin:4px 0 10px;"><strong>Stack:</strong> ${esc(estimate.suggestedStack.join(' · '))}</p>
    <ul>${estimate.phases.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    <div class="footer">
      <span>Contact: ${esc(profile.email)} · ${esc(profile.phone)}</span>
      <span>${esc(profile.siteUrl)} · fiverr.com/slnsproduct</span>
    </div>
    <script>window.print();</script>
    </body></html>`);
    w.document.close();
  };

  return (
    <div className="rounded-3xl border border-border-subtle bg-surface p-5 sm:p-7 lg:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-5">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
              7-Step Interactive Project Planner
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Plan your scope step-by-step, preview verified starting prices or custom quotation requirements, and export a branded preliminary PDF brief.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
          Step {step + 1} of {STEPS.length}
        </span>
      </div>

      {/* Visual Progress Bar + Clickable Step Pills */}
      <div className="mt-5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${Math.round(((step + 1) / STEPS.length) * 100)}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                idx === step
                  ? 'bg-accent text-neutral-950 font-semibold'
                  : idx < step
                    ? 'border border-accent/35 bg-accent/10 text-accent'
                    : 'border border-border-subtle bg-bg text-ink-muted hover:text-ink'
              }`}
            >
              {idx + 1}. {label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Step Content */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="min-h-[250px] rounded-2xl border border-border-subtle bg-bg p-5">
          {step === 0 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 1 · Business Industry</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">What industry is your project in?</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => setIndustry(ind)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      industry === ind
                        ? 'bg-accent text-neutral-950'
                        : 'border border-border-subtle bg-surface text-ink-muted hover:border-accent/45 hover:text-ink'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 2 · Application Type</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">What are we building or fixing?</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      projectType === type
                        ? 'bg-accent text-neutral-950'
                        : 'border border-border-subtle bg-surface text-ink-muted hover:border-accent/45 hover:text-ink'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">Approximate Size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PAGE_COUNTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPageCount(p)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs ${
                        pageCount === p
                          ? 'bg-accent text-neutral-950 font-semibold'
                          : 'border border-border-subtle bg-surface text-ink-muted'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 3 · Required Features</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">Select optional capabilities</h3>
              <p className="mt-1 text-xs text-ink-muted">Deployment is optional and not added by default.</p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {OPTIONAL_FEATURES.map((feat) => {
                  const active = selectedFeatures.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      aria-pressed={active}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                        active
                          ? 'border-accent/60 bg-accent/12 text-ink'
                          : 'border-border-subtle bg-surface text-ink-muted hover:border-accent/35 hover:text-ink'
                      }`}
                    >
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          active ? 'border-accent bg-accent text-neutral-950' : 'border-border-subtle'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <span className="truncate">{feat}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 4 · Design Preferences</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">How would you like to approach design?</h3>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {DESIGN_PREFS.map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setDesignPref(pref)}
                    className={`rounded-xl border p-3.5 text-left text-xs font-semibold transition sm:text-sm ${
                      designPref === pref
                        ? 'border-accent bg-accent/12 text-ink'
                        : 'border-border-subtle bg-surface text-ink-muted hover:border-accent/45 hover:text-ink'
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 5 · Timeline</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">What is your preferred delivery timeline?</h3>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`rounded-xl border p-3.5 text-left text-xs font-semibold transition sm:text-sm ${
                      timeline === t
                        ? 'border-accent bg-accent/12 text-ink'
                        : 'border-border-subtle bg-surface text-ink-muted hover:border-accent/45 hover:text-ink'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 6 · Budget Comfort</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">What budget range are you planning for?</h3>
              <div className="mt-4 space-y-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`block w-full rounded-xl border px-4 py-3 text-left text-xs font-semibold transition sm:text-sm ${
                      budget === b
                        ? 'border-accent bg-accent/12 text-ink'
                        : 'border-border-subtle bg-surface text-ink-muted hover:border-accent/45 hover:text-ink'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">Step 7 · Preliminary Project Brief</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">Ready to Share or Export</h3>
              <div className="mt-3 space-y-3 text-xs">
                <div>
                  <span className="font-mono text-ink-muted">Suggested Technology Stack:</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {estimate.suggestedStack.map((tech) => (
                      <span key={tech} className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] text-ink">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="font-mono text-ink-muted">Estimated Development Phases:</span>
                  <ul className="mt-1.5 space-y-1 text-ink-muted">
                    {estimate.phases.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Step Navigation */}
          <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-ink disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-neutral-950"
              >
                <span>Next: {STEPS[step + 1]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="font-mono text-[11px] text-emerald-400">Brief Complete ✓</span>
            )}
          </div>
        </div>

        {/* Live Real-Time Summary & Export Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg p-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">Real-Time Estimate</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink">{estimate.priceDisplay}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">{estimate.scopeExplanation}</p>

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-border-subtle bg-surface p-3 font-mono text-[10px] leading-relaxed text-ink-muted">
              {summaryText}
            </pre>
          </div>

          <div className="mt-4 space-y-2">
            <a
              href={contactHref}
              onClick={() => trackEvent('estimator_used', { projectType, action: 'send_inquiry' })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-neutral-950 transition hover:opacity-90 sm:text-sm"
            >
              <span>Submit Project Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadPdfBrief}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-accent/50"
              >
                <FileDown className="h-3.5 w-3.5 text-accent" />
                <span>PDF Brief</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-accent/50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {estimate.fiverrUrl && (
              <a
                href={estimate.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('fiverr_gig_click', { label: `estimator_${projectType}` })}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent hover:bg-accent/20"
              >
                <span>{estimate.fiverrLabel || 'View Fiverr Package'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
