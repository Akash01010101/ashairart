"use client";

import React from "react";
import { SALON_PHOTOS } from "@/data/salon";
import ScrollExpand from "./reactbits/ScrollExpand";
import TextPressure from "./reactbits/TextPressure";

/**
 * Calm wide-interior ScrollExpand + interactive cursor-driven TextPressure banner.
 */
export function StudioFeatureSection() {
  return (
    <section
      id="studio"
      className="scroll-mt-24 bg-[#F5F3EE] py-20 text-[#081F1A] md:py-28"
    >
      <div className="wrap mb-10 md:mb-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D96B70]">
          Indralok Phase 2 · Shop No 1
        </p>
        <div className="mt-3 h-[110px] w-full sm:h-[150px] md:h-[190px]">
          <TextPressure
            text="HAIR ART"
            flex={true}
            width={true}
            weight={true}
            italic={false}
            textColor="#081F1A"
            pressureColor="#0F5A49"
            minFontSize={42}
            clickRipple={true}
          />
        </div>
      </div>

      <ScrollExpand
        src={(SALON_PHOTOS.find((p) => p.id === "wide") ?? SALON_PHOTOS[0]).src}
        alt={(SALON_PHOTOS.find((p) => p.id === "wide") ?? SALON_PHOTOS[0]).alt}
        mediaType="image"
        title="Inside As Hair Art"
        scrollHint="Scroll to step inside"
        startWidth={68}
        startHeight={68}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.12}
        overlayScrim={0.52}
        useWindowScroll={true}
      />
    </section>
  );
}
