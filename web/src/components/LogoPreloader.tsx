import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MUSTEAT_DATA } from '../data/musteatData';

interface LogoPreloaderProps {
  onFinished?: () => void;
}

const DOORS = [
  { id: 0, dir: -1, delay: 0.0 },
  { id: 1, dir: -1, delay: 0.1 },
  { id: 2, dir: 1, delay: 0.2 },
  { id: 3, dir: 1, delay: 0.1 },
  { id: 4, dir: 1, delay: 0.0 },
];

export const LogoPreloader: React.FC<LogoPreloaderProps> = ({ onFinished }) => {
  const [phase, setPhase] = useState<'enter' | 'opening' | 'portal' | 'done'>('enter');

  useEffect(() => {
    // Strictly under 4 seconds total (~3.45s):
    // 0.00s - 1.55s: 5 gold-framed glass doors present & logo medallion slides/glows into focus
    // 1.55s - 2.65s: 5 glass doors slide open one-by-one + golden spores swirl
    // 2.65s - 3.45s: Circular gold portal opens straight into main 3D website
    const openTimer = window.setTimeout(() => setPhase('opening'), 1550);
    const portalTimer = window.setTimeout(() => setPhase('portal'), 2650);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onFinished?.();
    }, 3450);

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
          transition={{ duration: 0.35 }}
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
                : { scale: [0.92, 1.04, 1], opacity: 1 }
            }
            transition={{ duration: phase === 'portal' ? 0.78 : 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Swirling Golden Orbital Halo */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute h-64 w-64 rounded-full border border-dashed border-[#e7bd74]/55 shadow-[0_0_60px_rgba(231,189,116,0.28)] sm:h-80 sm:w-80"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute h-72 w-72 rounded-full border border-[#34c26b]/35 sm:h-96 sm:w-96"
            />

            {/* Logo-Only Circular 3D Medallion */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 24, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1000 }}
              className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full bg-white p-3 ring-4 ring-[#e7bd74]/80 shadow-[0_0_80px_rgba(30,107,59,0.75)] sm:h-60 sm:w-60"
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
                transition={{ duration: 1.0, delay: 0.55, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-[#fff7df]/75 to-transparent"
              />
            </motion.div>
          </motion.div>

          {/* 5 Gold-Framed Frosted Glass Panels Sliding Open One-by-One (matching video 00:00-00:02) */}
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
                  duration: 0.82,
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
