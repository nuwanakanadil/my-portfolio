import { useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, RotateCcw, ShoppingBag } from 'lucide-react';

interface StoreProduct {
  id: string;
  name: string;
  category: 'Apparel' | 'Tech' | 'Workspace';
  price: number;
  tag: string;
  desc: string;
}

const CATALOG: StoreProduct[] = [
  { id: 'e1', name: 'Minimal Merino Hoodie', category: 'Apparel', price: 68, tag: 'Bestseller', desc: 'Heavyweight brushed fleece tailored for studio comfort.' },
  { id: 'e2', name: 'Mechanical Keycap Set', category: 'Tech', price: 45, tag: 'Limited', desc: 'Matte PBT sculpted profile in charcoal & signal orange.' },
  { id: 'e3', name: 'Aluminum Laptop Stand', category: 'Workspace', price: 54, tag: 'Ergonomic', desc: 'Anodized CNC stand engineered for clean desk airflow.' },
  { id: 'e4', name: 'Structured Canvas Tote', category: 'Apparel', price: 32, tag: 'New', desc: 'Water-resistant daily carry with padded 16" laptop sleeve.' },
];

export function EcommerceDemo() {
  const [cat, setCat] = useState<'All' | StoreProduct['category']>('All');
  const [wishlist, setWishlist] = useState<string[]>(['e2']);
  const [cart, setCart] = useState<string[]>(['e1']);
  const [selected, setSelected] = useState<StoreProduct>(CATALOG[0]);
  const [checkedOut, setCheckedOut] = useState(false);

  const visible = cat === 'All' ? CATALOG : CATALOG.filter((p) => p.category === cat);
  const toggleWish = (id: string) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const addToBag = (id: string) => {
    setCheckedOut(false);
    setCart((prev) => [...prev, id]);
  };
  const cartTotal = cart.reduce((s, id) => s + (CATALOG.find((p) => p.id === id)?.price || 0), 0);

  const reset = () => {
    setCat('All');
    setWishlist(['e2']);
    setCart(['e1']);
    setSelected(CATALOG[0]);
    setCheckedOut(false);
  };

  const inquiryHref = `/contact?intent=client&service=${encodeURIComponent('Web application')}&subject=${encodeURIComponent('Inquiry: Custom E-Commerce Storefront')}&summary=${encodeURIComponent('Interested in a custom E-Commerce web application similar to the interactive demo (catalog filtering, product details, wishlist, cart & checkout flow).')}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
            Interactive Demo · Fictional Storefront
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">E-Commerce Storefront Experience</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border-subtle bg-bg px-2.5 py-1 font-mono text-xs text-ink-muted">
            Wishlist: {wishlist.length} · Bag: {cart.length} (${cartTotal})
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-bg px-2.5 py-1 font-mono text-xs text-ink-muted hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['All', 'Apparel', 'Tech', 'Workspace'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              cat === c ? 'bg-accent text-neutral-950' : 'border border-border-subtle bg-bg text-ink-muted hover:text-ink'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {visible.map((p) => {
            const wished = wishlist.includes(p.id);
            return (
              <div
                key={p.id}
                className={`flex flex-col justify-between rounded-xl border bg-bg p-3.5 transition ${
                  selected.id === p.id ? 'border-accent' : 'border-border-subtle'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[10px] text-accent">{p.tag}</span>
                    <button
                      type="button"
                      onClick={() => toggleWish(p.id)}
                      aria-label={`Toggle wishlist for ${p.name}`}
                      className={wished ? 'text-accent' : 'text-ink-muted hover:text-ink'}
                    >
                      <Heart className="h-4 w-4" fill={wished ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <button type="button" onClick={() => setSelected(p)} className="mt-2 block text-left">
                    <p className="font-display text-sm font-bold text-ink hover:text-accent">{p.name}</p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">{p.category}</p>
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-ink">${p.price}</span>
                  <button
                    type="button"
                    onClick={() => addToBag(p.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-neutral-950"
                  >
                    <ShoppingBag className="h-3 w-3" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg p-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">Selected Product Detail</p>
            <h4 className="mt-1 font-display text-base font-bold text-ink">{selected.name}</h4>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">{selected.desc}</p>
            <p className="mt-2 font-mono text-lg font-bold text-accent">${selected.price}</p>

            <div className="mt-4 border-t border-border-subtle pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted">Bag Total ({cart.length} items)</span>
                <span className="font-mono font-bold text-ink">${cartTotal}</span>
              </div>
              {checkedOut ? (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-400">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Simulated checkout complete! No real payment or order was processed.</span>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={() => setCheckedOut(true)}
                  className="mt-3 w-full rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-neutral-950 disabled:opacity-50"
                >
                  Simulate Checkout (${cartTotal})
                </button>
              )}
            </div>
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
