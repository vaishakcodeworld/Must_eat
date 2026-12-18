import React from 'react';
import { motion } from 'framer-motion';
import { Recycle, Sprout, Users, GraduationCap, HeartHandshake, Sparkles } from 'lucide-react';
import { MushroomSceneCanvas } from '../components/three/MushroomSceneCanvas';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

export const SustainabilityPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 xl:pl-16 space-y-16">
      {/* Header + Video-Matched Dual Emerald/Gold SoilRaja Orbital Ring (Frame 00:12) */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
            <Recycle className="h-3.5 w-3.5" />
            <span>Page 04 · Circular Sustainability & SoilRaja™</span>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Zero-Waste Loop & <span className="text-gradient-gold">SoilRaja™</span>
          </h1>
          <p className="text-sm leading-relaxed text-emerald-100/80 sm:text-base">
            {MUSTEAT_DATA.sustainability.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <span className="rounded-full border border-[#e7bd74]/40 bg-[#e7bd74]/10 px-4 py-1.5 text-xs font-semibold text-[#f8e1b0]">
              Spent Mushroom Compost → Organic Fertilizer
            </span>
            <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-200">
              Regenerating Local Soil Health
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[400px] sm:h-[460px] w-full rounded-3xl border border-[#e7bd74]/30 bg-[#07150d]/85 overflow-hidden shadow-2xl">
            <MushroomSceneCanvas mode="circular" />

            {/* Centered SoilRaja™ Organic Fertilizer Crest Overlay (matching Frame 00:12) */}
            <div className="pointer-events-none absolute top-4 left-4 glass-hud-pill rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1e6b3b] to-[#34c26b] ring-1 ring-[#e7bd74]">
                <Sprout className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white leading-none">
                  SoilRaja™
                </p>
                <p className="font-mono-tech text-[9px] uppercase tracking-widest text-[#e7bd74] mt-0.5">
                  Organic Fertilizer
                </p>
              </div>
            </div>

            {/* Color hex callout pills inspired by Frame 00:12 */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e7bd74]/30 bg-[#06110b]/85 px-4 py-2.5 backdrop-blur-md text-xs">
              <span className="font-semibold text-[#e7bd74]">
                Agri-Waste → Mushroom Beds → Spent Compost → SoilRaja™
              </span>
              <span className="font-mono-tech text-emerald-300">ZERO-WASTE LOOP</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Zero-Waste Cycle */}
      <section className="space-y-6">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
            Dual-Purpose Business Model
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">
            How the MustEat & SoilRaja Zero-Waste Loop Works
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MUSTEAT_DATA.sustainability.loopSteps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Tilt3DCard className="p-6 h-full flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e6b3b]/35 font-mono-tech text-sm font-bold text-[#e7bd74] ring-1 ring-[#e7bd74]/40">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/75">{step.detail}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#e7bd74]/15 flex items-center gap-1.5 text-[11px] font-mono-tech text-[#e7bd74]">
                  <Sprout className="h-3.5 w-3.5" />
                  <span>{idx === 3 ? 'Feeds Step 01' : `Flows to Step 0${idx + 2}`}</span>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Community Empowerment */}
      <section className="space-y-6 pb-8">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
            Empowering Mysuru&apos;s Agricultural Community
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">
            Uplifting Women, Students & Neighboring Farmers
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {MUSTEAT_DATA.sustainability.communityPillars.map((pillar, idx) => {
            const Icon = idx === 0 ? HeartHandshake : idx === 1 ? GraduationCap : Users;
            return (
              <Tilt3DCard key={pillar.title} className="p-7 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7bd74]/15 text-[#e7bd74] ring-1 ring-[#e7bd74]/35">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-emerald-100/80">{pillar.detail}</p>
              </Tilt3DCard>
            );
          })}
        </div>

        <div className="glass-panel rounded-3xl p-8">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
              <Sparkles className="h-4 w-4" />
              <span>A Vision for India&apos;s Agricultural Future</span>
            </div>
            <p className="text-sm leading-relaxed text-emerald-100/85 sm:text-base">
              Through MustEat Mushroom, Nandeesh Kumar represents a new generation of Indian
              farmers—combining traditional respect for the land with modern scientific techniques,
              environmental stewardship, and sharp business acumen.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
