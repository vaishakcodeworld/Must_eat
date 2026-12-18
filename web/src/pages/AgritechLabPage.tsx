import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Droplets, Thermometer, Gauge, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { MushroomSceneCanvas, CultivationStage } from '../components/three/MushroomSceneCanvas';
import { Photo3DRelief } from '../components/three/Photo3DRelief';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

export const AgritechLabPage: React.FC = () => {
  const [selectedStageIdx, setSelectedStageIdx] = useState(3);
  const [humidity, setHumidity] = useState(95);
  const [temperature, setTemperature] = useState(17);

  const activeStage = MUSTEAT_DATA.cultivationStages[selectedStageIdx];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 xl:pl-16 space-y-16">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
          <Sliders className="h-3.5 w-3.5" />
          <span>Page 03 · 3D Cleanroom Corridor & Yield Science</span>
        </div>
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Mastering the Science of Superfoods
        </h1>
        <p className="max-w-3xl text-base text-emerald-100/80">
          Inside Mysuru&apos;s first dedicated climate-controlled white button mushroom facility,
          automated misting maintains up to <strong>95% humidity</strong> across symmetrical
          pharmaceutical-grade racks to achieve <strong>24% yield efficiency</strong> year-round.
        </p>
      </div>

      {/* Symmetrical 3D Cleanroom Corridor + Floating Video-Matched Callout Pins (Frames 00:08-00:10) */}
      <section className="grid gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7">
          <div className="relative h-[440px] sm:h-[530px] w-full rounded-3xl border border-[#e7bd74]/35 bg-[#081a10] overflow-hidden shadow-2xl">
            <MushroomSceneCanvas
              mode="growroom"
              humidity={humidity}
              temperature={temperature}
              stage={activeStage.visualMode as CultivationStage}
            />

            {/* Top Center Cleanroom Banner (Frame 00:08) */}
            <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 text-center glass-hud-pill rounded-2xl px-5 py-2">
              <p className="font-display text-2xl font-bold text-gradient-gold">{humidity}%</p>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-emerald-200">
                HUMIDITY · {temperature}°C
              </p>
            </div>

            {/* Left Architectural HUD Callout (Frame 00:10) */}
            <div className="pointer-events-none absolute top-20 left-4 hidden sm:block glass-hud-pill rounded-xl px-3.5 py-2">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white">
                PHARMACEUTICAL-GRADE HYGIENE
              </p>
              <p className="text-[10px] text-emerald-300">Specialized Wash & Compost Prep</p>
            </div>

            {/* Right Architectural HUD Callout (Frame 00:10) */}
            <div className="pointer-events-none absolute bottom-16 right-4 glass-hud-pill rounded-xl px-3.5 py-2">
              <p className="font-mono-tech text-[11px] font-bold text-[#e7bd74]">
                24% YIELD EFFICIENCY
              </p>
              <p className="text-[10px] text-emerald-200/85">Pesticide-Free Harvest</p>
            </div>

            {/* Bottom Stage Pill */}
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-[#e7bd74]/25 bg-[#06110b]/85 px-3.5 py-2 font-mono-tech text-[11px] text-emerald-200">
              STAGE {activeStage.step}: {activeStage.name}
            </div>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <Tilt3DCard className="p-6 space-y-6" intensity={4}>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Cleanroom Telemetry Controls
              </h2>
              <p className="mt-1 text-xs text-emerald-100/70">
                Switch cultivation stage or adjust humidity & temperature to see live 3D mist and cap growth inside the cleanroom racks.
              </p>
            </div>

            <div className="space-y-2">
              <label className="font-mono-tech text-xs uppercase tracking-wider text-[#e7bd74]">
                Cultivation Stage
              </label>
              <div className="grid grid-cols-2 gap-2">
                {MUSTEAT_DATA.cultivationStages.map((st, idx) => (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => {
                      setSelectedStageIdx(idx);
                      if (idx === 0) {
                        setHumidity(74);
                        setTemperature(26);
                      } else if (idx === 1) {
                        setHumidity(88);
                        setTemperature(24);
                      } else if (idx === 2) {
                        setHumidity(94);
                        setTemperature(18);
                      } else {
                        setHumidity(95);
                        setTemperature(17);
                      }
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                      selectedStageIdx === idx
                        ? 'border-[#e7bd74] bg-[#1e6b3b]/35 text-white shadow-[0_0_20px_rgba(231,189,116,0.2)]'
                        : 'border-[#e7bd74]/20 bg-emerald-950/40 text-emerald-100/75 hover:border-[#e7bd74]/45'
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] text-[#e7bd74]">STAGE {st.step}</span>
                    <p className="mt-0.5 font-semibold line-clamp-1">{st.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-200">
                    <Droplets className="h-4 w-4 text-emerald-400" />
                    Automated Relative Humidity
                  </span>
                  <span className="font-mono-tech font-bold text-emerald-300">{humidity}%</span>
                </div>
                <input
                  type="range"
                  min={65}
                  max={95}
                  value={humidity}
                  onChange={(e) => setHumidity(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between font-mono-tech text-[10px] text-emerald-200/50">
                  <span>65% Baseline</span>
                  <span>95% MustEat Peak Mist</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#f8e1b0]">
                    <Thermometer className="h-4 w-4 text-[#e7bd74]" />
                    Chamber Temperature
                  </span>
                  <span className="font-mono-tech font-bold text-[#e7bd74]">{temperature}°C</span>
                </div>
                <input
                  type="range"
                  min={14}
                  max={28}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-[#e7bd74] cursor-pointer"
                />
                <div className="flex justify-between font-mono-tech text-[10px] text-emerald-200/50">
                  <span>14°C Cool Pinning</span>
                  <span>28°C Ambient</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e7bd74]/25 bg-emerald-950/50 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[#e7bd74]">
                <span>{activeStage.temp}</span>
                <span>{activeStage.humidity}</span>
              </div>
              <p className="text-sm leading-relaxed text-emerald-100/85">
                {activeStage.description}
              </p>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* Interactive 3D Cleanroom & Harvest Photography */}
      <section className="grid gap-6 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7">
          <Photo3DRelief
            src="/photos/cleanroom-aisle.png"
            depthSrc="/photos/cleanroom-aisle-depth.png"
            alt="MustEat Pharmaceutical-Grade Cleanroom Growing Aisle"
            aspectClass="aspect-[16/9]"
            reliefScale={0.44}
            maxTilt={0.28}
            badgeText="3D CLEANROOM AISLE · DRAG OR HOVER"
            caption="Symmetrical Climate-Controlled Racks · Nagawala, Mysuru"
          />
        </div>
        <div className="lg:col-span-5">
          <Photo3DRelief
            src="/photos/mushroom-hero.png"
            depthSrc="/photos/mushroom-hero-depth.png"
            alt="MustEat 3D White Button Mushroom Harvest"
            aspectClass="aspect-[10/9]"
            reliefScale={0.46}
            maxTilt={0.32}
            badgeText="3D HARVEST · DRAG OR HOVER"
            caption="100% Pesticide-Free · Bright-White Caps"
          />
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="grid gap-6 lg:grid-cols-3">
        {MUSTEAT_DATA.agritechPillars.map((pillar) => (
          <Tilt3DCard key={pillar.id} className="p-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
                {pillar.metric}
              </span>
              <Gauge className="h-5 w-5 text-emerald-300" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">{pillar.title}</h3>
            <p className="text-sm leading-relaxed text-emerald-100/80">{pillar.summary}</p>
            <ul className="space-y-2 pt-2 text-xs text-emerald-200/85">
              {pillar.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Tilt3DCard>
        ))}
      </section>

      {/* Benchmark Bar */}
      <section className="glass-panel rounded-3xl p-8 space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
              Benchmark Performance
            </p>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Why Controlled Agri-Tech Delivers 24% Yield Efficiency
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/35 bg-[#1e6b3b]/25 px-4 py-2 text-xs font-semibold text-emerald-200">
            <ShieldCheck className="h-4 w-4 text-[#e7bd74]" />
            <span>Direct to Households, Retailers & Hospitality</span>
          </div>
        </div>

        <div className="space-y-4">
          {[
            {
              label: 'MustEat Automated Cleanroom Facility (Up to 95% RH)',
              percent: 96,
              badge: '24% Yield Efficiency · Year-Round',
              color: 'from-[#1e6b3b] to-[#43db80]',
            },
            {
              label: 'Hygienic Wash & Pasteurized Compost Consistency',
              percent: 92,
              badge: 'Bright-White · Pesticide-Free',
              color: 'from-[#b58134] to-[#e7bd74]',
            },
            {
              label: 'Traditional Uncontrolled Seasonal Cultivation',
              percent: 48,
              badge: 'Weather Dependent',
              color: 'from-slate-600 to-slate-500',
            },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1.5">
              <div className="flex flex-wrap justify-between gap-2 text-xs">
                <span className="font-medium text-emerald-100">{bar.label}</span>
                <span className="font-mono-tech text-[#e7bd74]">{bar.badge}</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-950/80 border border-[#e7bd74]/15">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${bar.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${bar.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
