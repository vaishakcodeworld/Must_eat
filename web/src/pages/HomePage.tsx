import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Droplets,
  Gauge,
  Leaf,
  Award,
  Sparkles,
  Tv,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { MushroomSceneCanvas } from '../components/three/MushroomSceneCanvas';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function RadialRing({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative flex h-14 w-14 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeDasharray="163"
            strokeDashoffset="24"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute font-mono-tech text-xs font-bold text-white">{value}</span>
      </div>
      <span className="font-mono-tech text-[9px] uppercase tracking-wider text-emerald-200/75">
        {label}
      </span>
    </div>
  );
}

export const HomePage: React.FC = () => {
  const [heroProgress, setHeroProgress] = useState(95);

  return (
    <div className="relative overflow-hidden">
      {/* 3-ZONE VIDEO-MATCHED HERO (Frame 00:04) */}
      <section className="relative min-h-[88vh] flex items-center border-b border-[#e7bd74]/15">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-12 xl:pl-16">
          {/* LEFT ZONE: Headline, Copy, Pills, Directory Links */}
          <div className="relative z-10 space-y-5 lg:col-span-4">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#e7bd74]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>The Pride of Mysuru</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl"
            >
              Precision <span className="text-gradient-emerald">Button Mushroom</span> Farming
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="text-sm leading-relaxed text-emerald-100/80 sm:text-base"
            >
              {MUSTEAT_DATA.brand.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                to="/agritech"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-5 py-3 text-xs font-semibold text-white ring-1 ring-[#e7bd74]/50 shadow-xl shadow-emerald-950/60 transition hover:brightness-110"
              >
                <span>Explore 3D Cleanroom</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#081a10]/70 px-5 py-3 text-xs font-semibold text-[#f7e4bc] transition hover:border-[#e7bd74]/75"
              >
                <span>Order / Wholesale</span>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="flex flex-wrap items-center gap-3 pt-3 text-[11px] text-emerald-200/75"
            >
              {MUSTEAT_DATA.media.directory.slice(0, 3).map((d) => (
                <a
                  key={d.platform}
                  href={d.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#e7bd74]/20 bg-[#07160e]/80 px-2.5 py-1 hover:border-[#e7bd74]/50 hover:text-white transition"
                >
                  <span>{d.platform}</span>
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* CENTER ZONE: Circular Gold Portal Ring + 3D Mushrooms + HUD Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative h-[400px] sm:h-[480px] w-full">
              <MushroomSceneCanvas mode="hero" />

              {/* Architectural Floating HUD Callout Top-Right */}
              <div className="pointer-events-none absolute top-6 right-2 sm:right-4 glass-hud-pill rounded-2xl px-3.5 py-2">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-[#e7bd74]" />
                  <div>
                    <p className="font-mono-tech text-xs font-bold text-white">95% HUMIDITY</p>
                    <p className="text-[10px] text-emerald-200/75">Automated Mist Control</p>
                  </div>
                </div>
              </div>

              {/* Architectural Floating HUD Callout Bottom-Left */}
              <div className="pointer-events-none absolute bottom-6 left-2 sm:left-4 glass-hud-pill rounded-2xl px-3.5 py-2">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#e7bd74]">
                  Pharmaceutical-Grade
                </p>
                <p className="text-xs font-semibold text-white">
                  100% Pesticide-Free · Bright-White Caps
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT ZONE: Floating Glass Telemetry Dashboard (Frame 00:04 Right Panel) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="relative z-10 lg:col-span-3"
          >
            <Tilt3DCard className="p-5 space-y-5" intensity={5}>
              <div className="flex items-center justify-between border-b border-[#e7bd74]/20 pb-3">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e7bd74]">
                    Live Facility Telemetry
                  </p>
                  <p className="font-display text-base font-bold text-white">Nagawala Cleanroom</p>
                </div>
                <img
                  src={MUSTEAT_DATA.brand.logoUrl}
                  alt="MustEat Crest"
                  className="h-9 w-9 rounded-full bg-white p-0.5 object-contain ring-1 ring-[#e7bd74]/60"
                />
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-emerald-100/80">Yield Efficiency</span>
                    <span className="font-mono-tech font-bold text-[#e7bd74]">24%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-emerald-950">
                    <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#45d67e]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-emerald-100/80">Chamber Humidity</span>
                    <span className="font-mono-tech font-bold text-emerald-300">{heroProgress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-emerald-950">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#b8873a] to-[#e7bd74] transition-all"
                      style={{ width: `${heroProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 3 Circular Gauge Rings */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <RadialRing value="24%" label="Yield" color="#45d67e" />
                <RadialRing value={`${heroProgress}%`} label="Humidity" color="#e7bd74" />
                <RadialRing value="25Y" label="Pharma" color="#7ef2a9" />
              </div>

              {/* Interactive mist preview slider */}
              <div className="border-t border-[#e7bd74]/15 pt-3">
                <div className="flex items-center justify-between font-mono-tech text-[10px] text-emerald-200/75 mb-1">
                  <span>CLIMATE MIST TEST</span>
                  <span className="text-[#e7bd74]">{heroProgress}% RH</span>
                </div>
                <input
                  type="range"
                  min={75}
                  max={95}
                  value={heroProgress}
                  onChange={(e) => setHeroProgress(Number(e.target.value))}
                  className="w-full accent-[#e7bd74] cursor-pointer"
                />
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 xl:pl-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MUSTEAT_DATA.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Tilt3DCard className="p-6 h-full">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
                  {metric.label}
                </p>
                <p className="mt-2 font-display text-4xl font-bold text-gradient-gold">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/75">
                  {metric.detail}
                </p>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AGRI-TECH PILLARS */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:pl-16">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
              Scientific Agri-Tech · Advert Designs Pvt Ltd Consultation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              From 25 Years in Pharma to Mysuru&apos;s First Dedicated Mushroom Unit
            </h2>
          </div>
          <Link
            to="/story"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#e7bd74] hover:text-white transition"
          >
            <span>Boardroom to Farm Story</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {MUSTEAT_DATA.agritechPillars.map((pillar, index) => {
            const Icon = index === 0 ? Droplets : index === 1 ? ShieldCheck : Gauge;
            return (
              <Tilt3DCard key={pillar.id} className="p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1e6b3b]/30 text-emerald-300 ring-1 ring-[#e7bd74]/40">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-[#e7bd74]/35 bg-[#e7bd74]/10 px-3 py-1 font-mono-tech text-xs text-[#f6dfa8]">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/75">
                    {pillar.summary}
                  </p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-[#e7bd74]/15 pt-4 text-xs text-emerald-200/80">
                  {pillar.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e7bd74]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            );
          })}
        </div>
      </section>

      {/* SOILRAJA & MEDIA SPLIT */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 xl:pl-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <Tilt3DCard className="p-8">
            <div className="flex items-center gap-3 text-emerald-300">
              <Leaf className="h-6 w-6 text-[#45d67e]" />
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
                Zero-Waste Circular Loop
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              SoilRaja™ Organic Fertilizer & Community Uplift
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
              Agricultural waste becomes hygienic mushroom beds, and spent mushroom compost becomes{' '}
              <strong>SoilRaja™</strong> organic fertilizer supplied to neighboring farmers—while
              empowering local women and training horticulture students.
            </p>
            <Link
              to="/sustainability"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/25 px-5 py-2.5 text-xs font-semibold text-[#f8e4b6] hover:bg-[#1e6b3b]/45 transition"
            >
              <span>Inspect SoilRaja 3D Orbital Rings</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Tilt3DCard>

          <Tilt3DCard className="p-8">
            <div className="flex items-center gap-3">
              <Tv className="h-6 w-6 text-[#e7bd74]" />
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
                National Television & Video
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              Doordarshan India (Nov 2026) & Raitarathna
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
              Featured live on <strong>Doordarshan India</strong> alongside SoilRaja and praised on
              DD Chandana&apos;s renowned <em>Raitarathna</em> (Farmers&apos; Jewel) series. Watch
              the video showcase and access all verified channels.
            </p>
            <Link
              to="/media"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#e7bd74]/10 px-5 py-2.5 text-xs font-semibold text-[#f8e4b6] hover:bg-[#e7bd74]/20 transition"
            >
              <span>Open Media & Video Showcase</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Tilt3DCard>
        </div>
      </section>

      {/* FINALE GOLD FILIGREE LOCKUP + CONTACT BANNER (Frame 00:14) */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8 xl:pl-16">
        <div className="glass-panel rounded-3xl p-8 sm:p-10 space-y-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
                <Award className="h-4 w-4" />
                <span>Mr. NM Nandish Kumar (CMD) & Dr. M. Natesh (Co-Founder)</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Direct Farm Pickup & Hospitality Wholesale in Mysuru
              </h2>
              <div className="flex flex-wrap gap-4 text-xs text-emerald-100/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#e7bd74]" />
                  {MUSTEAT_DATA.contact.address}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-emerald-400" />
                  Open Daily: 6:00 AM – 9:00 PM
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={MUSTEAT_DATA.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-[#e7bd74]/50 shadow-lg transition hover:brightness-110"
              >
                <Phone className="h-4 w-4" />
                <span>WhatsApp {MUSTEAT_DATA.contact.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 px-6 py-3.5 text-sm font-semibold text-[#f8e4b6] hover:bg-[#e7bd74]/10 transition"
              >
                <span>Open Inquiry Composer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Gold ornamental filigree divider (Frame 00:14) */}
          <div className="pt-2 flex items-center gap-4">
            <div className="gold-filigree-line flex-1" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#e7bd74]">
              Kannada · English · Hindi
            </span>
            <div className="gold-filigree-line flex-1" />
          </div>
        </div>
      </section>
    </div>
  );
};
