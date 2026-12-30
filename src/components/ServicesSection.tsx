"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  SALON,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryKey,
} from "@/data/salon";
import Threads from "./reactbits/Threads";
import GooeyNav from "./reactbits/GooeyNav";
import AnimatedList from "./reactbits/AnimatedList";
import ScrollFloat from "./reactbits/ScrollFloat";

/**
 * WebGL Threads (delicate silk hair-strand waves!) + liquid-morphing GooeyNav
 * category filter + AnimatedList of ALL 28 verified treatments (31 JD entries incl. badges).
 */
export function ServicesSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeCategory: ServiceCategoryKey = SERVICE_CATEGORIES[selectedIdx];

  const gooeyItems = useMemo(
    () =>
      SERVICE_CATEGORIES.map((cat) => ({
        label: cat,
        href: `#cat-${cat.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      })),
    []
  );

  const filteredServices = useMemo(
    () => SALON_SERVICES.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const listItems = useMemo(
    () =>
      filteredServices.map((s) => ({
        id: s.id,
        title: s.name,
        description: s.note ?? s.category,
      })),
    [filteredServices]
  );

  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-[#081F1A] py-20 text-[#F5F3EE] md:py-28"
    >
      {/* WebGL Threads resembling flowing hair strands in mint-chrome */}
      <div className="pointer-events-none absolute inset-0 opacity-85" aria-hidden="true">
        <Threads
          color="#A5F0D0"
          accentColor="#F27480"
          lineCount={26}
          amplitude={1.65}
          distance={0.34}
          speed={0.72}
          enableMouseInteraction={true}
          fade={0.18}
          opacity={1}
        />
      </div>

      <div className="wrap relative z-10">
        <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9CE0C4]">
              Complete Justdial Menu · {SALON.priceCategory}
            </p>
            <ScrollFloat
              textClassName="mt-2 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F5F3EE]"
              containerClassName="block"
            >
              Services &amp; Treatments
            </ScrollFloat>
          </div>

          <div className="flex flex-wrap gap-2">
            {SALON.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D96B70]/45 bg-[#D96B70]/15 px-3.5 py-1 text-[12px] font-medium text-[#FFD9DB]"
              >
                <Sparkles className="h-3 w-3 text-[#D96B70]" aria-hidden="true" />
                {h}
              </span>
            ))}
          </div>
        </div>

        {/* Liquid-morphing GooeyNav category tabs */}
        <div className="mb-8 pb-1">
          <GooeyNav
            items={gooeyItems}
            activeIndex={selectedIdx}
            onChange={(idx) => setSelectedIdx(idx)}
            theme="dark"
            color="#9CE0C4"
            activeTextColor="#081F1A"
            colors={["#9CE0C4", "#D96B70", "#E3ECE6"]}
            frame={true}
            hoverEffect={true}
            className="!rounded-[22px] sm:!rounded-full"
            style={
              {
                "--gn-frame": "rgba(12, 41, 34, 0.88)",
                "--gn-frame-edge": "rgba(156, 224, 196, 0.22)",
                "--gn-frame-highlight": "rgba(156, 224, 196, 0.14)",
                "--gn-ink": "#F5F3EE",
                "--gn-muted": "rgba(198, 216, 209, 0.78)",
              } as React.CSSProperties
            }
          />
        </div>

        {/* Two-column layout: AnimatedList on left + Summary call card on right */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <AnimatedList
              key={activeCategory}
              items={listItems}
              theme="dark"
              accentColor="#9CE0C4"
              frame={true}
              maxHeight={460}
              width="100%"
              gap={10}
              radius={14}
              showGradients={true}
              style={
                {
                  "--al-frame": "rgba(12, 41, 34, 0.82)",
                  "--al-frame-edge": "rgba(156, 224, 196, 0.22)",
                  "--al-frame-highlight": "rgba(156, 224, 196, 0.12)",
                  "--al-frame-shadow": "0 24px 48px -20px rgba(0, 0, 0, 0.65)",
                  "--al-tile": "linear-gradient(180deg, #133E34 0%, #0C2922 100%)",
                  "--al-tile-edge": "rgba(156, 224, 196, 0.16)",
                  "--al-tile-highlight": "rgba(156, 224, 196, 0.12)",
                  "--al-tile-shadow": "0 6px 14px -6px rgba(0, 0, 0, 0.55)",
                  "--al-well": "rgba(156, 224, 196, 0.1)",
                  "--al-ink": "#F5F3EE",
                  "--al-muted": "rgba(198, 216, 209, 0.75)",
                  "--al-thumb": "rgba(156, 224, 196, 0.28)",
                } as React.CSSProperties
              }
              onItemSelect={() => {
                document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
              }}
              renderItem={(item) => {
                const entry = typeof item === "string" ? { title: item, description: activeCategory } : item;
                return (
                  <div className="flex w-full items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="font-display text-[1.15rem] font-medium text-[#F5F3EE]">
                        {entry.title}
                      </p>
                      <p className="text-[12px] text-[#A6BEB5]">
                        {entry.description ?? activeCategory} · Call for current rates
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#9CE0C4]/35 text-[#9CE0C4]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                );
              }}
            />
          </div>

          <div className="rounded-[20px] border border-[#9CE0C4]/25 bg-[#0C2922]/90 p-7 backdrop-blur-md lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D96B70]">
              Rates &amp; Availability
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F3EE]">
              {activeCategory}
            </h3>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#C6D8D1]">
              Listed under <strong className="text-[#9CE0C4]">{SALON.priceCategory}</strong>{" "}
              pricing on Justdial with no fixed rate card posted online. Call the
              studio directly for exact quotes and slot timing.
            </p>
            <div className="mt-6 space-y-3">
              <a href={SALON.telHref} className="btn-salon btn-mint w-full tabular-nums">
                Call {SALON.phoneDisplay}
              </a>
              <a href="#book" className="btn-salon btn-chrome-outline w-full">
                Build Appointment Request
              </a>
            </div>
            <p className="mt-4 text-[12px] text-[#A6BEB5]">
              Also listed as Unisex · Home Services Offered.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
