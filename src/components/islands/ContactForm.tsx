import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';

const INQUIRY_TYPES = [
  'General Inquiry',
  'Freelance / Client Project',
  'Internship / Employment',
  'Startup Collaboration',
] as const;

const PROJECT_TYPES = [
  'Landing page',
  'Business website',
  'Web application',
  'Admin dashboard',
  'Mobile application',
  'Bug fixing',
  'Custom software',
] as const;

const BUDGET_RANGES = [
  '',
  'Under $100 (Focused fix / starter scope)',
  '$100 – $300',
  '$300 – $1,000',
  '$1,000+ (Custom software / multi-module)',
  'Not sure yet — please advise',
] as const;

const TIMELINES = [
  '',
  'Urgent (within 7 days)',
  'Standard (1–2 weeks)',
  'Flexible (2–4 weeks)',
  'Longer-term / milestone based',
] as const;

export function ContactForm({ directEmail }: { directEmail: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<string>('General Inquiry');
  const [projectType, setProjectType] = useState<string>('Web application');
  const [budgetRange, setBudgetRange] = useState<string>('');
  const [preferredTimeline, setPreferredTimeline] = useState<string>('');
  const [existingUrl, setExistingUrl] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // spam honeypot
  const [privacyAck, setPrivacyAck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'idle' | 'ok' | 'error'; text: string }>({
    kind: 'idle',
    text: '',
  });

  const startedRef = useRef(false);
  const lastSubmissionRef = useRef<{ signature: string; at: number } | null>(null);

  // Preselect inquiry fields from URL parameters (e.g. "Build Something Similar", Services, or Project Estimator)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const intent = params.get('intent');
    const service = params.get('service');
    const project = params.get('project');
    const timeline = params.get('timeline');
    const qSubject = params.get('subject');
    const summary = params.get('summary');

    if (intent === 'client' || service || project || summary) {
      setInquiryType('Freelance / Client Project');
    } else if (intent === 'recruiter' || intent === 'employment') {
      setInquiryType('Internship / Employment');
    }

    if (service && (PROJECT_TYPES as readonly string[]).includes(service)) {
      setProjectType(service);
    }

    if (timeline && (TIMELINES as readonly string[]).includes(timeline)) {
      setPreferredTimeline(timeline);
    }

    if (qSubject) {
      setSubject(qSubject.slice(0, 160));
    } else if (project) {
      setSubject(`Build something similar to ${project}`);
    }

    if (summary) {
      setMessage(`${summary}\n\nAdditional details about my project:\n`);
    } else if (project) {
      setMessage(
        `Hi Nuwanaka, I saw your ${project} project and would like to discuss building something similar for my business.\n\nKey goals:\n`,
      );
    }
  }, []);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('contact_form_start');
    }
  };

  const isProjectInquiry =
    inquiryType === 'Freelance / Client Project' || inquiryType === 'Startup Collaboration';

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const cleanSubject =
      subject.trim() ||
      (isProjectInquiry ? `${projectType} Inquiry` : `${inquiryType} from ${cleanName}`);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFeedback({ kind: 'error', text: 'Please fill in your name, email address, and project description.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({ kind: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (existingUrl.trim() && !/^https?:\/\/.+/i.test(existingUrl.trim())) {
      setFeedback({ kind: 'error', text: 'Existing website URL should start with https:// or http://' });
      return;
    }

    if (!privacyAck) {
      setFeedback({ kind: 'error', text: 'Please acknowledge the privacy notice before submitting.' });
      return;
    }

    // Duplicate submission protection (30-second window for identical payload)
    const signature = `${cleanEmail}|${inquiryType}|${cleanSubject}|${cleanMessage}`;
    if (
      lastSubmissionRef.current &&
      lastSubmissionRef.current.signature === signature &&
      Date.now() - lastSubmissionRef.current.at < 30_000
    ) {
      setFeedback({
        kind: 'error',
        text: 'This exact message was already submitted a moment ago. Please wait before sending again.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback({ kind: 'idle', text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          inquiryType,
          projectType: isProjectInquiry ? projectType : '',
          budgetRange: isProjectInquiry ? budgetRange : '',
          preferredTimeline: isProjectInquiry ? preferredTimeline : '',
          existingUrl: isProjectInquiry ? existingUrl.trim() : '',
          company: company.trim(),
          subject: cleanSubject,
          message: cleanMessage,
          website,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit right now. You can email directly instead.');
      }

      lastSubmissionRef.current = { signature, at: Date.now() };
      trackEvent('contact_form_submit_success', { inquiryType });

      setName('');
      setEmail('');
      setCompany('');
      setBudgetRange('');
      setPreferredTimeline('');
      setExistingUrl('');
      setSubject('');
      setMessage('');
      setPrivacyAck(false);
      setFeedback({
        kind: 'ok',
        text: data.message || 'Your inquiry was accepted by the email service for delivery.',
      });
    } catch (err) {
      setFeedback({
        kind: 'error',
        text:
          err instanceof Error
            ? `${err.message} Direct email: ${directEmail}`
            : `Unable to reach the contact endpoint. Please email ${directEmail} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={markStarted}
      noValidate
      className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field blank
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-ink-muted">
          Full Name *
          <input
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </label>
        <label className="block text-xs font-medium text-ink-muted">
          Email Address *
          <input
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-ink-muted">
          Inquiry Type *
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        {isProjectInquiry ? (
          <label className="block text-xs font-medium text-ink-muted">
            Project Type
            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {PROJECT_TYPES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label className="block text-xs font-medium text-ink-muted">
            Company / Organization (Optional)
            <input
              type="text"
              maxLength={120}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name"
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </label>
        )}
      </div>

      {isProjectInquiry && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-ink-muted">
            Budget Range (Optional)
            <select
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {BUDGET_RANGES.map((b) => (
                <option key={b || 'unspecified'} value={b}>
                  {b || 'Select budget range (optional)'}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-medium text-ink-muted">
            Preferred Timeline (Optional)
            <select
              value={preferredTimeline}
              onChange={(e) => setPreferredTimeline(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {TIMELINES.map((t) => (
                <option key={t || 'unspecified'} value={t}>
                  {t || 'Select timeline (optional)'}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={`block text-xs font-medium text-ink-muted ${isProjectInquiry ? '' : 'sm:col-span-2'}`}>
          Subject *
          <input
            type="text"
            required
            maxLength={160}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={
              isProjectInquiry
                ? 'e.g. Custom Admin Dashboard for Inventory'
                : 'e.g. Software Engineering Role or Collaboration'
            }
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
        </label>

        {isProjectInquiry && (
          <label className="block text-xs font-medium text-ink-muted">
            Existing Website URL (Optional)
            <input
              type="url"
              maxLength={240}
              value={existingUrl}
              onChange={(e) => setExistingUrl(e.target.value)}
              placeholder="https://example.com"
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </label>
        )}
      </div>

      <label className="block text-xs font-medium text-ink-muted">
        {isProjectInquiry ? 'Project Description *' : 'Message *'}
        <textarea
          required
          rows={5}
          maxLength={3500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isProjectInquiry
              ? 'Describe what you want to build or fix, key features, and any reference links...'
              : 'Share details about the opportunity, question, or collaboration...'
          }
          className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
        />
      </label>

      <label className="flex items-start gap-2.5 text-xs text-ink-muted">
        <input
          type="checkbox"
          checked={privacyAck}
          onChange={(e) => setPrivacyAck(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border-subtle accent-orange-500"
        />
        <span>
          I understand this form sends my message to Nuwanaka Nadil solely to respond to this inquiry, and I have not included sensitive personal data. See{' '}
          <a href="/privacy" className="text-accent hover:underline">
            Privacy
          </a>
          .
        </span>
      </label>

      {feedback.kind !== 'idle' && (
        <div
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${
            feedback.kind === 'ok'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300'
          }`}
        >
          {feedback.kind === 'ok' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:opacity-90 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}
