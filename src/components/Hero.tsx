import { ArrowDown, ArrowRight, Camera, Mail, Play } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-12 lg:pb-32 lg:pt-16">
      {/* Ambient golden glows matching blueprint */}
      <div className="ambient-glow absolute -top-20 right-1/4 h-[460px] w-[460px] rounded-full" />
      <div className="ambient-glow absolute bottom-10 -left-24 h-[380px] w-[380px] rounded-full opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Editorial Display Typography & Intro */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-[#9A958B]">
              <a
                href="https://www.instagram.com/rijantamang_1/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#E5A93C]"
                aria-label="Rijan Tamang Instagram"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <span className="h-3 w-px bg-white/15" />
              <a
                href="mailto:rijantamang306@gmail.com"
                className="inline-flex items-center gap-1.5 transition hover:text-[#E5A93C]"
                aria-label="Email Rijan Tamang"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.5rem]">
              <span className="block text-[#F5F2EB]">Video Editor</span>
              <span className="block text-outline mt-1">Motion Artist</span>
            </h1>

            <p className="mt-5 font-editorial text-xl italic text-[#E5A93C] sm:text-2xl">
              Rijan Tamang — Video Editor · Thumbnail Designer · Motion Graphics Artist
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9A958B] sm:text-base">
              Crafting visual experiences through creativity, storytelling and motion. Helping brands, creators,
              and businesses turn ideas into memorable visual stories.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 bg-[#E5A93C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition hover:bg-[#F2C94C]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#showreel"
                className="inline-flex items-center gap-2.5 border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Watch Showreel</span>
              </a>
            </div>

            <div className="mt-6 inline-flex items-center gap-2.5 border border-white/10 bg-[#0D0D0D] px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#9A958B]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Available for projects · 24–48 hr reply time</span>
            </div>
          </div>

          {/* Right: Rijan Tamang Real Portrait with Luxury Editorial Framing */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[380px]">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#101010]">
                <img
                  src="/images/rijan-portrait.jpg"
                  alt="Rijan Tamang — Video Editor, Thumbnail Designer and Motion Graphics Artist"
                  className="h-full w-full object-cover object-top brightness-95 contrast-105 saturate-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#E5A93C]/12 via-transparent to-transparent mix-blend-overlay" />
              </div>

              {/* Circular rotating scroll badge */}
              <a
                href="#about"
                aria-label="Scroll to About section"
                className="absolute bottom-4 right-4 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-[#0B0B0B]/90 backdrop-blur-md transition hover:border-[#E5A93C]"
              >
                <span className="animate-spin-slow text-[9px] uppercase tracking-[0.28em] text-[#9A958B]">
                  Explore · Work ·
                </span>
                <ArrowDown className="absolute h-4 w-4 text-[#E5A93C]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
