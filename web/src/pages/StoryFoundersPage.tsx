import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Briefcase, Building2, ExternalLink, Sparkles, Shield } from 'lucide-react';
import { MushroomSceneCanvas } from '../components/three/MushroomSceneCanvas';
import { Photo3DRelief } from '../components/three/Photo3DRelief';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

export const StoryFoundersPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 xl:pl-16 space-y-16">
      {/* Header + Video-Matched Floating Stat Cards (Frames 00:05 - 00:06) */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#e7bd74]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Page 02 · Boardroom to Farm & Leadership</span>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            From the Boardroom to the Farm
          </h1>
          <p className="text-lg font-medium text-emerald-300">
            How an MBA Graduate & 25-Year Pharma Leader is Revolutionizing Mushroom Farming in Mysuru
          </p>
          <p className="text-sm leading-relaxed text-emerald-100/80 sm:text-base">
            The leap from the corporate world to agriculture is rarely easy, but for{' '}
            <strong>NM Nandish Kumar</strong> (Nandeesh Kumar), it was driven by deep research,
            scientific rigor, and an unwavering passion for sustainability. Before planting a single
            spore, he immersed himself in controlled button mushroom science—proving modern farming
            is as much about data and environmental control as it is about soil and water.
          </p>

          {/* Video-Matched Gold-Bordered Glass Badges (Frame 00:05-00:06) */}
          <div className="grid gap-3 sm:grid-cols-2 pt-2">
            <div className="glass-hud-pill rounded-2xl p-4">
              <p className="font-display text-2xl font-bold text-gradient-gold">25+ YEARS</p>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-200/85">
                Pharma Expertise (India & Abroad)
              </p>
            </div>
            <div className="glass-hud-pill rounded-2xl p-4">
              <p className="font-display text-2xl font-bold text-white">EST. JAN 2024</p>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#e7bd74]">
                Mysuru, Karnataka · Launched Jan 2025
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[390px] sm:h-[450px] w-full rounded-3xl border border-[#e7bd74]/30 bg-[#07150d]/75 overflow-hidden shadow-2xl">
            <MushroomSceneCanvas mode="medallion" />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e7bd74]/30 bg-[#06110b]/85 px-4 py-2.5 backdrop-blur-md">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#e7bd74]">
                AWACS PHARMATRAC 2014 · SJCE MBA TOPPER
              </span>
              <span className="text-xs font-semibold text-white">7 Orbiting Milestones</span>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Grid */}
      <section className="space-y-6">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
            Leadership & Scientific Governance
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">Meet the Founders</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {MUSTEAT_DATA.founders.map((founder, idx) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <Tilt3DCard className="p-7 sm:p-8 h-full flex flex-col justify-between">
                <div className={idx === 0 ? 'flex flex-col md:flex-row gap-6 h-full' : 'space-y-4'}>
                  {idx === 0 && (
                    <div className="w-full max-w-[235px] mx-auto md:mx-0 shrink-0 flex flex-col justify-center">
                      <Photo3DRelief
                        src="/photos/ceo-nandish.png"
                        depthSrc="/photos/ceo-nandish-depth.png"
                        alt="Mr. NM Nandish Kumar — Chairman & Managing Director"
                        aspectClass="aspect-[6/7]"
                        reliefScale={0.36}
                        maxTilt={0.3}
                        badgeText="3D CMD PORTRAIT"
                        caption="NM Nandish Kumar"
                      />
                    </div>
                  )}

                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {idx !== 0 && (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[#e7bd74]/70 bg-gradient-to-br from-[#1e6b3b] to-[#081c11] shadow-lg">
                            <Shield className="h-7 w-7 text-[#e7bd74]" />
                          </div>
                        )}
                        <div>
                          <span className="rounded-full border border-[#e7bd74]/35 bg-[#e7bd74]/10 px-3 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#e7bd74]">
                            {founder.role}
                          </span>
                          <h3 className="mt-2 font-display text-2xl font-bold text-white">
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#e7bd74]/40 bg-[#0b2315] px-3.5 py-2 text-xs font-semibold text-[#f7e2b2] hover:bg-[#1e6b3b]/50 transition"
                        >
                          <span>LinkedIn</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-start gap-3 rounded-xl bg-emerald-950/45 p-4 border border-emerald-500/20">
                      <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <p className="text-sm leading-relaxed text-emerald-100/85">
                        {founder.careerSummary}
                      </p>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl bg-[#e7bd74]/10 p-4 border border-[#e7bd74]/25">
                      <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#e7bd74]" />
                      <p className="text-sm font-medium text-[#fff2d4]">{founder.award}</p>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e7bd74]">
                        <GraduationCap className="h-4 w-4" />
                        <span>Academic & Scientific Credentials</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-emerald-100/80">
                        {founder.education.map((edu) => (
                          <li key={edu} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e7bd74]" />
                            <span>{edu}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Technical Partner Callout */}
        <Tilt3DCard className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1e6b3b]/30 text-[#e7bd74] ring-1 ring-[#e7bd74]/40">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
                {MUSTEAT_DATA.technicalPartner.role}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {MUSTEAT_DATA.technicalPartner.name}
              </h3>
              <p className="mt-1 text-sm text-emerald-100/75">
                {MUSTEAT_DATA.technicalPartner.detail}
              </p>
            </div>
          </div>
        </Tilt3DCard>
      </section>

      {/* Chronological Journey Timeline */}
      <section className="space-y-8 pb-8">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
            Chronological Journey
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">
            Vision to Reality: 1992 to 2026
          </h2>
        </div>

        <div className="relative space-y-5 border-l border-[#e7bd74]/35 pl-6 sm:pl-8">
          {MUSTEAT_DATA.timeline.map((item, i) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative"
            >
              <span className="absolute -left-[31px] sm:-left-[39px] top-5 h-3.5 w-3.5 rounded-full border-2 border-[#e7bd74] bg-[#06110b] shadow-[0_0_12px_rgba(231,189,116,0.85)]" />
              <Tilt3DCard className="p-6" intensity={4}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-sm font-semibold text-[#e7bd74]">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-medium text-emerald-300">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                  {item.description}
                </p>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
