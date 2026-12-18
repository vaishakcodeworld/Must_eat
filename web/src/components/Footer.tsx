import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react';
import { MUSTEAT_DATA } from '../data/musteatData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#e7bd74]/20 bg-[#040c08]/95 pt-14 pb-24 text-sm text-emerald-100/75">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={MUSTEAT_DATA.brand.logoUrl}
                alt="MustEat Button Mushroom Logo"
                className="h-14 w-14 rounded-2xl bg-white p-1 object-contain"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-white">MustEat™</h3>
                <p className="text-xs text-emerald-300">The Pride of Mysuru</p>
              </div>
            </div>
            <p className="leading-relaxed text-emerald-100/70">
              Mysuru&apos;s first world-class, dedicated white button mushroom cultivation unit —
              uniting pharmaceutical-grade hygiene, climate-controlled agri-tech, and SoilRaja
              circular sustainability.
            </p>
          </div>

          {/* 6 Pages Navigation */}
          <div>
            <h4 className="mb-4 font-mono-tech text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Explore Pages
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-white transition">
                  01 · Home & Overview
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-white transition">
                  02 · Boardroom to Farm & Founders
                </Link>
              </li>
              <li>
                <Link to="/agritech" className="hover:text-white transition">
                  03 · 3D Agri-Tech & Yield Science
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="hover:text-white transition">
                  04 · SoilRaja & Community Impact
                </Link>
              </li>
              <li>
                <Link to="/media" className="hover:text-white transition">
                  05 · Media, Doordarshan & Video
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  06 · Wholesale, Retail & Farm Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Location & Hours */}
          <div className="space-y-3">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Farm & Pickup Address
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{MUSTEAT_DATA.contact.address}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{MUSTEAT_DATA.contact.hours}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
              <a href={MUSTEAT_DATA.contact.phoneHref} className="hover:text-white">
                {MUSTEAT_DATA.contact.phoneDisplay} (Phone & WhatsApp)
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
              <a href={`mailto:${MUSTEAT_DATA.contact.email}`} className="hover:text-white">
                {MUSTEAT_DATA.contact.email}
              </a>
            </div>
          </div>

          {/* Official Channels */}
          <div className="space-y-3">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Official Directory
            </h4>
            <ul className="space-y-2.5">
              {MUSTEAT_DATA.media.directory.map((item) => (
                <li key={item.platform}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-100/80 hover:text-emerald-300 transition"
                  >
                    <span>
                      {item.platform}: {item.handle}
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={MUSTEAT_DATA.media.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition"
                >
                  <span>Featured YouTube Video</span>
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>
              </li>
            </ul>
            <p className="pt-2 text-xs text-emerald-200/60">
              Languages Spoken: {MUSTEAT_DATA.contact.languages.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-emerald-500/15 pt-6 text-xs text-emerald-200/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} MustEat™ Button Mushroom · Nagawala, Ilavala Hobli,
            Mysuru, Karnataka
          </p>
          <p>Founded by NM Nandish Kumar (CMD) & Dr. M. Natesh · Tech Partner: Advert Designs Pvt Ltd</p>
        </div>
      </div>
    </footer>
  );
};
