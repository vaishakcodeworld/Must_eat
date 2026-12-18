import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Languages, Send, MessageSquare } from 'lucide-react';
import { MushroomSceneCanvas } from '../components/three/MushroomSceneCanvas';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { MUSTEAT_DATA } from '../data/musteatData';

export const ContactPage: React.FC = () => {
  const [segment, setSegment] = useState(MUSTEAT_DATA.contact.customerSegments[0]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('2 kg Fresh Retail / Weekly Supply');
  const [notes, setNotes] = useState('');

  const buildInquiryText = () => {
    const lines = [
      `Hello MustEat Button Mushroom (Nagawala, Mysuru),`,
      `Inquiry Category: ${segment}`,
      name ? `Name / Organization: ${name}` : null,
      quantity ? `Requirement / Volume: ${quantity}` : null,
      notes ? `Message: ${notes}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const whatsappUrl = `${MUSTEAT_DATA.contact.whatsappHref}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;
  const mailtoUrl = `mailto:${MUSTEAT_DATA.contact.email}?subject=${encodeURIComponent(
    `MustEat Inquiry — ${segment}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 xl:pl-16 space-y-14">
      {/* Header + 3D Topographic Mysuru Pin */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7bd74]/40 bg-[#1e6b3b]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e7bd74]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Page 06 · Visit, Pickup & Wholesale</span>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Visit Our Nagawala Facility in Mysuru
          </h1>
          <p className="text-sm leading-relaxed text-emerald-100/80 sm:text-base">
            Whether you are a home cook seeking farm-fresh produce or a restaurant, hotel, or
            retailer needing reliable bulk supplies, MustEat serves both retail and wholesale daily
            from <strong>6:00 AM to 9:00 PM</strong>.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[340px] sm:h-[400px] w-full rounded-3xl border border-emerald-500/20 bg-[#07160e] overflow-hidden shadow-2xl">
            <MushroomSceneCanvas mode="location" />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-2xl border border-emerald-400/25 bg-[#06110b]/85 px-4 py-2.5 backdrop-blur-md">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-amber-300">
                Survey No. 301/1 · Ilavala Hobli
              </p>
              <p className="text-xs font-semibold text-white">
                Nagawala, Mysuru, Karnataka – 571130, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Official Info Cards + Interactive Inquiry Builder */}
      <section className="grid gap-8 lg:grid-cols-12 pb-8">
        <div className="lg:col-span-5 space-y-5">
          <Tilt3DCard className="p-7 space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">
              Official Contact Directory
            </h2>

            <div className="space-y-4 text-sm text-emerald-100/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                    Full Street Address
                  </p>
                  <p className="mt-0.5">{MUSTEAT_DATA.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                    Operating Hours
                  </p>
                  <p className="mt-0.5">{MUSTEAT_DATA.contact.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                    Phone & WhatsApp
                  </p>
                  <a
                    href={MUSTEAT_DATA.contact.phoneHref}
                    className="mt-0.5 block font-semibold text-white hover:text-emerald-300"
                  >
                    {MUSTEAT_DATA.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${MUSTEAT_DATA.contact.email}`}
                    className="mt-0.5 block font-semibold text-white hover:text-emerald-300"
                  >
                    {MUSTEAT_DATA.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Languages className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300">
                    Languages Spoken
                  </p>
                  <p className="mt-0.5">{MUSTEAT_DATA.contact.languages.join(', ')}</p>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* Interactive Retail & Wholesale Inquiry Composer */}
        <div className="lg:col-span-7">
          <Tilt3DCard className="p-7 sm:p-8 space-y-6" intensity={4}>
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-widest text-amber-300">
                Direct Order & Partnership Composer
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Send a Wholesale, Retail, or Farm Tour Inquiry
              </h2>
              <p className="mt-1 text-xs text-emerald-100/70">
                Compose your message below and send instantly via WhatsApp (+91 99200 33359) or
                Email (musteatindia@gmail.com).
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300 mb-2">
                  I am inquiring as
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {MUSTEAT_DATA.contact.customerSegments.map((seg) => (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => setSegment(seg)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        segment === seg
                          ? 'border-emerald-400 bg-emerald-500/20 text-white'
                          : 'border-emerald-500/20 bg-emerald-950/40 text-emerald-100/75 hover:border-emerald-400/40'
                      }`}
                    >
                      {seg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300 mb-1.5">
                    Your Name / Hotel / Business
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Green Leaf Kitchen Mysuru"
                    className="w-full rounded-xl border border-emerald-500/25 bg-[#06110b]/80 px-4 py-2.5 text-sm text-white placeholder:text-emerald-200/35 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300 mb-1.5">
                    Quantity / Schedule
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 10 kg daily wholesale"
                    className="w-full rounded-xl border border-emerald-500/25 bg-[#06110b]/80 px-4 py-2.5 text-sm text-white placeholder:text-emerald-200/35 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300 mb-1.5">
                  Additional Details (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred pickup time (6 AM - 9 PM), SoilRaja compost inquiry, or horticulture visit dates..."
                  className="w-full rounded-xl border border-emerald-500/25 bg-[#06110b]/80 px-4 py-2.5 text-sm text-white placeholder:text-emerald-200/35 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6b3b] to-[#30a65d] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-110 transition"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/60 px-6 py-3 text-sm font-semibold text-emerald-100 hover:bg-emerald-900/50 transition"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via Email</span>
                </a>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>
    </div>
  );
};
