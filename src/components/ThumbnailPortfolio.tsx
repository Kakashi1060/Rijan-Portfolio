import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ThumbnailDesign } from '../data/portfolioData';

interface ThumbnailPortfolioProps {
  thumbnails: ThumbnailDesign[];
}

const STYLE_LABELS = [
  'High-Contrast Finance Hook',
  'Documentary Storytelling Frame',
  'Gaming & Tech Concept',
  'Editorial Creator Portrait',
  'Bold Typography & Depth',
  'Cinematic Reaction Frame',
  'Minimalist Product Spotlight',
  'High-CTR Mystery Hook',
  'Dynamic Action Composition',
  'Clean Tech Breakdown',
  'Story-Driven Visual Hook',
  'Dramatic Lighting Study',
  'Creator Brand Identity',
  'Editorial Contrast Frame',
];

function getThumbnailLabel(title: string, idx: number): string {
  if (!title.startsWith('Thumbnail Design')) return title;
  return STYLE_LABELS[idx % STYLE_LABELS.length];
}

export function ThumbnailPortfolio({ thumbnails }: ThumbnailPortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(thumbnails.map((t) => t.category)));
    return ['All', ...unique];
  }, [thumbnails]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return thumbnails;
    return thumbnails.filter((t) => t.category === selectedCategory);
  }, [thumbnails, selectedCategory]);

  const activeThumb = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="thumbnails" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">
              Thumbnail Design Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-5xl">
              Visual <span className="text-[#E5A93C]">Thumbnails</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 lg:flex-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`whitespace-nowrap px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                  selectedCategory === cat
                    ? 'bg-[#E5A93C] text-[#080808]'
                    : 'border border-white/15 text-[#9A958B] hover:border-[#E5A93C]/60 hover:text-[#F5F2EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Gallery preserving aspect ratios */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((thumb, idx) => (
            <div
              key={thumb.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative cursor-pointer overflow-hidden border border-white/[0.08] bg-[#0D0D0D] transition hover:border-[#E5A93C]/60"
            >
              <div className="aspect-video w-full overflow-hidden bg-black">
                <img
                  src={thumb.imageUrl}
                  alt={thumb.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93C]">
                    {thumb.category}
                  </p>
                  <h3 className="font-display text-sm font-bold uppercase text-[#F5F2EB]">
                    {getThumbnailLabel(thumb.title, idx)}
                  </h3>
                </div>
                <Maximize2 className="h-4 w-4 text-[#9A958B] transition group-hover:text-[#E5A93C]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeThumb && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeThumb.title}
        >
          <div
            className="relative w-full max-w-5xl border border-white/15 bg-[#0B0B0B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93C]">
                  {activeThumb.category}
                </p>
                <h3 className="font-display text-base font-bold uppercase text-[#F5F2EB]">
                  {getThumbnailLabel(activeThumb.title, lightboxIndex)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#F5F2EB] transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[75vh] items-center justify-center bg-black p-4">
              <img
                src={activeThumb.imageUrl}
                alt={activeThumb.title}
                className="max-h-[68vh] w-auto object-contain"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/70 text-white transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                    aria-label="Previous thumbnail"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/70 text-white transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                    aria-label="Next thumbnail"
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
