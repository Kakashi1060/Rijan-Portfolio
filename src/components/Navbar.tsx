import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Thumbnails', href: '#thumbnails' },
  { label: 'Showreel', href: '#showreel' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#080808]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5A93C]/50 text-[#E5A93C] transition group-hover:rotate-45">
            <span className="h-2 w-2 rounded-full bg-[#E5A93C]" />
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#F5F2EB]">
            Rijan Tamang
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#9A958B] transition hover:text-[#F5F2EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden bg-[#E5A93C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition hover:bg-[#F2C94C] sm:inline-block"
          >
            Get In Touch
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F5F2EB] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0B] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#F5F2EB]/85 transition hover:text-[#E5A93C]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block bg-[#E5A93C] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#080808]"
            >
              Get In Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
