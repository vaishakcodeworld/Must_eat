import React from 'react';
import { motion } from 'framer-motion';
import { Tv, Play, ExternalLink, Award, Share2 } from 'lucide-react';
import { MushroomSceneCanvas } from '../components/three/MushroomSceneCanvas';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

export const MediaPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 xl:pl-16 space-y-16">
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#e7bd74]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
            <Tv className="h-3.5 w-3.5" />
            <span>Page 05 · National Media, Video & Directory</span>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            In the National Spotlight
          </h1>
          <p className="text-sm leading-relaxed text-emerald-100/80 sm:text-base">
            From DD Chandana&apos;s renowned <em>Raitarathna</em> (Farmers&apos; Jewel) series to
            being featured live on <strong>Doordarshan India (November 2026)</strong> alongside
            SoilRaja, MustEat&apos;s scientific farming model is turning heads across Karnataka and
            India.
          </p>
          <a
            href={MUSTEAT_DATA.media.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-6 py-3 text-sm font-semibold text-white ring-1 ring-[#e7bd74]/45 shadow-lg hover:brightness-110 transition"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Open Featured YouTube Video</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[360px] sm:h-[420px] w-full rounded-3xl border border-[#e7bd74]/30 bg-[#07150d] overflow-hidden shadow-2xl">
            <MushroomSceneCanvas mode="broadcast" />
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-[#e7bd74]/30 bg-[#06110b]/85 px-4 py-2 backdrop-blur-md">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e7bd74]">
                Broadcast Recognition
              </p>
              <p className="text-xs font-semibold text-white">
                Doordarshan India (Nov 2026) · DD Chandana Raitarathna
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded YouTube Player */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
              Featured Video Showcase
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white">
              Watch Featured Video
            </h2>
          </div>
          <a
            href={MUSTEAT_DATA.media.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e7bd74] hover:text-white transition"
          >
            <span>youtu.be/qA4I1UpyFnc</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <Tilt3DCard className="p-3 sm:p-5" intensity={3}>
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
      </section>

      {/* Television & Press Recognition */}
      <section className="grid gap-6 md:grid-cols-2">
        {MUSTEAT_DATA.media.features.map((feat, idx) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
          >
            <Tilt3DCard className="p-7 h-full space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#e7bd74]">
                  <Award className="h-4 w-4" />
                  {feat.outlet}
                </span>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-0.5 text-[11px] text-emerald-200">
                  {feat.date}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{feat.title}</h3>
              <p className="text-sm leading-relaxed text-emerald-100/80">{feat.summary}</p>
            </Tilt3DCard>
          </motion.div>
        ))}
      </section>

      {/* Gold Filigree Divider (Frame 00:14) */}
      <div className="flex items-center gap-4">
        <div className="gold-filigree-line flex-1" />
        <img
          src={MUSTEAT_DATA.brand.logoUrl}
          alt="MustEat Crest"
          className="h-10 w-10 rounded-full bg-white p-0.5 object-contain ring-2 ring-[#e7bd74]/60"
        />
        <div className="gold-filigree-line flex-1" />
      </div>

      {/* Official Social & Business Directory */}
      <section className="space-y-6 pb-8">
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#e7bd74]">
            Verified Channels
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">
            Official Social Media & Business Directory
          </h2>
          <p className="mt-1 text-sm text-emerald-100/75">
            Stay updated on harvest schedules, farm tours, compost preparation guides, and community updates.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MUSTEAT_DATA.media.directory.map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group block h-full"
            >
              <Tilt3DCard className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-emerald-300">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#e7bd74]">
                      <Share2 className="h-3.5 w-3.5" />
                      {item.platform}
                    </span>
                    <ExternalLink className="h-4 w-4 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white group-hover:text-emerald-300 transition">
                    {item.handle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/75">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 inline-block text-xs font-semibold text-[#e7bd74]">
                  Visit Official Page →
                </span>
              </Tilt3DCard>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
