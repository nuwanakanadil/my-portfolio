import { useState } from 'react';
import { BarChart3, Calendar, GitBranch, Package, ShoppingBag, Store } from 'lucide-react';
import { BookingDemo } from './playground/BookingDemo';
import { AnalyticsDemo } from './playground/AnalyticsDemo';
import { PosDemo } from './playground/PosDemo';
import { InventoryDemo } from './playground/InventoryDemo';
import { WorkflowDemo } from './playground/WorkflowDemo';
import { EcommerceDemo } from './playground/EcommerceDemo';

export type PlaygroundTabId = 'booking' | 'analytics' | 'pos' | 'inventory' | 'workflow' | 'ecommerce';

const TABS: Array<{ id: PlaygroundTabId; label: string; short: string; icon: typeof Calendar }> = [
  { id: 'booking', label: 'Appointment Booking', short: 'Booking', icon: Calendar },
  { id: 'analytics', label: 'Business Analytics', short: 'Analytics', icon: BarChart3 },
  { id: 'pos', label: 'Point of Sale (POS)', short: 'POS', icon: Store },
  { id: 'inventory', label: 'Inventory Management', short: 'Inventory', icon: Package },
  { id: 'workflow', label: 'Workflow Automation', short: 'Workflow', icon: GitBranch },
  { id: 'ecommerce', label: 'E-Commerce Store', short: 'Store', icon: ShoppingBag },
];

export function SoftwarePlayground({ compact = false, initialTab = 'booking' }: { compact?: boolean; initialTab?: PlaygroundTabId }) {
  const [active, setActive] = useState<PlaygroundTabId>(initialTab);
  const visibleTabs = compact ? TABS.slice(0, 3) : TABS;

  return (
    <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-subtle/70 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Interactive software demonstrations">
          {visibleTabs.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-accent text-neutral-950 shadow-xs'
                    : 'border border-border-subtle bg-surface text-ink-muted hover:border-accent/45 hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.short}</span>
              </button>
            );
          })}
        </div>

        {compact && (
          <a href="/playground" className="font-mono text-xs font-semibold text-accent hover:underline">
            All 6 Live Demos →
          </a>
        )}
      </div>

      <div className="p-4 sm:p-6">
        {active === 'booking' && <BookingDemo />}
        {active === 'analytics' && <AnalyticsDemo />}
        {active === 'pos' && <PosDemo />}
        {active === 'inventory' && <InventoryDemo />}
        {active === 'workflow' && <WorkflowDemo />}
        {active === 'ecommerce' && <EcommerceDemo />}
      </div>
    </div>
  );
}
