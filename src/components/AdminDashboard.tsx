import { useState, type FormEvent } from 'react';
import { Plus, Star, Trash2, X } from 'lucide-react';
import type { ThumbnailDesign, VideoProject } from '../data/portfolioData';

interface AdminDashboardProps {
  videos: VideoProject[];
  thumbnails: ThumbnailDesign[];
  onUpdateVideos: (videos: VideoProject[]) => void;
  onUpdateThumbnails: (thumbnails: ThumbnailDesign[]) => void;
  onClose: () => void;
}

export function AdminDashboard({
  videos,
  thumbnails,
  onUpdateVideos,
  onUpdateThumbnails,
  onClose,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<'videos' | 'thumbnails'>('videos');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Commercial Edit');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const trimmedUrl = newUrl.trim();
    if (!newTitle.trim() || !trimmedUrl) return;
    if (!/^(https?:\/\/|\/)/i.test(trimmedUrl)) {
      return;
    }

    if (tab === 'videos') {
      const item: VideoProject = {
        id: `video-custom-${Date.now()}`,
        title: newTitle.trim(),
        sourceFilename: 'custom-link',
        videoUrl: newUrl.trim(),
        category: newCategory.trim() || 'Commercial Edit',
        description: newDesc.trim() || 'Custom video project.',
        featured: false,
        fileSizeBytes: 0,
      };
      onUpdateVideos([item, ...videos]);
    } else {
      const item: ThumbnailDesign = {
        id: `thumb-custom-${Date.now()}`,
        title: newTitle.trim(),
        sourceFilename: 'custom-image',
        imageUrl: newUrl.trim(),
        category: newCategory.trim() || 'YouTube',
        featured: false,
      };
      onUpdateThumbnails([item, ...thumbnails]);
    }

    setNewTitle('');
    setNewUrl('');
    setNewDesc('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Admin Dashboard"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col border border-white/15 bg-[#0B0B0B]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93C]">
              Project Management
            </p>
            <h2 className="font-display text-lg font-bold uppercase text-[#F5F2EB]">
              Portfolio Admin Dashboard
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#F5F2EB] hover:border-[#E5A93C] hover:text-[#E5A93C]"
            aria-label="Close Admin Dashboard"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/10 px-6 py-3">
          <button
            type="button"
            onClick={() => setTab('videos')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] ${
              tab === 'videos' ? 'bg-[#E5A93C] text-[#080808]' : 'text-[#9A958B] hover:text-white'
            }`}
          >
            Videos ({videos.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('thumbnails')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] ${
              tab === 'thumbnails' ? 'bg-[#E5A93C] text-[#080808]' : 'text-[#9A958B] hover:text-white'
            }`}
          >
            Thumbnails ({thumbnails.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Add Form */}
          <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 border border-white/10 bg-[#080808] p-4 sm:grid-cols-4">
            <input
              type="text"
              placeholder="Project Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="border border-white/15 bg-[#0D0D0D] px-3 py-2 text-xs text-white focus:border-[#E5A93C] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="border border-white/15 bg-[#0D0D0D] px-3 py-2 text-xs text-white focus:border-[#E5A93C] focus:outline-none"
            />
            <input
              type="text"
              placeholder={tab === 'videos' ? 'Video URL (/media/videos/...)' : 'Image URL (/media/thumbnails/...)'}
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="border border-white/15 bg-[#0D0D0D] px-3 py-2 text-xs text-white focus:border-[#E5A93C] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#E5A93C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] hover:bg-[#F2C94C]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add {tab === 'videos' ? 'Video' : 'Thumbnail'}</span>
            </button>
          </form>

          {/* List */}
          <div className="space-y-2">
            {tab === 'videos'
              ? videos.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between border border-white/10 bg-[#0D0D0D] px-4 py-3 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#F5F2EB]">{v.title}</span>
                      <span className="ml-3 text-[#9A958B]">({v.category})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateVideos(
                            videos.map((item) =>
                              item.id === v.id ? { ...item, featured: !item.featured } : item
                            )
                          )
                        }
                        className={`p-1 ${v.featured ? 'text-[#E5A93C]' : 'text-[#9A958B]'}`}
                        title="Toggle Featured"
                      >
                        <Star className="h-4 w-4 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateVideos(videos.filter((item) => item.id !== v.id))}
                        className="p-1 text-red-400 hover:text-red-300"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              : thumbnails.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between border border-white/10 bg-[#0D0D0D] px-4 py-3 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#F5F2EB]">{t.title}</span>
                      <span className="ml-3 text-[#9A958B]">({t.category})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpdateThumbnails(thumbnails.filter((item) => item.id !== t.id))}
                      className="p-1 text-red-400 hover:text-red-300"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
}
