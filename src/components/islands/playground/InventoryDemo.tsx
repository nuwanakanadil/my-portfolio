import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, Plus, RotateCcw, Trash2 } from 'lucide-react';

interface StockItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  qty: number;
  reorderAt: number;
}

const INITIAL_STOCK: StockItem[] = [
  { id: 'i1', sku: 'WH-101', name: 'Ceylon Cinnamon 1kg Pack', category: 'Spices', qty: 42, reorderAt: 15 },
  { id: 'i2', sku: 'WH-102', name: 'Organic Coconut Oil 5L', category: 'Oils', qty: 8, reorderAt: 12 },
  { id: 'i3', sku: 'WH-103', name: 'Black Peppercorns 500g', category: 'Spices', qty: 26, reorderAt: 10 },
  { id: 'i4', sku: 'WH-104', name: 'Packaging Cartons (Large)', category: 'Supplies', qty: 5, reorderAt: 20 },
];

export function InventoryDemo() {
  const [items, setItems] = useState<StockItem[]>(INITIAL_STOCK);
  const [filter, setFilter] = useState<'all' | 'low'>('all');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Spices');
  const [newQty, setNewQty] = useState('15');

  const lowCount = items.filter((i) => i.qty <= i.reorderAt).length;

  const visible = useMemo(() => {
    if (filter === 'low') return items.filter((i) => i.qty <= i.reorderAt);
    return items;
  }, [items, filter]);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    if (!clean) return;
    const qty = Math.max(0, Number.parseInt(newQty, 10) || 0);
    setItems((prev) => [
      {
        id: `i-${Date.now()}`,
        sku: `WH-${105 + prev.length}`,
        name: clean,
        category: newCategory,
        qty,
        reorderAt: 10,
      },
      ...prev,
    ]);
    setNewName('');
    setNewQty('15');
  };

  const adjust = (id: string, delta: number) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)));
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Custom software')}&subject=${encodeURIComponent('Inquiry: Custom Inventory Management System')}&summary=${encodeURIComponent('Interested in a custom Inventory Management System similar to the interactive demo (stock tracking, low-stock alerts, CRUD records & warehouse filtering).')}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Interactive Demo · Fictional Data
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">Inventory Management</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs ${
              filter === 'all' ? 'bg-accent text-neutral-950 font-semibold' : 'border border-border-subtle bg-bg text-ink-muted'
            }`}
          >
            All ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('low')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs ${
              filter === 'low' ? 'bg-amber-500 text-neutral-950 font-semibold' : 'border border-amber-500/40 bg-amber-500/10 text-amber-400'
            }`}
          >
            <AlertTriangle className="h-3 w-3" />
            <span>Low Stock ({lowCount})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setItems(INITIAL_STOCK);
              setFilter('all');
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-bg px-2.5 py-1 font-mono text-xs text-ink-muted hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Add Sample Product Form */}
      <form onSubmit={addItem} className="grid gap-2.5 rounded-xl border border-border-subtle bg-bg p-3 sm:grid-cols-[1.4fr_0.8fr_0.6fr_auto]">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add sample product name..."
          maxLength={60}
          className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
        />
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
        >
          <option>Spices</option>
          <option>Oils</option>
          <option>Supplies</option>
          <option>Beverages</option>
        </select>
        <input
          type="number"
          min="0"
          max="9999"
          value={newQty}
          onChange={(e) => setNewQty(e.target.value)}
          aria-label="Initial stock quantity"
          className="rounded-lg border border-border-subtle bg-surface px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-neutral-950"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </form>

      {/* Inventory Table */}
      <div className="overflow-x-auto rounded-xl border border-border-subtle bg-bg">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border-subtle bg-surface font-mono text-[10px] uppercase text-ink-muted">
            <tr>
              <th className="px-3 py-2">SKU</th>
              <th className="px-3 py-2">Product</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2 text-right">Stock</th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {visible.map((item) => {
              const isLow = item.qty <= item.reorderAt;
              return (
                <tr key={item.id}>
                  <td className="px-3 py-2.5 font-mono text-ink-muted">{item.sku}</td>
                  <td className="px-3 py-2.5">
                    <p className="font-medium text-ink">{item.name}</p>
                    <p className="text-[10px] text-ink-muted">{item.category}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        isLow ? 'bg-amber-500/15 text-amber-400' : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      {isLow ? 'Low Stock' : 'Healthy'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-bold text-ink">{item.qty}</td>
                  <td className="px-3 py-2.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => adjust(item.id, -5)}
                        className="rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted hover:text-ink"
                      >
                        -5
                      </button>
                      <button
                        type="button"
                        onClick={() => adjust(item.id, 5)}
                        className="rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted hover:text-ink"
                      >
                        +5
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="rounded p-1 text-ink-muted hover:text-red-400"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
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
