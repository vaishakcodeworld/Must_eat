import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PhoneCall, MapPin } from 'lucide-react';
import { MUSTEAT_DATA } from '../data/musteatData';

const CHAPTER_NAV = [
  { id: 'hero', label: 'Home' },
  { id: 'story', label: 'Story & Founders' },
  { id: 'agritech', label: 'Agri-Tech' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'media', label: 'Media' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleJump = (id: string) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7bd74]/20 bg-[#06110b]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleJump('hero')}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-[#e7bd74]/70 shadow-[0_0_20px_rgba(30,107,59,0.5)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={MUSTEAT_DATA.brand.logoUrl}
              alt="MustEat Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                MustEat™
              </span>
              <span className="hidden rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/30 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#e7bd74] sm:inline-block">
                Mysuru
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-emerald-300/85">
              The Pride of Mysuru
            </p>
          </div>
        </button>

        {/* Desktop Smooth-Scroll Chapter Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {CHAPTER_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className="rounded-full px-4 py-2 text-sm font-medium text-emerald-100/80 transition-all duration-200 hover:bg-[#1e6b3b]/30 hover:text-[#f8e1b0] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => handleJump('contact')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e7bd74]/35 bg-[#0b2114]/80 px-3.5 py-2 text-xs font-medium text-[#f5dfb3] hover:border-[#e7bd74]/70 transition cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-[#e7bd74]" />
            <span>Nagawala</span>
          </button>
          <a
            href={MUSTEAT_DATA.contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#2ea45b] px-4 py-2 text-xs font-semibold text-white ring-1 ring-[#e7bd74]/40 shadow-lg shadow-emerald-950/60 transition hover:brightness-110"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>{MUSTEAT_DATA.contact.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-xl border border-[#e7bd74]/35 bg-emerald-950/50 p-2 text-emerald-100 lg:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#e7bd74]/20 bg-[#07160e] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {CHAPTER_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className="rounded-xl px-4 py-2.5 text-left text-sm font-medium text-emerald-100/85 hover:bg-emerald-500/15"
              >
                {item.label}
              </button>
            ))}
            <a
              href={MUSTEAT_DATA.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1e6b3b] to-[#2ea45b] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <PhoneCall className="h-4 w-4" />
              WhatsApp: {MUSTEAT_DATA.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
