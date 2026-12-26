import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Play,
  Quote,
  Send,
  Video,
} from 'lucide-react';
import { trackCTA } from '../utils/analytics';

// Toggle this flag to `false` to hide the Showreel section until your dedicated reel is uploaded.
const SHOW_SHOWREEL = true;

interface ShowreelAndContactProps {
  featuredVideoUrl?: string;
  onOpenAdmin: () => void;
}

const PACKAGES = [
  {
    name: 'Monthly Retainer',
    tag: 'Best for Creators',
    scope: 'Consistent weekly long-form edits, shorts repurposing, and matching high-CTR thumbnails.',
    turnaround: '48-Hr Priority',
  },
  {
    name: 'Single Launch Edit',
    tag: 'Brands & Campaigns',
    scope: 'High-impact commercial, product launch, or hero documentary edit with sound design & color.',
    turnaround: '3–5 Days',
  },
  {
    name: 'Thumbnail Pack',
    tag: 'CTR Optimization',
    scope: 'Batch of 4–8 custom-composited YouTube thumbnails with A/B title-hook variations.',
    turnaround: '24–48 Hours',
  },
];

const CLIENT_FEEDBACK = [
  {
    quote:
      '“Rijan transformed our raw footage into a sharp, high-retention story. His pacing and sound design elevated the entire channel.”',
    author: 'Aarav K.',
    role: 'YouTube Creator',
    projectType: 'Long-Form Video Edit',
  },
  {
    quote:
      '“Our click-through rate jumped noticeably after switching to Rijan’s thumbnails. Clean composition and reliable 24-hour turnaround.”',
    author: 'Maya S.',
    role: 'Digital Media Brand',
    projectType: 'Thumbnail Design & Motion',
  },
];

export function ShowreelAndContact({ featuredVideoUrl, onOpenAdmin }: ShowreelAndContactProps) {
  const [playingReel, setPlayingReel] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rijantamang306@gmail.com');
      setCopiedEmail(true);
      trackCTA('copy_email');
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API is unavailable
    }
  };

  const handleSelectPackage = (pkgName: string) => {
    setSubmitted(false);
    setMessage(`Hi Rijan, I'm interested in the ${pkgName} package. Here are my project details:\n\n`);
    trackCTA('select_package', { package: pkgName });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and project details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please provide at least 10 characters in your project details.');
      return;
    }

    setSubmitting(true);
    trackCTA('submit_contact_form');

    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }).toString();

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (!response.ok) {
        setError('Unable to send message right now. Please try again.');
        return;
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error: could not reach the form service. Please email rijantamang306@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 2026 SHOWREEL SECTION */}
      {SHOW_SHOWREEL && (
        <section id="showreel" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">Cinematic Reel</p>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-5xl">
                  2026 <span className="text-[#E5A93C]">Showreel</span>
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <span className="border border-white/15 bg-[#0D0D0D] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5A93C]">
                  Runtime · 01:15
                </span>
                {featuredVideoUrl && (
                  <a
                    href={featuredVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#9A958B] transition hover:text-[#E5A93C]"
                  >
                    <span>Direct Link</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="relative overflow-hidden border border-white/15 bg-[#0B0B0B]">
              {playingReel && featuredVideoUrl ? (
                <div className="aspect-video w-full">
                  <video
                    src={featuredVideoUrl}
                    poster="/images/rijan-portrait.jpg"
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full bg-black"
                  />
                </div>
              ) : (
                <div className="relative flex h-[320px] w-full flex-col items-center justify-center overflow-hidden p-6 text-center sm:h-[380px]">
                  <img
                    src="/images/rijan-portrait.jpg"
                    alt="Rijan Tamang 2026 Showreel Poster"
                    className="absolute inset-0 h-full w-full object-cover object-top opacity-25 brightness-75 contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/80" />
                  <button
                    type="button"
                    onClick={() => {
                      setPlayingReel(true);
                      trackCTA('play_showreel');
                    }}
                    className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#E5A93C] bg-[#E5A93C]/15 text-[#E5A93C] backdrop-blur-sm transition hover:scale-105 hover:bg-[#E5A93C] hover:text-[#080808]"
                    aria-label="Play 2026 Showreel"
                  >
                    <Play className="ml-1 h-8 w-8 fill-current" />
                  </button>
                  <p className="relative z-10 mt-6 font-editorial text-2xl italic text-[#F5F2EB]">
                    Rijan Tamang — 2026 Showreel
                  </p>
                  <p className="relative z-10 mt-2 text-xs uppercase tracking-[0.22em] text-[#9A958B]">
                    Pacing · Motion Graphics · Sound Design
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CLIENT FEEDBACK SECTION */}
      <section id="testimonials" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">Client Feedback</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-4xl">
              Creator <span className="text-[#E5A93C]">Results</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {CLIENT_FEEDBACK.map((item, idx) => (
              <blockquote
                key={idx}
                className="flex flex-col justify-between border border-white/10 bg-[#0D0D0D] p-7 sm:p-9"
              >
                <div>
                  <Quote className="h-6 w-6 text-[#E5A93C]/70" />
                  <p className="mt-5 font-editorial text-xl italic leading-relaxed text-[#F5F2EB]/90">
                    {item.quote}
                  </p>
                </div>
                <footer className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs">
                  <div>
                    <p className="font-semibold uppercase tracking-wider text-[#F5F2EB]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-[#9A958B]">{item.role}</p>
                  </div>
                  <span className="border border-[#E5A93C]/30 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#E5A93C]">
                    {item.projectType}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT PACKAGES */}
      <section className="border-t border-white/[0.08] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">How We Work</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-4xl">
              Engagement <span className="text-[#E5A93C]">Options</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="flex flex-col justify-between border border-white/10 bg-[#0D0D0D] p-6 transition hover:border-[#E5A93C]/60"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5A93C]">
                    {pkg.tag} · {pkg.turnaround}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold uppercase text-[#F5F2EB]">
                    {pkg.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9A958B]">{pkg.scope}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.name)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] transition hover:text-[#E5A93C]"
                >
                  <span>Inquire About {pkg.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E5A93C]" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="scroll-mt-20 border-t border-white/[0.08] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.28em] text-[#9A958B]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F2EB] sm:text-5xl">
                Let&apos;s Create <span className="text-[#E5A93C]">Together</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#9A958B]">
                Have a video project, YouTube channel, or brand story in mind? Reach out directly or
                send a message using the form.
              </p>

              <div className="mt-10 space-y-5 border-t border-white/10 pt-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <Mail className="h-4 w-4 text-[#E5A93C]" />
                    <a
                      href="mailto:rijantamang306@gmail.com"
                      className="text-sm text-[#F5F2EB] transition hover:text-[#E5A93C]"
                    >
                      rijantamang306@gmail.com
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-white/15 bg-[#0D0D0D] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#9A958B] transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <Camera className="h-4 w-4 text-[#E5A93C]" />
                  <a
                    href="https://www.instagram.com/rijantamang_1/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[#F5F2EB] transition hover:text-[#E5A93C]"
                  >
                    @rijantamang_1
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <MessageCircle className="h-4 w-4 text-[#E5A93C]" />
                  <a
                    href="https://wa.me/9779810206831"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[#F5F2EB] transition hover:text-[#E5A93C]"
                  >
                    WhatsApp: 9810206831
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Video className="h-4 w-4 text-[#9A958B]" />
                  <span className="text-sm text-[#9A958B]">YouTube — Coming Soon</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className="border border-white/10 bg-[#0D0D0D] p-6 sm:p-10"
              >
                <input type="hidden" name="form-name" value="contact" />
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle2 className="h-12 w-12 text-[#E5A93C]" />
                    <h3 className="mt-4 font-display text-xl font-bold uppercase text-[#F5F2EB]">
                      Message Received
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-[#9A958B]">
                      Thank you for reaching out. Rijan will get back to you within 24–48 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 border border-white/20 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F5F2EB] transition hover:border-[#E5A93C] hover:text-[#E5A93C]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {error && (
                      <div className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                        {error}
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-[#9A958B]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9A958B]/40 focus:border-[#E5A93C] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-[#9A958B]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9A958B]/40 focus:border-[#E5A93C] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-[#9A958B]"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your video, thumbnail, or motion graphics project, timeline, and budget..."
                        className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9A958B]/40 focus:border-[#E5A93C] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 bg-[#E5A93C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition hover:bg-[#F2C94C] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#9A958B] sm:flex-row lg:px-10">
          <div className="flex items-center gap-4">
            <p>© {new Date().getFullYear()} Rijan Tamang. All rights reserved.</p>
            <span className="text-white/15">|</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[11px] uppercase tracking-[0.16em] text-[#9A958B]/60 transition hover:text-[#E5A93C]"
            >
              Admin
            </button>
          </div>
          <p className="uppercase tracking-[0.2em]">
            Video Editor · Thumbnail Designer · Motion Graphics Artist
          </p>
        </div>
      </footer>
    </>
  );
}
