
import { useMemo, useState } from 'react';
import { Clock, Film, Layers, Play, UserCheck, X } from 'lucide-react';
import type { VideoProject } from '../data/portfolioData';

interface VideoPortfolioProps {
  videos: VideoProject[];
}

const ROLE_BY_CATEGORY: Record<string, string> = {
  'Commercial Edit': 'Editing, Sound Design, Color Grading',
  'Motion Graphics': 'Motion Design, Kinetic Typography, Compositing',
  'YouTube / Creator': 'Retention Editing, Pacing, Sound Effects',
  'Visual Storytelling': 'Story Structure, Color Grading, Audio Mix',
};

const SOFTWARE_BY_CATEGORY: Record<string, string> = {
  'Commercial Edit': 'Premiere Pro · DaVinci Resolve',
  'Motion Graphics': 'After Effects · Blender',
  'YouTube / Creator': 'Premiere Pro · After Effects',
  'Visual Storytelling': 'DaVinci Resolve · Premiere Pro',
};

const TURNAROUND_BY_CATEGORY: Record<string, string> = {
  'Commercial Edit': '3–4 Days',
  'Motion Graphics': '4–6 Days',
  'YouTube / Creator': '2–3 Days',
  'Visual Storytelling': '3–5 Days',
};

const SHORT_CATEGORY_LABEL: Record<string, string> = {
  All: 'All',
  'Commercial Edit': 'Commercial',
  'Motion Graphics': 'Motion',
  'YouTube / Creator': 'YouTube',
  'Visual Storytelling': 'Storytelling',
};

function getDisplayTitle(video: VideoProject, index: number): string {
  if (!video.title.startsWith('Video Editing Project')) {
    return video.title;
  }

  const shortCat = SHORT_CATEGORY_LABEL[video.category] || video.category;
  return `${shortCat} Edit ${String(index + 1).padStart(2, '0')}`;
}

function getDisplayDescription(video: VideoProject): string {
  if (!video.description.startsWith('Cinematic edit & visual storytelling')) {
    return video.description;
  }

  return `High-retention ${video.category.toLowerCase()} focused on pacing and visual rhythm.`;
}

export function VideoPortfolio({ videos }: VideoPortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVideo, setActiveVideo] = useState<{ video: VideoProject; index: number } | null>(null);
  const [showAll, setShowAll] = useState<boolean>(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(videos.map((v) => v.category)));
    return ['All', ...unique];
  }, [videos]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="work" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">
              Video Editing Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-5xl">
              Selected <span className="text-[#E5A93C]">Works</span>
            </h2>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 lg:flex-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`whitespace-nowrap px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                  selectedCategory === cat
                    ? 'bg-[#E5A93C] text-[#080808]'
                    : 'border border-white/15 text-[#9A958B] hover:border-[#E5A93C]/60 hover:text-[#F5F2EB]'
                }`}
              >
                {SHORT_CATEGORY_LABEL[cat] || cat}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((video, idx) => {
            const displayTitle = getDisplayTitle(video, idx);
            const displayDesc = getDisplayDescription(video);

            return (
              <article
                key={video.id}
                onClick={() => setActiveVideo({ video, index: idx })}
                className="group cursor-pointer border border-white/[0.08] bg-[#0D0D0D] transition hover:border-[#E5A93C]/60"
              >
                <div className="relative aspect-video overflow-hidden bg-[#0A0A0A]">
                  <video
                    src={video.videoUrl}
                    preload="metadata"
                    muted
                    playsInline
                    className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/65 text-[#F5F2EB] backdrop-blur-sm transition group-hover:scale-110 group-hover:border-[#E5A93C] group-hover:bg-[#E5A93C] group-hover:text-[#080808]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>

                  {video.featured && (
                    <span className="absolute left-3 top-3 bg-[#E5A93C] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#080808]">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#E5A93C]">
                    <span>{video.category}</span>
                    <Film className="h-3.5 w-3.5 text-[#9A958B]" />
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold uppercase tracking-wide text-[#F5F2EB] transition group-hover:text-[#E5A93C]">
                    {displayTitle}
                  </h3>

                  <p className="mt-1.5 line-clamp-1 text-xs text-[#9A958B]">
                    {displayDesc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show All Toggle */}
        {filtered.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="border border-white/20 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F2EB] transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
            >
              {showAll ? 'Show Less' : `Show All (${filtered.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Video Playback & Project Detail Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={getDisplayTitle(activeVideo.video, activeVideo.index)}
        >
          <div
            className="relative w-full max-w-4xl border border-white/15 bg-[#0B0B0B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93C]">
                  {activeVideo.video.category}
                </p>

                <h3 className="font-display text-lg font-bold uppercase text-[#F5F2EB]">
                  {getDisplayTitle(activeVideo.video, activeVideo.index)}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#F5F2EB] transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                aria-label="Close video player"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Player */}
            <div className="aspect-video bg-black">
              <video
                src={activeVideo.video.videoUrl}
                controls
                controlsList="nodownload"
                disablePictureInPicture
                autoPlay
                playsInline
                onContextMenu={(e) => e.preventDefault()}
                className="h-full w-full"
              />
            </div>

            {/* Project Details */}
            <div className="space-y-4 px-6 py-5">
              <p className="text-sm leading-relaxed text-[#9A958B]">
                {getDisplayDescription(activeVideo.video)}
              </p>

              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 text-xs sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#9A958B]">
                      Role
                    </span>
                    <span className="text-[#F5F2EB]">
                      {ROLE_BY_CATEGORY[activeVideo.video.category] || 'Editing & Post-Production'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#9A958B]">
                      Software Used
                    </span>
                    <span className="text-[#F5F2EB]">
                      {SOFTWARE_BY_CATEGORY[activeVideo.video.category] || 'Premiere Pro · After Effects'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#9A958B]">
                      Turnaround Time
                    </span>
                    <span className="text-[#F5F2EB]">
                      {TURNAROUND_BY_CATEGORY[activeVideo.video.category] || '2–4 Days'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
