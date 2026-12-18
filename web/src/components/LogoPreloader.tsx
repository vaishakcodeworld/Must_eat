import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MUSTEAT_DATA } from '../data/musteatData';

interface LogoPreloaderProps {
  onFinished?: () => void;
}

const DOORS = [
  { id: 0, dir: -1, delay: 0.0 },
  { id: 1, dir: -1, delay: 0.04 },
  { id: 2, dir: 1, delay: 0.08 },
  { id: 3, dir: 1, delay: 0.04 },
  { id: 4, dir: 1, delay: 0.0 },
];

export const LogoPreloader: React.FC<LogoPreloaderProps> = ({ onFinished }) => {
  const [phase, setPhase] = useState<'enter' | 'opening' | 'portal' | 'done'>('enter');

  useEffect(() => {
    // Strictly 1.4 seconds total (1400ms):
    // 0.00s - 0.52s: 5 gold-framed glass doors present & logo medallion shines into focus
    // 0.52s - 1.02s: 5 glass doors slide open smoothly
    // 1.02s - 1.40s: Circular gold portal opens straight into main 3D website
    const openTimer = window.setTimeout(() => setPhase('opening'), 520);
    const portalTimer = window.setTimeout(() => setPhase('portal'), 1020);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onFinished?.();
    }, 1400);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(portalTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinished]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#06110b] ${
            phase === 'portal' ? 'pointer-events-none' : ''
          }`}
          aria-label="Loading MustEat"
        >
          {/* Emerald & Gold Veined Marble Backdrop (matching video 00:00-00:02) */}
          <div
            className="absolute inset-0 opacity-90"
            style={{
              backgroundImage: `
                radial-gradient(circle at 50% 48%, rgba(30, 107, 59, 0.38) 0%, rgba(6, 17, 11, 0.96) 72%),
                linear-gradient(125deg, transparent 22%, rgba(231, 189, 116, 0.14) 22.6%, transparent 23.4%),
                linear-gradient(235deg, transparent 58%, rgba(231, 189, 116, 0.12) 58.6%, transparent 59.3%),
                linear-gradient(155deg, transparent 74%, rgba(52, 194, 107, 0.12) 74.5%, transparent 75.5%)
              `,
            }}
          />

          {/* Circular Emerald Medallion Pedestal Glow */}
          <motion.div
            animate={
              phase === 'portal'
                ? { scale: 6.5, opacity: 0 }
                : { scale: [0.92, 1.03, 1], opacity: 1 }
            }
            transition={{ duration: phase === 'portal' ? 0.36 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Swirling Golden Orbital Halo */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute h-52 w-52 rounded-full border border-dashed border-[#e7bd74]/55 shadow-[0_0_60px_rgba(231,189,116,0.28)] sm:h-76 sm:w-76"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
              className="absolute h-60 w-60 rounded-full border border-[#34c26b]/35 sm:h-92 sm:w-92"
            />

            {/* Logo-Only Circular 3D Medallion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.78, y: 16, rotateY: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1000 }}
              className="relative flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-white p-3 ring-4 ring-[#e7bd74]/80 shadow-[0_0_80px_rgba(30,107,59,0.75)] sm:h-56 sm:w-56"
            >
              <img
                src={MUSTEAT_DATA.brand.logoUrl}
                alt="MustEat"
                className="h-full w-full object-contain"
              />
              {/* Diagonal Gold/White Light Sweep */}
              <motion.div
                initial={{ x: '-140%' }}
                animate={{ x: '220%' }}
                transition={{ duration: 0.48, delay: 0.16, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-[#fff7df]/75 to-transparent"
              />
            </motion.div>
          </motion.div>

          {/* 5 Gold-Framed Frosted Glass Panels Sliding Open */}
          <div className="pointer-events-none absolute inset-0 z-20 grid grid-cols-5 gap-1.5 px-2 py-4 sm:gap-3 sm:px-8 sm:py-8">
            {DOORS.map((door) => (
              <motion.div
                key={door.id}
                initial={{ y: '0%', x: '0%', opacity: 0.94 }}
                animate={
                  phase === 'opening' || phase === 'portal'
                    ? {
                        x: door.id === 2 ? '0%' : `${door.dir * 135}%`,
                        y: door.id === 2 ? '-115%' : '0%',
                        opacity: 0,
                      }
                    : { x: '0%', y: '0%', opacity: 0.94 }
                }
                transition={{
                  duration: 0.4,
                  delay: phase === 'opening' || phase === 'portal' ? door.delay : 0,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="relative h-full w-full rounded-xl border border-[#e7bd74]/50 bg-gradient-to-b from-[#0b2315]/70 via-[#07160e]/55 to-[#0b2315]/75 backdrop-blur-md shadow-[inset_0_0_24px_rgba(231,189,116,0.12)]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e7bd74]/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e7bd74]/80 to-transparent" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
