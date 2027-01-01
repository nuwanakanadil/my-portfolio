import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpDown, Download, Search } from 'lucide-react';

type DateWindow = '7D' | '30D' | '90D';

interface SampleTx {
  id: string;
  date: string;
  customer: string;
  category: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Refunded';
  window: DateWindow[];
}

const CHART_SERIES: Record<DateWindow, Array<{ label: string; value: number }>> = {
  '7D': [
    { label: 'Mon', value: 1420 },
    { label: 'Tue', value: 1890 },
    { label: 'Wed', value: 1650 },
    { label: 'Thu', value: 2340 },
    { label: 'Fri', value: 2780 },
    { label: 'Sat', value: 2150 },
    { label: 'Sun', value: 1940 },
  ],
  '30D': [
    { label: 'W1', value: 9800 },
    { label: 'W2', value: 12450 },
    { label: 'W3', value: 11200 },
    { label: 'W4', value: 14900 },
  ],
  '90D': [
    { label: 'Oct', value: 38200 },
    { label: 'Nov', value: 44100 },
    { label: 'Dec', value: 52600 },
  ],
};

const SAMPLE_TRANSACTIONS: SampleTx[] = [
  { id: 'INV-1041', date: '2026-12-30', customer: 'Lanka Spice Traders (Sample)', category: 'Wholesale', amount: 1840, status: 'Paid', window: ['7D', '30D', '90D'] },
  { id: 'INV-1040', date: '2026-12-29', customer: 'Colombo Retail Co. (Sample)', category: 'Subscription', amount: 420, status: 'Paid', window: ['7D', '30D', '90D'] },
  { id: 'INV-1039', date: '2026-12-28', customer: 'Kandy Fresh Mart (Sample)', category: 'Wholesale', amount: 960, status: 'Pending', window: ['7D', '30D', '90D'] },
  { id: 'INV-1038', date: '2026-12-22', customer: 'Galle Hardware Hub (Sample)', category: 'Equipment', amount: 2650, status: 'Paid', window: ['30D', '90D'] },
  { id: 'INV-1037', date: '2026-12-15', customer: 'Negombo Logistics (Sample)', category: 'Service', amount: 780, status: 'Refunded', window: ['30D', '90D'] },
  { id: 'INV-1036', date: '2026-11-18', customer: 'Matara Agro Supply (Sample)', category: 'Wholesale', amount: 3120, status: 'Paid', window: ['90D'] },
];

export function AnalyticsDemo() {
  const [range, setRange] = useState<DateWindow>('7D');
  const [query, setQuery] = useState('');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = CHART_SERIES[range];
  const maxVal = Math.max(...series.map((p) => p.value), 1);
  const totalRev = series.reduce((sum, p) => sum + p.value, 0);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_TRANSACTIONS.filter((t) => t.window.includes(range))
      .filter((t) => !q || t.customer.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
      .sort((a, b) => (sortDir === 'desc' ? b.amount - a.amount : a.amount - b.amount));
  }, [range, query, sortDir]);

  const exportCsv = () => {
    const header = 'ID,Date,Customer,Category,AmountUSD,Status';
    const body = rows.map((r) => `${r.id},${r.date},"${r.customer}",${r.category},${r.amount},${r.status}`).join('\n');
    const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sample-analytics-${range.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Admin dashboard')}&subject=${encodeURIComponent('Inquiry: Custom Business Analytics Dashboard')}&summary=${encodeURIComponent('Interested in a custom Business Analytics Dashboard similar to the interactive demo (revenue charts, KPIs, date filters, searchable/sortable tables & CSV exports).')}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Interactive Demo · Fictional Data
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">
            Business Analytics Dashboard
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          {(['7D', '30D', '90D'] as DateWindow[]).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setRange(w)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                range === w
                  ? 'bg-accent text-neutral-950'
                  : 'border border-border-subtle bg-bg text-ink-muted hover:text-ink'
              }`}
            >
              {w}
            </button>
          ))}
          <button
            type="button"
            onClick={exportCsv}
            className="ml-1 inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-bg px-2.5 py-1 font-mono text-xs text-ink hover:border-accent/50"
          >
            <Download className="h-3.5 w-3.5 text-accent" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border-subtle bg-bg p-3">
          <p className="font-mono text-[10px] uppercase text-ink-muted">Sample Revenue ({range})</p>
          <p className="mt-1 font-display text-xl font-bold text-ink">${totalRev.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-bg p-3">
          <p className="font-mono text-[10px] uppercase text-ink-muted">Sample Orders</p>
          <p className="mt-1 font-display text-xl font-bold text-ink">{range === '7D' ? 42 : range === '30D' ? 168 : 495}</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-bg p-3">
          <p className="font-mono text-[10px] uppercase text-ink-muted">Avg Order Value</p>
          <p className="mt-1 font-display text-xl font-bold text-accent">
            ${Math.round(totalRev / (range === '7D' ? 42 : range === '30D' ? 168 : 495))}
          </p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-bg p-3">
          <p className="font-mono text-[10px] uppercase text-ink-muted">Paid Ratio</p>
          <p className="mt-1 font-display text-xl font-bold text-emerald-400">91.4%</p>
        </div>
      </div>

      {/* Interactive Revenue Bar Chart */}
      <div className="rounded-2xl border border-border-subtle bg-bg p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-ink-muted">Revenue Trend (Sample USD)</span>
          <span className="font-mono text-accent">
            {hoveredIdx !== null ? `${series[hoveredIdx].label}: $${series[hoveredIdx].value.toLocaleString()}` : 'Hover bars to inspect'}
          </span>
        </div>
        <div className="mt-4 flex h-36 items-end gap-2 sm:gap-3">
          {series.map((pt, idx) => {
            const pct = Math.max(12, Math.round((pt.value / maxVal) * 100));
            return (
              <button
                key={pt.label}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                aria-label={`${pt.label}: $${pt.value}`}
              >
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    hoveredIdx === idx ? 'bg-accent' : 'bg-accent/65 group-hover:bg-accent'
                  }`}
                  style={{ height: `${pct}%` }}
                />
                <span className="font-mono text-[10px] text-ink-muted">{pt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Searchable & Sortable Transaction Table */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter sample transactions..."
              aria-label="Filter sample transactions"
              className="w-full rounded-xl border border-border-subtle bg-bg py-2 pl-8 pr-3 text-xs text-ink focus:border-accent focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
            className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-bg px-3 py-2 font-mono text-xs text-ink-muted hover:text-ink"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            <span>Amount ({sortDir})</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border-subtle bg-bg">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border-subtle bg-surface font-mono text-[10px] uppercase text-ink-muted">
              <tr>
                <th className="px-3 py-2">Invoice</th>
                <th className="px-3 py-2">Customer</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-surface/60">
                  <td className="px-3 py-2 font-mono text-ink-muted">{r.id}</td>
                  <td className="px-3 py-2 font-medium text-ink">{r.customer}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        r.status === 'Paid'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : r.status === 'Pending'
                            ? 'bg-amber-500/15 text-amber-400'
                            : 'bg-red-500/15 text-red-400'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right font-mono font-semibold text-ink">${r.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
