import { useMemo, useState } from 'react';
import { Calculator, Check, Copy, ArrowRight, ExternalLink } from 'lucide-react';
import { fiverrLinks } from '../../data/services';
import { trackEvent } from '../../lib/analytics';

export type EstimatorProjectType =
  | 'Landing page'
  | 'Business website'
  | 'Web application'
  | 'Admin dashboard'
  | 'Mobile application'
  | 'Bug fixing'
  | 'Custom software';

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
const TIMELINES = [
  'Flexible (2–4 weeks)',
  'Standard (1–2 weeks)',
  'Urgent (within 7 days)',
] as const;

export interface EstimateResult {
  priceDisplay: string;
  isCustomQuote: boolean;
  recommendedService: string;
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
    ['Authentication', 'Database', 'Administration', 'API integration', 'Payment integration', 'Booking system', 'File uploads'].includes(f),
  );

  if (projectType === 'Bug fixing') {
    if (hasComplexBackend || selectedFeatures.length > 3) {
      return {
        priceDisplay: 'Custom quote required',
        isCustomQuote: true,
        recommendedService: 'Website Maintenance & Improvements',
        scopeExplanation: 'Multiple complex requirements exceed a single starter bug-fix package.',
        fiverrUrl: fiverrLinks.gigs.bugFixing,
        fiverrLabel: 'View Bug Fixing Gig on Fiverr',
      };
    }
    return {
      priceDisplay: 'Starting at $15',
      isCustomQuote: false,
      recommendedService: 'Website Bug Fixing',
      scopeExplanation: 'Verified starting price for a focused HTML/CSS/JavaScript or mobile layout fix.',
      fiverrUrl: fiverrLinks.gigs.bugFixing,
      fiverrLabel: 'Order Bug Fixing on Fiverr',
    };
  }

  if (projectType === 'Landing page') {
    if (pageCount === '1 page' && !hasAnyBackend) {
      return {
        priceDisplay: 'Starting at $80',
        isCustomQuote: false,
        recommendedService: 'Responsive Landing Page Development',
        scopeExplanation: 'Verified starting price for a single responsive marketing landing page.',
        fiverrUrl: fiverrLinks.gigs.landingPage,
        fiverrLabel: 'Order Landing Page on Fiverr',
      };
    }
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Responsive Landing Page / Full-Stack Web App',
      scopeExplanation: 'Multi-page layouts or backend integrations require a tailored scope quotation.',
      fiverrUrl: fiverrLinks.gigs.landingPage,
      fiverrLabel: 'View Landing Page Gig on Fiverr',
    };
  }

  if (projectType === 'Admin dashboard') {
    if (!hasComplexBackend && pageCount !== '6+ pages') {
      return {
        priceDisplay: 'Starting at $50',
        isCustomQuote: false,
        recommendedService: 'Admin Dashboards',
        scopeExplanation: 'Verified starting price for a starter responsive admin dashboard with charts & tables.',
        fiverrUrl: fiverrLinks.gigs.adminDashboard,
        fiverrLabel: 'Order Admin Dashboard on Fiverr',
      };
    }
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Admin Dashboards & Business Management Systems',
      scopeExplanation: 'Multi-module dashboards with payments, bookings, or 6+ views are quoted by scope.',
      fiverrUrl: fiverrLinks.gigs.adminDashboard,
      fiverrLabel: 'View Dashboard Gig on Fiverr',
    };
  }

  if (projectType === 'Web application') {
    if (!hasComplexBackend && pageCount !== '6+ pages' && selectedFeatures.length <= 3) {
      return {
        priceDisplay: 'Starting at $55',
        isCustomQuote: false,
        recommendedService: 'Full-Stack Web Application Development',
        scopeExplanation: 'Verified starting price for a small scoped starter module; full multi-module apps are quoted after discovery.',
        fiverrUrl: fiverrLinks.gigs.fullStackApp,
        fiverrLabel: 'View Full-Stack Gig on Fiverr',
      };
    }
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Full-Stack Web Application / SaaS MVP',
      scopeExplanation: 'Multi-feature web applications are quoted clearly by milestone once requirements are reviewed.',
      fiverrUrl: fiverrLinks.gigs.fullStackApp,
      fiverrLabel: 'View Full-Stack Gig on Fiverr',
    };
  }

  if (projectType === 'Mobile application') {
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Android Mobile Application Development',
      scopeExplanation: 'Native Kotlin Android apps are scoped based on screens, offline storage, notifications, and APIs.',
    };
  }

  if (projectType === 'Business website') {
    return {
      priceDisplay: 'Custom quote required',
      isCustomQuote: true,
      recommendedService: 'Responsive Business Website',
      scopeExplanation: 'Multi-page business websites are quoted based on page count, content readiness, and integrations.',
      fiverrUrl: fiverrLinks.gigs.landingPage,
      fiverrLabel: 'View Landing Page Gig on Fiverr',
    };
  }

  return {
    priceDisplay: 'Custom quote required',
    isCustomQuote: true,
    recommendedService: 'Business Management Systems / Custom Software',
    scopeExplanation: 'Custom internal software and multi-role platforms are quoted clearly after reviewing your workflow.',
  };
}

export function ProjectEstimator() {
  const [projectType, setProjectType] = useState<EstimatorProjectType>('Landing page');
  const [pageCount, setPageCount] = useState<string>('1 page');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['Deployment']);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [copied, setCopied] = useState(false);

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature],
    );
    trackEvent('estimator_used', { projectType, feature });
  };

  const estimate = useMemo(
    () => calculateProjectEstimate(projectType, pageCount, selectedFeatures),
    [projectType, pageCount, selectedFeatures],
  );

  const summaryText = useMemo(() => {
    const reqs = selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'Core essentials only';
    return [
      `Project Type: ${projectType}`,
      `Estimated Size: ${pageCount}`,
      `Selected Requirements: ${reqs}`,
      `Preferred Timeline: ${timeline}`,
      `Recommended Service: ${estimate.recommendedService}`,
      `Indicative Pricing: ${estimate.priceDisplay} (non-binding estimate)`,
    ].join('\n');
  }, [projectType, pageCount, selectedFeatures, timeline, estimate]);

  const contactHref = useMemo(() => {
    const params = new URLSearchParams({
      intent: 'client',
      service: projectType,
      timeline,
      subject: `Project Estimate: ${projectType}`,
      summary: summaryText,
    });
    return `/contact?${params.toString()}`;
  }, [projectType, timeline, summaryText]);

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

  return (
    <div className="rounded-3xl border border-border-subtle bg-surface p-5 sm:p-7 lg:p-8">
      <div className="flex items-start gap-3 border-b border-border-subtle pb-5">
        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
            Interactive Project Estimator
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            Select your project type and requirements to generate a structured project brief. Starting prices reflect verified Fiverr starter scopes; larger scopes display a custom quote notice. Non-binding estimate.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          {/* Project Type */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">1. Project Type</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PROJECT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setProjectType(type);
                    trackEvent('estimator_used', { projectType: type });
                  }}
                  aria-pressed={projectType === type}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    projectType === type
                      ? 'bg-accent text-neutral-950'
                      : 'border border-border-subtle bg-bg text-ink-muted hover:border-accent/45 hover:text-ink'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Pages & Timeline */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="est-pages" className="block font-mono text-xs uppercase tracking-wider text-ink-muted">
                2. Approximate Scope / Pages
              </label>
              <select
                id="est-pages"
                value={pageCount}
                onChange={(e) => setPageCount(e.target.value)}
                className="mt-2 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {PAGE_COUNTS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="est-timeline" className="block font-mono text-xs uppercase tracking-wider text-ink-muted">
                3. Preferred Delivery Timeline
              </label>
              <select
                id="est-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-2 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Requirements */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              4. Optional Requirements
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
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
                        : 'border-border-subtle bg-bg text-ink-muted hover:border-accent/35 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                        active ? 'border-accent bg-accent text-neutral-950' : 'border-border-subtle'
                      }`}
                    >
                      {active ? <Check className="h-3 w-3" /> : null}
                    </span>
                    <span className="truncate">{feat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Summary Output Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg p-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Indicative Estimate</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              {estimate.priceDisplay}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{estimate.scopeExplanation}</p>

            <div className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs">
              <div>
                <span className="font-mono text-ink-muted">Recommended Service:</span>
                <p className="mt-0.5 font-semibold text-ink">{estimate.recommendedService}</p>
              </div>
              <div>
                <span className="font-mono text-ink-muted">Selected Summary:</span>
                <pre className="mt-1.5 whitespace-pre-wrap rounded-xl border border-border-subtle bg-surface p-3 font-mono text-[11px] leading-relaxed text-ink-muted">
                  {summaryText}
                </pre>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <a
              href={contactHref}
              onClick={() => trackEvent('estimator_used', { projectType, action: 'send_inquiry' })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
            >
              <span>Send Inquiry with This Summary</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent/50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
              </button>

              {estimate.fiverrUrl ? (
                <a
                  href={estimate.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('fiverr_gig_click', { label: `estimator_${projectType}` })}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent transition hover:bg-accent/20"
                >
                  <span>Fiverr Gig</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href={fiverrLinks.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('fiverr_profile_click', { label: 'estimator' })}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-ink-muted transition hover:border-accent/50 hover:text-ink"
                >
                  <span>Fiverr Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
