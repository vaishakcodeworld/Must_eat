import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  Droplets,
  Thermometer,
  Gauge,
  ShieldCheck,
  Award,
  GraduationCap,
  Briefcase,
  Building2,
  Recycle,
  HeartHandshake,
  Users,
  Tv,
  Play,
  ExternalLink,
  Share2,
  MapPin,
  Clock,
  Phone,
  Mail,
  Languages,
  MessageSquare,
  Send,
  Sparkles,
  CheckCircle2,
  Shield,
} from 'lucide-react';
import { ScrollWorldCanvas } from '../components/three/ScrollWorldCanvas';
import { ScrollProgressHud } from '../components/ScrollProgressHud';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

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

export const ScrollExperiencePage: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Interactive Cleanroom state shared with the 3D ScrollWorldCanvas
  const [selectedStageIdx, setSelectedStageIdx] = useState(3);
  const [humidity, setHumidity] = useState(95);
  const [temperature, setTemperature] = useState(17);

  // Contact Inquiry state
  const [segment, setSegment] = useState(MUSTEAT_DATA.contact.customerSegments[0]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('2 kg Fresh Retail / Weekly Supply');
  const [notes, setNotes] = useState('');

  // Scroll-scrubbed refs for cinematic parallax choreography
  const heroRef = useRef<HTMLElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);
  const agritechRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroLeftX = useTransform(heroScroll, [0, 1], [0, isDesktop ? -90 : 0]);
  const heroRightX = useTransform(heroScroll, [0, 1], [0, isDesktop ? 90 : 0]);
  const heroFade = useTransform(heroScroll, [0, 0.75], [1, isDesktop ? 0.12 : 1]);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });
  const storyFloatLeft = useTransform(storyScroll, [0, 0.5, 1], isDesktop ? [-50, 0, 35] : [0, 0, 0]);
  const storyFloatRight = useTransform(storyScroll, [0, 0.5, 1], isDesktop ? [50, 0, -35] : [0, 0, 0]);

  const { scrollYProgress: agriScroll } = useScroll({
    target: agritechRef,
    offset: ['start end', 'end start'],
  });
  const agriScale = useTransform(agriScroll, [0, 0.35, 0.8], isDesktop ? [0.92, 1, 0.96] : [1, 1, 1]);

  const activeStage = MUSTEAT_DATA.cultivationStages[selectedStageIdx];

  const buildInquiryText = () =>
    [
      `Hello MustEat Button Mushroom (Nagawala, Mysuru),`,
      `Inquiry Category: ${segment}`,
      name ? `Name / Organization: ${name}` : null,
      quantity ? `Requirement / Volume: ${quantity}` : null,
      notes ? `Message: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const whatsappUrl = `${MUSTEAT_DATA.contact.whatsappHref}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;
  const mailtoUrl = `mailto:${MUSTEAT_DATA.contact.email}?subject=${encodeURIComponent(
    `MustEat Inquiry — ${segment}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative">
      {/* Persistent Continuous 3D WebGL Camera Tunnel */}
      <ScrollWorldCanvas
        humidity={humidity}
        stage={activeStage.visualMode as 'compost' | 'mycelium' | 'pinning' | 'harvest'}
      />

      {/* Bottom Video-Style Scroll Progress & Chapter Bar */}
      <ScrollProgressHud />

      {/* =====================================================================
          CHAPTER 01: HERO PORTAL (Open 3D Mushroom first on mobile, text reveals on scroll)
      ===================================================================== */}
      <section
        id="hero"
        ref={heroRef}
        className="relative z-10 overflow-x-clip lg:min-h-[125vh] flex flex-col justify-between pt-4 sm:pt-8 pb-12 sm:pb-20"
      >
        {/* Top Fold: Clean Headline + Open Unobstructed 3D Mushroom Window + Compact CTAs */}
        <div className="lg:sticky lg:top-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16">
          <div className="grid items-center gap-4 lg:gap-6 lg:grid-cols-12 min-h-[calc(100svh-8.5rem)] lg:min-h-[78vh]">
            {/* Left Column: Minimal Title & Actions */}
            <motion.div
              style={{ x: heroLeftX, opacity: heroFade }}
              className="space-y-3 sm:space-y-4 lg:col-span-4 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#e7bd74] backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                <span>MustEat™ · Mysuru</span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Precision <span className="text-gradient-emerald">Button Mushrooms</span>
              </h1>

              <p className="hidden lg:block text-sm leading-relaxed text-emerald-100/85 glass-hud-pill rounded-2xl p-4">
                Pharmaceutical-grade hygiene and automated climate control in Nagawala, Mysuru—100%
                pesticide-free harvests year-round.
              </p>

              {/* Desktop CTAs */}
              <div className="hidden lg:flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => jumpTo('agritech')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-5 py-3 text-xs font-semibold text-white ring-1 ring-[#e7bd74]/55 shadow-xl transition hover:brightness-110 cursor-pointer"
                >
                  <span>3D Cleanroom</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e7bd74]/45 bg-[#06110b]/80 px-5 py-3 text-xs font-semibold text-[#f8e4b6] hover:border-[#e7bd74] transition cursor-pointer"
                >
                  <span>Order / Wholesale</span>
                </button>
              </div>
            </motion.div>

            {/* Open Unobstructed Window for the Background 3D Mushroom Portal */}
            <div className="relative h-[44svh] min-h-[270px] sm:h-[48svh] lg:col-span-5 lg:h-[430px] pointer-events-none" />

            {/* Mobile Compact Bottom Action Bar (leaves mushroom center 100% clear) */}
            <div className="flex items-center justify-center gap-2.5 lg:hidden pb-2">
              <button
                type="button"
                onClick={() => jumpTo('agritech')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-5 py-2.5 text-xs font-semibold text-white ring-1 ring-[#e7bd74]/55 shadow-lg cursor-pointer"
              >
                <span>Explore 3D</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => jumpTo('contact')}
                className="inline-flex items-center justify-center rounded-full border border-[#e7bd74]/45 bg-[#06110b]/80 px-5 py-2.5 text-xs font-semibold text-[#f8e4b6] cursor-pointer"
              >
                Order
              </button>
            </div>

            {/* Desktop Right Telemetry HUD Card (appears below on scroll for mobile) */}
            <motion.div
              style={{ x: heroRightX, opacity: heroFade }}
              className="hidden lg:block lg:col-span-3"
            >
              <Tilt3DCard className="p-5 space-y-5" intensity={5}>
                <div className="flex items-center justify-between border-b border-[#e7bd74]/20 pb-3">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e7bd74]">
                      Live Telemetry
                    </p>
                    <p className="font-display text-base font-bold text-white">Nagawala Unit</p>
                  </div>
                  <img
                    src={MUSTEAT_DATA.brand.logoUrl}
                    alt="MustEat Crest"
                    className="h-9 w-9 rounded-full bg-white p-0.5 object-contain ring-1 ring-[#e7bd74]/60"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <RadialRing value="24%" label="Yield" color="#45d67e" />
                  <RadialRing value={`${humidity}%`} label="Humidity" color="#e7bd74" />
                  <RadialRing value="25Y" label="Pharma" color="#7ef2a9" />
                </div>

                <div className="space-y-2 border-t border-[#e7bd74]/15 pt-3 text-xs">
                  <div className="flex justify-between text-emerald-100/85">
                    <span>Launch</span>
                    <span className="font-mono-tech font-bold text-[#e7bd74]">Jan 2025</span>
                  </div>
                  <div className="flex justify-between text-emerald-100/85">
                    <span>Hours</span>
                    <span className="font-mono-tech text-emerald-300">6 AM – 9 PM</span>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>

        {/* Scroll-Reveal Concise Intro + Key Metrics (appears as user scrolls down) */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 xl:pl-16 space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="lg:hidden glass-hud-pill rounded-2xl p-4 text-center text-xs leading-relaxed text-emerald-100/90"
          >
            Mysuru&apos;s climate-controlled white button mushroom unit—pharma-grade hygiene,
            100% pesticide-free.
          </motion.p>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {MUSTEAT_DATA.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Tilt3DCard className="p-4 sm:p-5 h-full">
                  <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-widest text-[#e7bd74]">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-gradient-gold">
                    {metric.value}
                  </p>
                  <p className="hidden sm:block mt-1.5 text-xs leading-relaxed text-emerald-100/75">
                    {metric.detail}
                  </p>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 02: BOARDROOM TO FARM & FOUNDERS (CEO 3D Medallion first)
      ===================================================================== */}
      <section
        id="story"
        ref={storyRef}
        className="relative z-10 overflow-x-clip lg:min-h-[145vh] py-12 sm:py-20 border-t border-[#e7bd74]/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16 space-y-8 sm:space-y-12">
          <div className="grid items-center gap-5 lg:gap-6 lg:grid-cols-12 lg:min-h-[62vh]">
            {/* Open Viewing Window first on mobile so CEO 3D Medallion shines cleanly */}
            <div className="order-first lg:order-2 lg:col-span-4 h-[38svh] min-h-[240px] sm:h-[320px] lg:h-[400px] pointer-events-none" />

            <motion.div
              style={{ x: storyFloatLeft }}
              className="space-y-3 sm:space-y-4 lg:order-1 lg:col-span-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#07160e]/85 px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
                <Sparkles className="h-3.5 w-3.5" />
                Chapter 02 · Leadership
              </span>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                Boardroom to Farm
              </h2>
              <p className="glass-panel rounded-2xl p-4 text-xs sm:text-sm leading-relaxed text-emerald-100/85">
                <strong>NM Nandish Kumar</strong> brings 25+ years of pharmaceutical rigor to
                controlled white button mushroom farming in Mysuru.
              </p>
            </motion.div>

            {/* Right Heritage Cards */}
            <motion.div
              style={{ x: storyFloatRight }}
              className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:order-3 lg:col-span-4"
            >
              <Tilt3DCard className="p-4 sm:p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-gradient-gold">25+ YRS</p>
                <p className="mt-1 font-mono-tech text-[10px] sm:text-xs uppercase tracking-wider text-emerald-200">
                  Pharma Leadership
                </p>
                <p className="hidden sm:block mt-2 text-xs text-emerald-100/75">
                  India &amp; global operations, incl. Sr. GM - Marketing at Brinton.
                </p>
              </Tilt3DCard>
              <Tilt3DCard className="p-4 sm:p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">JAN 2025</p>
                <p className="mt-1 font-mono-tech text-[10px] sm:text-xs uppercase tracking-wider text-[#e7bd74]">
                  Nagawala Launch
                </p>
                <p className="hidden sm:block mt-2 text-xs text-emerald-100/75">
                  Tech setup with <strong>Advert Designs Pvt Ltd</strong>.
                </p>
              </Tilt3DCard>
            </motion.div>
          </div>

          {/* Founders Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {MUSTEAT_DATA.founders.map((founder, idx) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <Tilt3DCard className="p-7 h-full space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {idx === 0 ? (
                        <img
                          src="/photos/ceo-nandish.png"
                          alt={founder.name}
                          className="h-14 w-14 shrink-0 rounded-2xl border-2 border-[#e7bd74]/80 object-cover shadow-lg"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#e7bd74]/70 bg-gradient-to-br from-[#1e6b3b] to-[#081c11]">
                          <Shield className="h-6 w-6 text-[#e7bd74]" />
                        </div>
                      )}
                      <div>
                        <span className="rounded-full border border-[#e7bd74]/35 bg-[#e7bd74]/10 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase text-[#e7bd74]">
                          {founder.role}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                          {founder.name}
                        </h3>
                        <p className="text-xs text-emerald-200/70">{founder.tenure}</p>
                      </div>
                    </div>
                    {founder.linkedin && (
                      <a
                        href={founder.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#e7bd74]/40 bg-[#0b2315] px-3 py-1.5 text-xs font-semibold text-[#f7e2b2] hover:bg-[#1e6b3b]/50 transition"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-emerald-950/55 p-3.5 border border-emerald-500/20">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <p className="text-xs leading-relaxed text-emerald-100/85">
                      {founder.careerSummary}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-[#e7bd74]/10 p-3.5 border border-[#e7bd74]/25">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#e7bd74]" />
                    <p className="text-xs font-medium text-[#fff2d4]">{founder.award}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#e7bd74]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>Education & Credentials</span>
                    </div>
                    {founder.education.map((edu) => (
                      <p key={edu} className="text-xs text-emerald-100/80 pl-5">
                        • {edu}
                      </p>
                    ))}
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>

          {/* Technical Partner + Compact Scroll-Reveal Timeline */}
          <Tilt3DCard className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <Building2 className="mt-1 h-6 w-6 shrink-0 text-[#e7bd74]" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e7bd74]">
                    {MUSTEAT_DATA.technicalPartner.role}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    {MUSTEAT_DATA.technicalPartner.name}
                  </h3>
                  <p className="text-xs text-emerald-100/75">
                    {MUSTEAT_DATA.technicalPartner.detail}
                  </p>
                </div>
              </div>
            </div>
          </Tilt3DCard>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MUSTEAT_DATA.timeline.map((item, i) => (
              <motion.div
                key={item.period}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <Tilt3DCard className="p-5 h-full">
                  <span className="font-mono-tech text-xs font-bold text-[#e7bd74]">
                    {item.period}
                  </span>
                  <h4 className="mt-1.5 font-display text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/75">
                    {item.description}
                  </p>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 03: SYMMETRICAL 3D CLEANROOM CORRIDOR FLY-THROUGH (Z = -29..-41)
      ===================================================================== */}
      <section
        id="agritech"
        ref={agritechRef}
        className="relative z-10 overflow-x-clip lg:min-h-[155vh] py-12 sm:py-24 border-t border-[#e7bd74]/15"
      >
        <motion.div
          style={{ scale: agriScale }}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16 space-y-7 sm:space-y-10"
        >
          {/* Open Viewing Window first on mobile so 3D Cleanroom shines cleanly */}
          <div className="lg:hidden h-[36svh] min-h-[220px] pointer-events-none" />

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5 max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#07160e]/85 px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
                <Gauge className="h-3.5 w-3.5" />
                Chapter 03 · 3D Cleanroom
              </span>
              <h2 className="font-display text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                Pharma-Grade Cleanroom
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/85 glass-hud-pill rounded-2xl p-3.5">
                Up to <strong>95% humidity</strong>, hygienic compost prep, and{' '}
                <strong>24% yield efficiency</strong>.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="glass-hud-pill rounded-2xl px-4 py-2 text-center flex-1 sm:flex-none">
                <p className="font-display text-xl sm:text-2xl font-bold text-gradient-gold">{humidity}%</p>
                <p className="font-mono-tech text-[10px] uppercase text-emerald-200">Humidity</p>
              </div>
              <div className="glass-hud-pill rounded-2xl px-4 py-2 text-center flex-1 sm:flex-none">
                <p className="font-display text-xl sm:text-2xl font-bold text-white">24%</p>
                <p className="font-mono-tech text-[10px] uppercase text-[#e7bd74]">Yield</p>
              </div>
            </div>
          </div>

          {/* Open Center Viewing Window (desktop) + Interactive Controls */}
          <div className="grid gap-6 lg:gap-8 lg:grid-cols-12 items-center lg:min-h-[58vh]">
            <div className="hidden lg:flex lg:col-span-7 flex-col justify-end h-full pointer-events-none">
              <div className="glass-hud-pill rounded-2xl p-4 max-w-md">
                <p className="font-mono-tech text-[11px] font-bold text-[#e7bd74]">
                  ACTIVE STAGE {activeStage.step}: {activeStage.name}
                </p>
                <p className="mt-1 text-xs text-emerald-100/85">{activeStage.description}</p>
              </div>
            </div>

            {/* Interactive Controls altering the live 3D corridor racks */}
            <div className="lg:col-span-5">
              <Tilt3DCard className="p-6 space-y-5" intensity={4}>
                <h3 className="font-display text-xl font-bold text-white">
                  Live Cleanroom Controls
                </h3>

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
                      className={`rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                        selectedStageIdx === idx
                          ? 'border-[#e7bd74] bg-[#1e6b3b]/40 text-white'
                          : 'border-[#e7bd74]/20 bg-emerald-950/50 text-emerald-100/75 hover:border-[#e7bd74]/50'
                      }`}
                    >
                      <span className="font-mono-tech text-[10px] text-[#e7bd74]">
                        STAGE {st.step}
                      </span>
                      <p className="font-semibold line-clamp-1">{st.name}</p>
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="inline-flex items-center gap-1.5 text-emerald-200">
                        <Droplets className="h-3.5 w-3.5 text-emerald-400" />
                        Humidity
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
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="inline-flex items-center gap-1.5 text-[#f8e1b0]">
                        <Thermometer className="h-3.5 w-3.5 text-[#e7bd74]" />
                        Temperature
                      </span>
                      <span className="font-mono-tech font-bold text-[#e7bd74]">
                        {temperature}°C
                      </span>
                    </div>
                    <input
                      type="range"
                      min={14}
                      max={28}
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      className="w-full accent-[#e7bd74] cursor-pointer"
                    />
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>

          {/* 3 Agri-Tech Pillars */}
          <div className="grid gap-5 md:grid-cols-3 pt-4">
            {MUSTEAT_DATA.agritechPillars.map((pillar) => (
              <Tilt3DCard key={pillar.id} className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#e7bd74]">
                    {pillar.metric}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-emerald-300" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                <p className="text-xs leading-relaxed text-emerald-100/80">{pillar.summary}</p>
                <ul className="space-y-1.5 pt-1 text-xs text-emerald-200/85">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Tilt3DCard>
            ))}
          </div>
        </motion.div>
      </section>

      {/* =====================================================================
          CHAPTER 04: SOILRAJA DUAL ORBITAL RINGS & COMMUNITY (Z = -52)
      ===================================================================== */}
      <section
        id="sustainability"
        className="relative z-10 overflow-x-clip lg:min-h-[140vh] py-12 sm:py-20 border-t border-[#e7bd74]/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16 space-y-8 sm:space-y-12">
          <div className="grid items-center gap-5 lg:gap-8 lg:grid-cols-12 lg:min-h-[54vh]">
            {/* Open Window first on mobile so SoilRaja 3D visual shines cleanly */}
            <div className="order-first lg:order-last lg:col-span-7 h-[36svh] min-h-[220px] sm:h-[300px] lg:h-[380px] pointer-events-none" />

            <div className="space-y-3 sm:space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#07160e]/85 px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
                <Recycle className="h-3.5 w-3.5" />
                Chapter 04 · SoilRaja™
              </span>
              <h2 className="font-display text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                Zero-Waste <span className="text-gradient-gold">SoilRaja™</span>
              </h2>
              <p className="glass-panel rounded-2xl p-4 text-xs sm:text-sm leading-relaxed text-emerald-100/85">
                Agri-waste becomes fresh button mushrooms—and spent compost becomes SoilRaja™
                organic fertilizer for local farms.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MUSTEAT_DATA.sustainability.loopSteps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Tilt3DCard className="p-6 h-full">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#1e6b3b]/40 font-mono-tech text-xs font-bold text-[#e7bd74] ring-1 ring-[#e7bd74]/40">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">{step.detail}</p>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {MUSTEAT_DATA.sustainability.communityPillars.map((pillar, idx) => {
              const Icon = idx === 0 ? HeartHandshake : idx === 1 ? GraduationCap : Users;
              return (
                <Tilt3DCard key={pillar.title} className="p-6 space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e7bd74]/15 text-[#e7bd74] ring-1 ring-[#e7bd74]/35">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs leading-relaxed text-emerald-100/80">{pillar.detail}</p>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 05: NATIONAL MEDIA & VIDEO SHOWCASE (Z = -68)
      ===================================================================== */}
      <section
        id="media"
        className="relative z-10 overflow-x-clip lg:min-h-[130vh] py-14 sm:py-20 border-t border-[#e7bd74]/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16 space-y-8 sm:space-y-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#07160e]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
                <Tv className="h-3.5 w-3.5" />
                Chapter 05 · Doordarshan India, Raitarathna & Video
              </span>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                In the National Spotlight
              </h2>
            </div>
            <a
              href={MUSTEAT_DATA.media.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-5 py-3 text-xs font-semibold text-white ring-1 ring-[#e7bd74]/45"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Open on YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <Tilt3DCard className="p-3 sm:p-4" intensity={3}>
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#e7bd74]/30 bg-black">
                  <iframe
                    className="h-full w-full"
                    src={MUSTEAT_DATA.media.youtubeEmbedUrl}
                    title="MustEat Featured YouTube Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {MUSTEAT_DATA.media.features.map((feat) => (
                <Tilt3DCard key={feat.title} className="p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-bold text-[#e7bd74]">
                      {feat.outlet}
                    </span>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-200">
                      {feat.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{feat.title}</h3>
                  <p className="text-xs leading-relaxed text-emerald-100/80">{feat.summary}</p>
                </Tilt3DCard>
              ))}
            </div>
          </div>

          {/* Verified Official Directory */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MUSTEAT_DATA.media.directory.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group block h-full"
              >
                <Tilt3DCard className="p-5 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[#e7bd74]">
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase">
                        <Share2 className="h-3.5 w-3.5" />
                        {item.platform}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-bold text-white group-hover:text-emerald-300 transition">
                      {item.handle}
                    </h3>
                    <p className="mt-1.5 text-xs text-emerald-100/75">{item.description}</p>
                  </div>
                </Tilt3DCard>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CHAPTER 06: MYSURU TOPOGRAPHY, FINALE FILIGREE & CONTACT (Z = -84)
      ===================================================================== */}
      <section
        id="contact"
        className="relative z-10 overflow-x-clip lg:min-h-screen py-12 sm:py-20 pb-28 sm:pb-32 border-t border-[#e7bd74]/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16 space-y-8 sm:space-y-10">
          <div className="grid items-center gap-5 lg:gap-8 lg:grid-cols-12 lg:min-h-[42vh]">
            {/* Open Window first on mobile so Mysuru Royal Mushroom Bowl shines cleanly */}
            <div className="order-first lg:order-last lg:col-span-7 h-[36svh] min-h-[220px] sm:h-[290px] lg:h-[340px] pointer-events-none" />

            <div className="space-y-3 sm:space-y-4 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#07160e]/85 px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
                <MapPin className="h-3.5 w-3.5" />
                Chapter 06 · Visit &amp; Order
              </span>
              <h2 className="font-display text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
                Nagawala, Mysuru
              </h2>
              <p className="glass-panel rounded-2xl p-4 text-xs sm:text-sm leading-relaxed text-emerald-100/85">
                Fresh, pesticide-free button mushrooms direct from our unit—open daily 6 AM – 9 PM.
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Tilt3DCard className="p-5 sm:p-7 space-y-4 h-full">
                <h3 className="font-display text-2xl font-bold text-white">
                  Official Contact Directory
                </h3>
                <div className="space-y-4 text-sm text-emerald-100/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e7bd74]" />
                    <p>{MUSTEAT_DATA.contact.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <p>{MUSTEAT_DATA.contact.hours}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#e7bd74]" />
                    <a href={MUSTEAT_DATA.contact.phoneHref} className="font-semibold text-white">
                      {MUSTEAT_DATA.contact.phoneDisplay} (Phone & WhatsApp)
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                    <a
                      href={`mailto:${MUSTEAT_DATA.contact.email}`}
                      className="font-semibold text-white break-all"
                    >
                      {MUSTEAT_DATA.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Languages className="h-4 w-4 shrink-0 text-[#e7bd74]" />
                    <p>Languages: {MUSTEAT_DATA.contact.languages.join(', ')}</p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7">
              <Tilt3DCard className="p-5 sm:p-7 space-y-5" intensity={4}>
                <h3 className="font-display text-2xl font-bold text-white">
                  Wholesale, Retail & Farm Tour Inquiry
                </h3>

                <div className="grid gap-2 sm:grid-cols-2">
                  {MUSTEAT_DATA.contact.customerSegments.map((seg) => (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => setSegment(seg)}
                      className={`rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition cursor-pointer ${
                        segment === seg
                          ? 'border-[#e7bd74] bg-[#1e6b3b]/35 text-white'
                          : 'border-[#e7bd74]/20 bg-emerald-950/40 text-emerald-100/75'
                      }`}
                    >
                      {seg}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name / Restaurant / Store"
                    className="w-full rounded-xl border border-[#e7bd74]/25 bg-[#06110b]/85 px-4 py-2.5 text-sm text-white placeholder:text-emerald-200/40 focus:border-[#e7bd74] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Requirement / Daily kg"
                    className="w-full rounded-xl border border-[#e7bd74]/25 bg-[#06110b]/85 px-4 py-2.5 text-sm text-white placeholder:text-emerald-200/40 focus:border-[#e7bd74] focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Pickup timing (6 AM - 9 PM), SoilRaja compost, or student training inquiry..."
                  className="w-full rounded-xl border border-[#e7bd74]/25 bg-[#06110b]/85 px-4 py-2.5 text-sm text-white placeholder:text-emerald-200/40 focus:border-[#e7bd74] focus:outline-none"
                />

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-6 py-3 text-sm font-semibold text-white ring-1 ring-[#e7bd74]/50 shadow-lg hover:brightness-110 transition"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#e7bd74]/40 px-6 py-3 text-sm font-semibold text-[#f8e4b6] hover:bg-[#e7bd74]/10 transition"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                </div>
              </Tilt3DCard>
            </div>
          </div>

          {/* Finale Gold Filigree & MustEat Logo Lockup (Video Frame 00:14) */}
          <div className="pt-8 flex flex-col items-center gap-4 text-center">
            <div className="flex w-full items-center gap-4">
              <div className="gold-filigree-line flex-1" />
              <img
                src={MUSTEAT_DATA.brand.logoUrl}
                alt="MustEat™ The Pride of Mysuru"
                className="h-20 w-24 rounded-2xl bg-white p-1.5 object-contain ring-2 ring-[#e7bd74]/70 shadow-[0_0_40px_rgba(231,189,116,0.28)]"
              />
              <div className="gold-filigree-line flex-1" />
            </div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#e7bd74]">
              MustEat™ · The Pride of Mysuru · Premium White Button Mushroom
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
