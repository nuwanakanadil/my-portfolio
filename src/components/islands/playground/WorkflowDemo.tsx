import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Plus, RotateCcw, XCircle } from 'lucide-react';

interface WorkflowRequest {
  id: string;
  title: string;
  requester: string;
  amount: string;
  status: 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';
}

const INITIAL_REQUESTS: WorkflowRequest[] = [
  { id: 'REQ-201', title: 'Warehouse Barcode Scanner Set', requester: 'Kasun (Ops · Sample)', amount: '$320', status: 'PENDING_REVIEW' },
  { id: 'REQ-202', title: 'Quarterly Packaging Restock', requester: 'Dilini (Procurement · Sample)', amount: '$890', status: 'APPROVED' },
];

export function WorkflowDemo() {
  const [requests, setRequests] = useState<WorkflowRequest[]>(INITIAL_REQUESTS);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('$180');
  const [history, setHistory] = useState<string[]>([
    'REQ-202 approved by Operations Manager (Sample)',
    'REQ-201 submitted and routed to Manager Review',
  ]);

  const submitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    const id = `REQ-${203 + requests.length}`;
    setRequests((prev) => [{ id, title: clean, requester: 'You (Sample Requester)', amount, status: 'PENDING_REVIEW' }, ...prev]);
    setHistory((prev) => [`${id} ("${clean}") submitted -> routed to Approval Stage`, ...prev]);
    setTitle('');
  };

  const decide = (id: string, status: 'APPROVED' | 'REJECTED') => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    setHistory((prev) => [`${id} marked ${status} by Approver (Sample)`, ...prev]);
  };

  const reset = () => {
    setRequests(INITIAL_REQUESTS);
    setHistory(['REQ-202 approved by Operations Manager (Sample)', 'REQ-201 submitted and routed to Manager Review']);
    setTitle('');
  };

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Custom software')}&subject=${encodeURIComponent('Inquiry: Workflow & Approval Automation System')}&summary=${encodeURIComponent('Interested in a custom Workflow & Approval Automation platform similar to the interactive demo (structured requests, approval stages & audit history).')}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Interactive Demo · Inspired by Kivrenza Flow
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">Workflow &amp; Approval Automation</h3>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-bg px-2.5 py-1.5 font-mono text-xs text-ink-muted hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Visual Workflow Pipeline */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg p-3 text-xs">
        {['1. Request Submitted', '2. Conditional Routing', '3. Manager Approval', '4. Audit Log Recorded'].map((stage, i) => (
          <div key={stage} className="flex items-center gap-2">
            <span className="rounded-lg border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
              {stage}
            </span>
            {i < 3 && <span className="hidden text-ink-muted sm:inline">→</span>}
          </div>
        ))}
      </div>

      <form onSubmit={submitRequest} className="grid gap-2.5 sm:grid-cols-[1.5fr_0.6fr_auto]">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Submit a simulated purchase or leave request..."
          maxLength={80}
          className="rounded-xl border border-border-subtle bg-bg px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
        />
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Sample request amount"
          className="rounded-xl border border-border-subtle bg-bg px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-neutral-950"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Submit Request</span>
        </button>
      </form>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-2.5">
          {requests.map((req) => (
            <div key={req.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-bg p-3.5 text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-ink-muted">{req.id}</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      req.status === 'APPROVED'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : req.status === 'REJECTED'
                          ? 'bg-red-500/15 text-red-400'
                          : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    {req.status === 'APPROVED' ? <CheckCircle2 className="h-3 w-3" /> : req.status === 'REJECTED' ? <XCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                    {req.status}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-ink">{req.title}</p>
                <p className="text-[11px] text-ink-muted">{req.requester} · {req.amount}</p>
              </div>

              {req.status === 'PENDING_REVIEW' && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => decide(req.id, 'APPROVED')}
                    className="rounded-lg bg-emerald-500/20 px-2.5 py-1.5 font-semibold text-emerald-400 hover:bg-emerald-500/30"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => decide(req.id, 'REJECTED')}
                    className="rounded-lg bg-red-500/15 px-2.5 py-1.5 font-semibold text-red-400 hover:bg-red-500/25"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border-subtle bg-bg p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">Activity Audit History</p>
          <ul className="mt-2.5 space-y-2 text-xs text-ink-muted">
            {history.slice(0, 6).map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-end">
        <a
          href={inquiryHref}
          className="inline-flex items-center gap-2 rounded-xl border border-accent/35 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-neutral-950"
        >
          <span>Want this for your business?</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
