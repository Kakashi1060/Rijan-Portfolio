import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
  onExplore: () => void;
  onShowreel: () => void;
}

const SHOT3_STAMPS = [
  { label: 'CUT.', sub: 'TIMELINE_SCRUB // 00:06:14' },
  { label: 'FRAME.', sub: 'LAYER_MASK // COLOR_WHEELS' },
  { label: 'MOVE.', sub: 'BEZIER_KEYFRAME // 120FPS' },
];

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [shot, setShot] = useState<1 | 2 | 3 | 4>(1);
  const [stampIdx, setStampIdx] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      sessionStorage.setItem('rijan_intro_seen', '1');
      onComplete();
      return;
    }

    // Shot 1: 0:00 - 0:03
    // Shot 2: 0:03 - 0:06
    const tShot2 = window.setTimeout(() => setShot(2), 3000);
    // Shot 3: 0:06 - 0:10 (with fast match-cut stamps)
    const tShot3 = window.setTimeout(() => {
      setShot(3);
      setStampIdx(0);
    }, 6000);
    const tStamp2 = window.setTimeout(() => setStampIdx(1), 7300);
    const tStamp3 = window.setTimeout(() => setStampIdx(2), 8600);
    // Shot 4: 0:10 - 0:13
    const tShot4 = window.setTimeout(() => setShot(4), 10000);
    // Exit at 13s
    const tExit = window.setTimeout(() => {
      setExiting(true);
      window.setTimeout(() => {
        sessionStorage.setItem('rijan_intro_seen', '1');
        onComplete();
      }, 600);
    }, 12600);

    return () => {
      clearTimeout(tShot2);
      clearTimeout(tShot3);
      clearTimeout(tStamp2);
      clearTimeout(tStamp3);
      clearTimeout(tShot4);
      clearTimeout(tExit);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    sessionStorage.setItem('rijan_intro_seen', '1');
    window.setTimeout(onComplete, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0A0A0A] transition-opacity duration-600 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-label="Cinematic character introduction"
    >
      {/* Subtle 35mm film grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-30 opacity-[0.045]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Skip Intro */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 top-6 z-40 inline-flex items-center gap-2 border border-white/15 bg-black/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 backdrop-blur-md transition hover:border-[#F5A623] hover:text-[#F5A623]"
      >
        <span>Skip Intro</span>
        <X className="h-3.5 w-3.5" />
      </button>

      {/* 16:9 Widescreen Stage */}
      <div className="relative aspect-video w-full max-w-6xl overflow-hidden bg-[#0A0A0A] px-6">
        {/* SHOT 1 (0:00–0:03): Timeline Init */}
        {shot === 1 && (
          <div className="flex h-full w-full flex-col items-center justify-center">
            <div className="h-[2px] w-full max-w-xl origin-left bg-[#F5A623] shadow-[0_0_20px_rgba(245,166,35,0.7)] transition-transform duration-1000" />
            <p className="mt-4 font-mono text-xs tracking-[0.3em] text-[#F5A623]">
              TIMELINE_INIT // 24FPS
            </p>
          </div>
        )}

        {/* SHOT 2 (0:03–0:06): Text-Behind-Subject Reveal */}
        {shot === 2 && (
          <div className="relative flex h-full w-full items-center justify-center">
            {/* Warm amber rim glow */}
            <div className="ambient-glow absolute h-[420px] w-[420px] rounded-full opacity-80" />

            {/* Text behind subject */}
            <div className="pointer-events-none absolute inset-x-0 z-10 flex flex-col items-center justify-center select-none">
              <span className="font-display text-[16vw] font-extrabold uppercase leading-none tracking-tighter text-white sm:text-[130px] lg:text-[160px]">
                RIJAN
              </span>
              <span className="text-outline translate-x-6 font-display text-[14vw] font-extrabold uppercase leading-none tracking-tight sm:text-[110px] lg:text-[140px]">
                TAMANG
              </span>
            </div>

            {/* Subject Portrait */}
            <div className="relative z-20 h-[82%] aspect-[4/5] overflow-hidden">
              <img
                src="/images/rijan-portrait.jpg"
                alt="Rijan Tamang"
                className="h-full w-full object-cover object-top brightness-95 contrast-110 animate-cinematic-push"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
            </div>
          </div>
        )}

        {/* SHOT 3 (0:06–0:10): Fast Match Cuts & Kinetic Stamps */}
        {shot === 3 && (
          <div className="relative flex h-full w-full flex-col items-center justify-center border border-[#F5A623]/20 bg-[#0D0D0D]">
            {/* Abstract Timeline / Curve / Color Wheel Visuals */}
            <div className="absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-white/10" />
            <div className="absolute inset-x-16 top-1/2 flex -translate-y-1/2 justify-between">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
            </div>

            <div className="relative z-10 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#F5A623]">
                {SHOT3_STAMPS[stampIdx].sub}
              </p>
              <h2 className="mt-2 font-display text-6xl font-extrabold uppercase tracking-tight text-white sm:text-8xl">
                {SHOT3_STAMPS[stampIdx].label}
              </h2>
            </div>
          </div>
        )}

        {/* SHOT 4 (0:10–0:13): Smooth Pull-Back & Lower-Third Lockup */}
        {shot === 4 && (
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="relative h-[86%] aspect-[4/5] overflow-hidden border border-white/10">
              <img
                src="/images/rijan-portrait.jpg"
                alt="Rijan Tamang"
                className="h-full w-full object-cover object-top brightness-95 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
            </div>

            {/* Clean Lower-Third Lockup */}
            <div className="absolute bottom-8 left-8 z-20 border-l-2 border-[#F5A623] bg-[#0A0A0A]/85 px-5 py-3 backdrop-blur-md">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
                RIJAN TAMANG
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#F5A623]">
                Video Editor · Thumbnail Designer · Motion Graphics
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
