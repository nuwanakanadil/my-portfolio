import { useState, type SubmitEvent } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export function ContactForm({ directEmail }: { directEmail: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Internship / Employment');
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

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!privacyAck) {
      setFeedback({ kind: 'error', text: 'Please acknowledge the privacy notice before submitting.' });
      return;
    }

    setSubmitting(true);
    setFeedback({ kind: 'idle', text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          inquiryType,
          company: company.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit right now. You can email directly instead.');
      }

      setName('');
      setEmail('');
      setCompany('');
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
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field blank
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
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
          Inquiry Category
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            <option>Internship / Employment</option>
            <option>Freelance / Client Project</option>
            <option>Startup Collaboration</option>
            <option>General Inquiry</option>
          </select>
        </label>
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
      </div>

      <label className="block text-xs font-medium text-ink-muted">
        Subject *
        <input
          type="text"
          required
          maxLength={160}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Software Engineering Internship Opportunity"
          className="mt-1.5 w-full rounded-xl border border-border-subtle bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
        />
      </label>

      <label className="block text-xs font-medium text-ink-muted">
        Message *
        <textarea
          required
          rows={5}
          maxLength={3500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details about the role, project scope, or collaboration..."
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
          I understand this form sends my message to Nuwanaka Nadil solely to reply to this inquiry, and I have not included sensitive personal data. See{' '}
          <a href="/privacy" className="text-accent hover:underline">Privacy</a>.
        </span>
      </label>

      {feedback.kind !== 'idle' && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${
            feedback.kind === 'ok'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300'
          }`}
        >
          {feedback.kind === 'ok' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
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
