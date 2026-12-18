import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'hero', num: '01', label: 'Hero Portal' },
  { id: 'story', num: '02', label: 'Boardroom to Farm' },
  { id: 'agritech', num: '03', label: '3D Cleanroom' },
  { id: 'sustainability', num: '04', label: 'SoilRaja Loop' },
  { id: 'media', num: '05', label: 'National Media' },
  { id: 'contact', num: '06', label: 'Nagawala, Mysuru' },
];

export const ScrollProgressHud: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [percent, setPercent] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setPercent(Math.round(v * 100));
      const idx = Math.min(CHAPTERS.length - 1, Math.floor(v * CHAPTERS.length));
      setActiveIdx(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed bottom-3 sm:bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 rounded-full border border-[#e7bd74]/35 bg-[#06130c]/90 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        {/* Chapter Quick Dots */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className={`shrink-0 rounded-full px-2.5 py-1.5 sm:py-1 font-mono-tech text-[10px] transition cursor-pointer ${
                activeIdx === idx
                  ? 'bg-gradient-to-r from-[#1e6b3b] to-[#2ea45b] text-white ring-1 ring-[#e7bd74]/60'
                  : 'text-emerald-200/70 hover:text-[#e7bd74]'
              }`}
            >
              <span className="font-bold">{ch.num}</span>
              <span className="hidden md:inline ml-1">{ch.label}</span>
            </button>
          ))}
        </div>

        {/* Video-matched Scrub Progress Meter (Frame 00:04 Bottom-Right) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:block h-1.5 w-24 overflow-hidden rounded-full bg-emerald-950">
            <motion.div
              style={{ scaleX: smoothScaleX, transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#34c26b] via-[#e7bd74] to-[#fff2cc]"
            />
          </div>
          <span className="font-mono-tech text-[11px] font-bold text-[#e7bd74] w-9 text-right">
            {percent}%
          </span>
        </div>
      </div>
    </div>
  );
};
