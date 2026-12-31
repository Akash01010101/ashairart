"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Calendar, ChevronRight, MessageCircle, Phone, Star } from "lucide-react";
import { getSalonOpenStatus, SALON } from "@/data/salon";
import SoftAurora from "./reactbits/SoftAurora";
import Noise from "./reactbits/Noise";
import SplitText from "./reactbits/SplitText";
import GradientText from "./reactbits/GradientText";
import CountUp from "./reactbits/CountUp";
import DecryptedText from "./reactbits/DecryptedText";
import Magnet from "./reactbits/Magnet";

const HERO_SLIDES = [
  {
    src: "/images/new-storefront.jpg",
    alt: "Illuminated night storefront of As Hair Art Unisex Salon with glowing AS fascia and frosted glass door",
    caption: "Lit Night Storefront",
    tag: "Indralok Phase 2",
  },
  {
    src: "/images/new-interior.jpg",
    alt: "Renovated marble-floor interior of As Hair Art Unisex with black styling chairs and green accent wall",
    caption: "Renovated Styling Floor",
    tag: "Signature Interior",
  },
  {
    src: "/images/new-stylist-mirror.jpg",
    alt: "Proprietor Mr Ashish smiling beside a client with a fresh curly haircut",
    caption: "Fresh Curly Cut · Mr Ashish",
    tag: "Real Studio Work",
  },
  {
    src: "/images/new-greenwall.jpg",
    alt: "Backlit green-wall haircare shelves and wash station at As Hair Art Unisex",
    caption: "Haircare & Wash Station",
    tag: "Unisex Studio",
  },
] as const;

/**
 * Botanical Emerald + SoftAurora + Noise hero featuring a sleek editorial
 * auto-cycling real-photo showcase (zero stock, zero messy stacked cards).
 */
export function HeroSection() {
  const [status, setStatus] = useState<{ label: string; isOpen: boolean; timeFormatted: string } | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const update = () => setStatus(getSalonOpenStatus(new Date()));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#081F1A] pt-20 text-[#F5F3EE] lg:pt-24"
    >
      {/* WebGL SoftAurora atmospheric emerald/mint/rose light */}
      <div className="pointer-events-none absolute inset-0 opacity-100" aria-hidden="true">
        <SoftAurora
          color1="#1EB98C"
          color2="#F06A78"
          speed={0.85}
          brightness={1.75}
          bandHeight={0.62}
          enableMouseInteraction={true}
          mouseInfluence={0.32}
          clickPulse={true}
          opacity={1}
        />
      </div>

      {/* Subtle static Noise texture overlay */}
      <Noise opacity={0.055} size={1.2} fps={0} className="pointer-events-none" />

      <div className="wrap relative z-10 flex flex-1 flex-col justify-center pb-10 pt-4 md:pb-12 md:pt-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7">
            {/* Live studio status pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#9CE0C4]/35 bg-[#081F1A]/60 px-4 py-1.5 text-[12px] font-medium text-[#E3ECE6] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full ${
                    status?.isOpen ? "animate-pulse-dot bg-[#9CE0C4]" : "bg-[#D96B70]"
                  }`}
                />
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    status?.isOpen ? "bg-[#9CE0C4]" : "bg-[#D96B70]"
                  }`}
                />
              </span>
              <span className="tabular-nums">
                Indralok Phase 2{status ? ` · ${status.timeFormatted} IST` : ""}
              </span>
              <span className="text-[#9CE0C4]/50">|</span>
              <span className="text-[#9CE0C4]">
                {status ? (status.isOpen ? "Open now" : "Opens 10 AM") : "10 AM – 10 PM"}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.7rem,7.2vw,5.6rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[#F5F3EE]">
              <SplitText
                text="As Hair Art"
                tag="span"
                splitType="words"
                mask={true}
                trigger="load"
                duration={0.9}
                className="block"
              />
              <span className="mt-1 block font-editorial text-[clamp(2.85rem,7.5vw,5.8rem)] font-normal italic leading-[0.98] tracking-[-0.02em]">
                <GradientText
                  colors={["#9CE0C4", "#FFFFFF", "#D96B70", "#9CE0C4"]}
                  animationSpeed={5}
                  showBorder={false}
                >
                  Unisex Studio
                </GradientText>
              </span>
            </h1>

            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.65] text-[#C6D8D1] md:text-[17px]">
              {SALON.summary} Serving Bhayandar East since{" "}
              <DecryptedText
                text="2014"
                animateOn="view"
                speed={55}
                className="font-semibold text-[#9CE0C4] tabular-nums"
              />{" "}
              — led by {SALON.proprietor} with home services available.
            </p>

            {/* Primary Call + WhatsApp + Interactive Appointment Stepper */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnet>
                <a href={SALON.telHref} className="btn-salon btn-mint w-full sm:w-auto">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">Call {SALON.phoneDisplay}</span>
                </a>
              </Magnet>

              <a
                href={SALON.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-salon btn-chrome-outline w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#9CE0C4]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a href="#book" className="btn-salon btn-rose w-full sm:w-auto">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
            </div>
          </div>

          {/* Right: Sleek Editorial Salon Showcase (auto-cycling real photos) */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[390px] sm:max-w-[410px]">
              {/* Subtle ambient offset frame behind main portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 hidden h-full w-full rounded-[28px] border border-[#9CE0C4]/25 bg-[#0F332B]/40 sm:block"
              />

              {/* Primary tall editorial frame */}
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-[#9CE0C4]/35 bg-[#0C2922] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.72)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.src}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 410px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Deep bottom editorial gradient scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#081F1A]/95 via-[#081F1A]/50 to-transparent"
                />

                {/* Top minimal tag pill */}
                <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/20 bg-[#081F1A]/65 px-3 py-1 text-[11px] font-medium tracking-[0.1em] text-[#E3ECE6] uppercase backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9CE0C4]" />
                  <span>{currentSlide.tag}</span>
                </div>

                {/* Bottom caption + sleek slide controls */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <p className="font-display text-[17px] font-medium leading-tight text-[#F5F3EE]">
                      {currentSlide.caption}
                    </p>
                    <div className="mt-2.5 flex items-center gap-1.5">
                      {HERO_SLIDES.map((s, i) => (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`Show ${s.caption}`}
                          className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                            i === slideIdx
                              ? "w-7 bg-[#9CE0C4]"
                              : "w-2 bg-white/35 hover:bg-white/60"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next studio photo"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#9CE0C4]/45 bg-[#081F1A]/75 text-[#9CE0C4] backdrop-blur-md transition-colors hover:bg-[#9CE0C4] hover:text-[#081F1A]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Floating thumbnail peek (top-right accent, zero overlap with caption) */}
              <button
                type="button"
                onClick={() => setSlideIdx(3)}
                aria-label="Preview sunlit AS Hair Art green wall"
                className="group absolute -right-5 -top-6 z-20 hidden w-[132px] cursor-pointer overflow-hidden rounded-[14px] border border-[#9CE0C4]/40 bg-[#081F1A] p-1 shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px]">
                  <Image
                    src="/images/new-curly-fade.jpg"
                    alt="Curly fade hairstyle result at As Hair Art"
                    fill
                    sizes="132px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="py-1 text-center text-[10px] font-medium tracking-[0.08em] text-[#9CE0C4] uppercase">
                  Est. 2014
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom verified proof rail (CountUp on ONLY verified Justdial figures!) */}
      <div className="relative z-10 border-t border-[#9CE0C4]/20 bg-[#081F1A]/75 pb-[86px] backdrop-blur-md lg:pb-11">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4 text-[13px]">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F3EE]">
              <Star className="h-4 w-4 fill-[#D96B70] text-[#D96B70]" aria-hidden="true" />
              <CountUp to={4.2} decimals={1} duration={1.4} /> / 5 ({SALON.rating.total} ratings)
            </span>
            <span className="text-[#A6BEB5]">
              <strong className="font-semibold text-[#9CE0C4]">
                <CountUp to={12} duration={1.3} />
              </strong>{" "}
              Years in Business
            </span>
            <span className="text-[#A6BEB5]">
              <strong className="font-semibold text-[#9CE0C4]">
                <CountUp to={28} duration={1.4} />
              </strong>{" "}
              Listed Treatments
            </span>
            <span className="hidden text-[#A6BEB5] md:inline">
              Daily 10 AM – 10 PM · {SALON.priceCategory}
            </span>
          </div>

          <a
            href="#manifesto"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9CE0C4]"
          >
            <span>Explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
