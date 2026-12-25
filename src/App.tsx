import { useEffect, useState } from 'react';
import {
  INITIAL_THUMBNAILS,
  INITIAL_VIDEOS,
  type ThumbnailDesign,
  type VideoProject,
} from './data/portfolioData';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndServices } from './components/AboutAndServices';
import { VideoPortfolio } from './components/VideoPortfolio';
import { ThumbnailPortfolio } from './components/ThumbnailPortfolio';
import { ShowreelAndContact } from './components/ShowreelAndContact';
import { AdminDashboard } from './components/AdminDashboard';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('rijan_intro_seen');
  });

  const [videos, setVideos] = useState<VideoProject[]>(() => {
    const saved = localStorage.getItem('rijan_videos_v1');
    if (saved) {
      try {
        return JSON.parse(saved) as VideoProject[];
      } catch {
        return INITIAL_VIDEOS;
      }
    }
    return INITIAL_VIDEOS;
  });

  const [thumbnails, setThumbnails] = useState<ThumbnailDesign[]>(() => {
    const saved = localStorage.getItem('rijan_thumbnails_v1');
    if (saved) {
      try {
        return JSON.parse(saved) as ThumbnailDesign[];
      } catch {
        return INITIAL_THUMBNAILS;
      }
    }
    return INITIAL_THUMBNAILS;
  });

  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('rijan_videos_v1', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('rijan_thumbnails_v1', JSON.stringify(thumbnails));
  }, [thumbnails]);

  const scrollToSection = (id: string) => {
    setShowIntro(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F2EB]">
      {showIntro && (
        <CinematicIntro
          onComplete={() => setShowIntro(false)}
          onExplore={() => scrollToSection('work')}
          onShowreel={() => scrollToSection('showreel')}
        />
      )}

      <Navbar />

      <main>
        <Hero />
        <AboutAndServices videoCount={videos.length} thumbnailCount={thumbnails.length} />
        <VideoPortfolio videos={videos} />
        <ThumbnailPortfolio thumbnails={thumbnails} />
        <ShowreelAndContact
          featuredVideoUrl={videos[0]?.videoUrl}
          onOpenAdmin={() => setAdminOpen(true)}
        />
      </main>

      {adminOpen && (
        <AdminDashboard
          videos={videos}
          thumbnails={thumbnails}
          onUpdateVideos={setVideos}
          onUpdateThumbnails={setThumbnails}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
