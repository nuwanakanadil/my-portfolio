import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface ProjectGalleryProps {
  title: string;
  images: string[];
}

export function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, images.length]);

  if (images.length === 0) return null;

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-xl font-bold text-ink">Application Screenshots</h2>
        <span className="font-mono text-xs text-ink-muted">Click any image to enlarge</span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {images.map((img, i) => (
          <button
            key={img}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="group relative overflow-hidden rounded-xl border border-border-subtle bg-surface text-left transition hover:border-accent/50"
            aria-label={`Enlarge ${title} screenshot ${i + 1}`}
          >
            <img
              src={img}
              alt={`${title} screenshot ${i + 1}`}
              loading="lazy"
              className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 font-mono text-[11px] text-white opacity-90 transition group-hover:bg-accent group-hover:text-neutral-950">
              <Maximize2 className="h-3 w-3" />
              <span>Zoom</span>
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
              <p className="font-mono text-xs text-ink-muted">
                {title} · Screenshot {activeIndex + 1} of {images.length}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-bg hover:text-ink"
                aria-label="Close screenshot viewer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative bg-black">
              <img
                src={images[activeIndex]}
                alt={`${title} enlarged screenshot ${activeIndex + 1}`}
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white transition hover:bg-accent hover:text-neutral-950"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white transition hover:bg-accent hover:text-neutral-950"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
