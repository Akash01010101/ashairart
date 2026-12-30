"use client";

import React, { useRef } from "react";
import CurvedLoop from "./reactbits/CurvedLoop";
import ScrollReveal from "./reactbits/ScrollReveal";
import VariableProximity from "./reactbits/VariableProximity";

/**
 * Crisp Porcelain Silk polarity flip with waving CurvedLoop typography,
 * scrubbed ScrollReveal manifesto, and pointer-reactive VariableProximity note.
 */
export function RibbonManifestoSection() {
  const proximityRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="manifesto"
      className="relative z-20 -mt-6 rounded-t-[32px] bg-[#F5F3EE] pb-20 pt-10 text-[#0E1C18] shadow-[0_-20px_50px_rgba(8,31,26,0.35)] md:rounded-t-[48px] md:pb-28 md:pt-14"
    >
      {/* Curved waving ribbon */}
      <div className="overflow-hidden py-4">
        <CurvedLoop
          marqueeText="AS HAIR ART ✦ UNISEX SALON ✦ EST 2014 ✦ INDRALOK PHASE 2 ✦ HAIR • SKIN • BRIDAL ✦"
          speed={1.4}
          curveAmount={120}
          direction="left"
          interactive={true}
          pauseOnHover={true}
          color="#081F1A"
          separator="✦"
          separatorColor="#D96B70"
          fontSize={38}
          fontWeight={600}
          letterSpacing={2}
        />
      </div>

      {/* Scrubbed editorial manifesto */}
      <div className="wrap mt-8 md:mt-14">
        <ScrollReveal
          baseOpacity={0.18}
          enableBlur={false}
          baseRotation={0}
          stagger={0.05}
          textClassName="font-display text-[clamp(1.85rem,4vw,3.45rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#081F1A] max-w-[26ch]"
        >
          Creative haircuts, keratine care, bridal makeup, facials, mehandi and home services — all under one welcoming roof in Bhayandar East.
        </ScrollReveal>

        <div
          ref={proximityRef}
          className="mt-10 border-t border-[#081F1A]/12 pt-6 text-[16px] text-[#4F635C]"
        >
          <VariableProximity
            label="Shop No 1, Ram Krishna CHS · Opposite Binisha, Indralok Phase 2 · Open 10 AM – 10 PM Daily"
            containerRef={proximityRef}
            fromFontVariationSettings="'wght' 400, 'opsz' 12"
            toFontVariationSettings="'wght' 700, 'opsz' 48"
            fromColor="#4F635C"
            toColor="#081F1A"
            radius={110}
            className="font-display text-[clamp(0.95rem,1.4vw,1.15rem)]"
          />
        </div>
      </div>
    </section>
  );
}
