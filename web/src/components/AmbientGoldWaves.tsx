import React from 'react';
import { motion } from 'framer-motion';

/**
 * Ambient flowing gold kintsugi wave ribbons & floating spheres matching the 3D showcase video background.
 */
export const AmbientGoldWaves: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle gold marble wave SVG */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="h-full w-full opacity-35"
      >
        <defs>
          <linearGradient id="goldWave1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E6B3B" stopOpacity="0" />
            <stop offset="35%" stopColor="#E7BD74" stopOpacity="0.6" />
            <stop offset="68%" stopColor="#34C26B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E7BD74" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="goldWave2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E7BD74" stopOpacity="0" />
            <stop offset="50%" stopColor="#E7BD74" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1E6B3B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M-120,260 C240,120 480,440 840,280 C1140,150 1320,300 1560,180"
          fill="none"
          stroke="url(#goldWave1)"
          strokeWidth="1.6"
          animate={{
            d: [
              'M-120,260 C240,120 480,440 840,280 C1140,150 1320,300 1560,180',
              'M-120,290 C280,180 510,390 860,240 C1160,120 1340,340 1560,210',
              'M-120,260 C240,120 480,440 840,280 C1140,150 1320,300 1560,180',
            ],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M-80,680 C280,540 540,780 920,620 C1200,500 1380,690 1560,560"
          fill="none"
          stroke="url(#goldWave2)"
          strokeWidth="1.2"
          animate={{
            d: [
              'M-80,680 C280,540 540,780 920,620 C1200,500 1380,690 1560,560',
              'M-80,640 C260,590 560,720 940,650 C1220,540 1360,640 1560,590',
              'M-80,680 C280,540 540,780 920,620 C1200,500 1380,690 1560,560',
            ],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Ambient pearl & brushed-gold 3D spheres */}
      <motion.div
        animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[16%] right-[8%] h-4 w-4 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff6dc,#c7923e)] shadow-[0_0_20px_rgba(231,189,116,0.4)] opacity-75"
      />
      <motion.div
        animate={{ y: [0, 16, 0], x: [0, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[18%] left-[12%] h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#9bb4a5)] shadow-[0_0_16px_rgba(255,255,255,0.35)] opacity-60"
      />
    </div>
  );
};
