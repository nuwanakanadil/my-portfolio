import { useMemo, useState } from 'react';
import { ArrowRight, Minus, Plus, Printer, Receipt, RotateCcw, Search, ShoppingCart, Trash2 } from 'lucide-react';

interface PosProduct {
  id: string;
  name: string;
  sku: string;
  price: number;
  category: string;
}

const SAMPLE_PRODUCTS: PosProduct[] = [
  { id: 'p1', name: 'Artisan Espresso', sku: 'CF-01', price: 3.5, category: 'Beverages' },
  { id: 'p2', name: 'Ceylon Iced Tea', sku: 'CF-02', price: 2.75, category: 'Beverages' },
  { id: 'p3', name: 'Grilled Chicken Wrap', sku: 'FD-01', price: 6.5, category: 'Food' },
  { id: 'p4', name: 'Almond Croissant', sku: 'BK-01', price: 4.0, category: 'Bakery' },
  { id: 'p5', name: 'Matcha Latte', sku: 'CF-03', price: 4.5, category: 'Beverages' },
  { id: 'p6', name: 'Avocado Toast', sku: 'FD-02', price: 7.25, category: 'Food' },
];

export function PosDemo() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Array<{ product: PosProduct; qty: number }>>([
    { product: SAMPLE_PRODUCTS[0], qty: 2 },
    { product: SAMPLE_PRODUCTS[3], qty: 1 },
  ]);
  const [discountPct, setDiscountPct] = useState<number>(0);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SAMPLE_PRODUCTS;
    return SAMPLE_PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
    );
  }, [search]);

  const addToCart = (product: PosProduct) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id);
      if (existing) {
        return prev.map((c) => (c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const adjustQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.product.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );
  };

  const subtotal = cart.reduce((s, c) => s + c.product.price * c.qty, 0);
  const discount = subtotal * (discountPct / 100);
  const total = Math.max(0, subtotal - discount);

  const handlePrintReceipt = () => {
    const w = window.open('', '_blank', 'width=420,height=600');
    if (!w) return;
    w.document.write(`
      <html><head><title>Sample POS Receipt</title>
      <style>body{font-family:monospace;padding:24px;max-width:340px;margin:0 auto;}hr{border:none;border-top:1px dashed #666;margin:12px 0;}</style>
      </head><body>
      <h3>CEYLON CAFE POS (DEMO)</h3>
      <p>Sample Receipt · Not a real payment</p><hr/>
      ${cart.map((c) => `<div>${c.qty}x ${c.product.name} — $${(c.product.price * c.qty).toFixed(2)}</div>`).join('')}
      <hr/>
      <div>Subtotal: $${subtotal.toFixed(2)}</div>
      <div>Discount (${discountPct}%): -$${discount.toFixed(2)}</div>
      <div><strong>TOTAL: $${total.toFixed(2)}</strong></div>
      <script>window.print();</script>
      </body></html>
    `);
    w.document.close();
  };

  const reset = () => {
    setSearch('');
    setCart([{ product: SAMPLE_PRODUCTS[0], qty: 2 }, { product: SAMPLE_PRODUCTS[3], qty: 1 }]);
    setDiscountPct(0);
    setReceiptOpen(false);
  };

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Custom software')}&subject=${encodeURIComponent('Inquiry: Custom Point of Sale (POS) System')}&summary=${encodeURIComponent('Interested in a custom web-based Point of Sale (POS) system similar to the interactive demo (product search, cart, discounts, totals & receipt printing).')}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Interactive Demo · Fictional Data
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">Point of Sale (POS) Terminal</h3>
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

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sample products or SKU..."
              className="w-full rounded-xl border border-border-subtle bg-bg py-2 pl-8 pr-3 text-xs text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {filtered.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => addToCart(p)}
                className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg p-3 text-left transition hover:border-accent/60"
              >
                <div>
                  <span className="font-mono text-[10px] text-ink-muted">{p.sku}</span>
                  <p className="mt-0.5 text-xs font-semibold text-ink">{p.name}</p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-accent">${p.price.toFixed(2)}</span>
                  <span className="rounded-md bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent">+ Add</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Cart & Receipt */}
        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg p-4">
          <div>
            <div className="flex items-center justify-between border-b border-border-subtle pb-2">
              <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                <ShoppingCart className="h-4 w-4 text-accent" />
                Order Cart ({cart.reduce((s, c) => s + c.qty, 0)})
              </span>
              {cart.length > 0 && (
                <button type="button" onClick={() => setCart([])} className="text-[11px] text-ink-muted hover:text-red-400">
                  Clear
                </button>
              )}
            </div>

            {cart.length === 0 ? (
              <p className="py-6 text-center text-xs text-ink-muted">Tap products on the left to build a sample order.</p>
            ) : (
              <div className="mt-3 space-y-2">
                {cart.map((c) => (
                  <div key={c.product.id} className="flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink">{c.product.name}</p>
                      <p className="font-mono text-[10px] text-ink-muted">${c.product.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => adjustQty(c.product.id, -1)}
                        className="rounded border border-border-subtle p-1 text-ink-muted hover:text-ink"
                        aria-label={`Decrease ${c.product.name}`}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center font-mono">{c.qty}</span>
                      <button
                        type="button"
                        onClick={() => adjustQty(c.product.id, 1)}
                        className="rounded border border-border-subtle p-1 text-ink-muted hover:text-ink"
                        aria-label={`Increase ${c.product.name}`}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustQty(c.product.id, -c.qty)}
                        className="rounded p-1 text-ink-muted hover:text-red-400"
                        aria-label={`Remove ${c.product.name}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex items-center gap-1.5 border-t border-border-subtle pt-3">
              <span className="font-mono text-[10px] text-ink-muted">Sample Discount:</span>
              {[0, 5, 10, 15].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setDiscountPct(pct)}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                    discountPct === pct ? 'bg-accent text-neutral-950 font-bold' : 'border border-border-subtle text-ink-muted'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>

            <div className="mt-3 space-y-1 border-t border-border-subtle pt-3 text-xs">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              {discountPct > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({discountPct}%)</span>
                  <span className="font-mono">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-ink">
                <span>Total (Simulated)</span>
                <span className="font-mono text-accent">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => setReceiptOpen((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-neutral-950 disabled:opacity-50"
              >
                <Receipt className="h-3.5 w-3.5" />
                <span>{receiptOpen ? 'Hide Receipt' : 'Generate Receipt'}</span>
              </button>
              <button
                type="button"
                disabled={cart.length === 0}
                onClick={handlePrintReceipt}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-ink hover:border-accent/50 disabled:opacity-50"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Sample</span>
              </button>
            </div>

            {receiptOpen && cart.length > 0 && (
              <div className="mt-3 rounded-xl border border-dashed border-accent/50 bg-surface p-3 font-mono text-[11px] text-ink-muted">
                <p className="font-bold text-ink">SAMPLE POS RECEIPT · DEMO ONLY</p>
                <p className="mt-1">Items: {cart.reduce((s, c) => s + c.qty, 0)} · Total: ${total.toFixed(2)}</p>
                <p className="text-[10px]">No real payment was charged.</p>
              </div>
            )}
          </div>

          <div className="mt-4 border-t border-border-subtle pt-3">
            <a
              href={inquiryHref}
              className="inline-flex w-full items-center justify-between rounded-xl border border-accent/35 bg-accent/10 px-3.5 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-neutral-950"
            >
              <span>Want this for your business?</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
