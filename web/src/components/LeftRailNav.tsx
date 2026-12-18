import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, BookOpen, Cpu, Recycle, Tv, MapPin } from 'lucide-react';

const RAIL_CHAPTERS = [
  { id: 'hero', label: '01 · Home Portal', icon: Home },
  { id: 'story', label: '02 · Story & Founders', icon: BookOpen },
  { id: 'agritech', label: '03 · 3D Cleanroom', icon: Cpu },
  { id: 'sustainability', label: '04 · SoilRaja Loop', icon: Recycle },
  { id: 'media', label: '05 · National Media', icon: Tv },
  { id: 'contact', label: '06 · Visit & Order', icon: MapPin },
];

export const LeftRailNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleJump = (id: string) => {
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
    <aside
      aria-label="Quick Chapter Rail"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-[#e7bd74]/25 bg-[#06130c]/80 p-2 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.55)] xl:flex"
    >
      {RAIL_CHAPTERS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleJump(item.id)}
            title={item.label}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full text-emerald-200/75 transition-all duration-300 hover:bg-[#1e6b3b]/40 hover:text-[#e7bd74] cursor-pointer"
          >
            <Icon className="h-4 w-4" />
            <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-lg border border-[#e7bd74]/30 bg-[#07150d]/95 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
              {item.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
};
