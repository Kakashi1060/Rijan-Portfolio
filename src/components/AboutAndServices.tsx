import { ArrowRight, Film, Image, Layers, Sparkles } from 'lucide-react';

interface AboutAndServicesProps {
  videoCount: number;
  thumbnailCount: number;
}

const SERVICES = [
  {
    num: '01',
    title: 'Video Editing',
    turnaround: '2–5 Days',
    icon: Film,
    description:
      'Narrative pacing, rhythmic cuts, sound design, and cinematic color grading tailored for creators and brands.',
  },
  {
    num: '02',
    title: 'YouTube Thumbnail Design',
    turnaround: '24–48 Hrs',
    icon: Image,
    description:
      'High-CTR, visually arresting thumbnail compositions crafted to stop the scroll and communicate the story instantly.',
  },
  {
    num: '03',
    title: 'Motion Graphics',
    turnaround: '3–7 Days',
    icon: Layers,
    description:
      'Custom typography, kinetic titles, lower thirds, and seamless visual effects that elevate production value.',
  },
  {
    num: '04',
    title: 'Visual Storytelling',
    turnaround: 'Custom Scope',
    icon: Sparkles,
    description:
      'End-to-end creative direction that transforms raw footage and ideas into cohesive, memorable visual experiences.',
  },
];

const TOOLS = [
  'Adobe Premiere Pro',
  'Adobe After Effects',
  'DaVinci Resolve',
  'Blender',
  'Photoshop',
  'CapCut',
];

export function AboutAndServices({ videoCount, thumbnailCount }: AboutAndServicesProps) {
  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-10 text-xs uppercase tracking-[0.28em] text-[#9A958B]">About Me</p>

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Stats Column */}
            <div className="flex flex-row justify-between gap-6 border-b border-white/10 pb-10 lg:col-span-4 lg:flex-col lg:justify-start lg:gap-10 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
              <div>
                <div className="font-display text-5xl font-bold text-[#F5F2EB] lg:text-6xl">
                  {String(videoCount).padStart(2, '0')}
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#9A958B]">
                  Video Projects
                </div>
              </div>
              <div>
                <div className="font-display text-5xl font-bold text-[#F5F2EB] lg:text-6xl">
                  {String(thumbnailCount).padStart(2, '0')}
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#9A958B]">
                  Thumbnail Designs
                </div>
              </div>
              <div>
                <div className="font-display text-5xl font-bold text-[#E5A93C] lg:text-6xl">04</div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#9A958B]">
                  Core Disciplines
                </div>
              </div>
            </div>

            {/* Right Editorial Bio Column */}
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#F5F2EB] sm:text-4xl lg:text-5xl">
                Transforming Your Ideas Into{' '}
                <span className="text-[#E5A93C]">Visual Reality</span>
              </h2>

              <div className="mt-8 space-y-4 text-sm leading-relaxed text-[#9A958B] sm:text-base">
                <p>
                  Hi, I&apos;m <span className="font-medium text-[#F5F2EB]">Rijan Tamang</span>, a passionate
                  Video Editor, Thumbnail Designer, and Motion Graphics Artist.
                </p>
                <p>
                  I specialize in creating engaging video content, eye-catching YouTube thumbnails, and
                  creative motion graphics that help brands, creators, and businesses communicate their
                  stories effectively.
                </p>
                <p>
                  I believe great editing is more than just cutting clips together — it&apos;s about
                  storytelling, creativity, and capturing the audience&apos;s attention.
                </p>
                <p>
                  I&apos;m always learning new techniques, improving my creative skills, and exploring fresh
                  ideas to deliver better results. Let&apos;s turn your ideas into something creative and
                  memorable.
                </p>
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 border-b border-[#E5A93C] pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F2EB] transition hover:text-[#E5A93C]"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E5A93C]" />
              </a>

              {/* Tools & Software Strip */}
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#9A958B]">
                  Tools &amp; Software
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {TOOLS.map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/10 bg-[#0D0D0D] px-3.5 py-2 text-xs font-medium tracking-wide text-[#F5F2EB]/80 transition hover:border-[#E5A93C]/50 hover:text-[#F5F2EB]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">What I Do</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-4xl">
                Services
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.num}
                  className="group border-t border-white/10 pt-6 transition hover:border-[#E5A93C]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-[#F5F2EB]/25 transition group-hover:text-[#E5A93C]">
                      {service.num}
                    </span>
                    <Icon className="h-5 w-5 text-[#9A958B] transition group-hover:text-[#E5A93C]" />
                  </div>
                  <h3 className="mt-6 font-display text-base font-bold uppercase tracking-wider text-[#F5F2EB]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9A958B]">{service.description}</p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-[#E5A93C]/85">
                    Typical Turnaround: {service.turnaround}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
