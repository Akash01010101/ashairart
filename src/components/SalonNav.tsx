"use client";

import React, { useMemo, useState } from "react";
import { Phone } from "lucide-react";
import { SALON } from "@/data/salon";
import PillNav, { type PillNavItem } from "./reactbits/PillNav";
import StaggeredMenu from "./reactbits/StaggeredMenu";
import GlassSurface from "./reactbits/GlassSurface";
import Magnet from "./reactbits/Magnet";

/**
 * Distinct navigation from Shree Sai:
 * Floating refractive GlassSurface + PillNav on desktop,
 * StaggeredMenu choreographed slide-out drawer on mobile/tablet.
 */
export function SalonNav() {
  const [activeHref, setActiveHref] = useState("#top");

  const navItems: PillNavItem[] = useMemo(
    () => [
      { label: "Home", href: "#top" },
      { label: "Services", href: "#services" },
      { label: "Studio", href: "#studio" },
      { label: "Lookbook", href: "#lookbook" },
      { label: "Book", href: "#book" },
      { label: "Visit", href: "#visit" },
    ],
    []
  );

  const staggeredItems = useMemo(
    () =>
      navItems.map((i) => ({
        label: i.label,
        ariaLabel: `Go to ${i.label}`,
        link: i.href ?? "#top",
      })),
    [navItems]
  );

  const socialItems = useMemo(
    () => [
      { label: "Instagram", link: SALON.instagramUrl },
      { label: "Justdial", link: SALON.justdialUrl },
      { label: "Email", link: SALON.mailtoHref },
    ],
    []
  );

  return (
    <>
      {/* Desktop floating PillNav + GlassSurface monogram chip */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 hidden justify-center px-4 lg:flex">
        <div className="pointer-events-auto flex items-center gap-3">
          <a
            href="#top"
            aria-label="As Hair Art Home"
            className="shrink-0"
          >
            <GlassSurface
              width={48}
              height={48}
              borderRadius={999}
              frost={12}
              refraction={8}
              shine={0.5}
              adaptive={false}
              tint="#081F1A"
              tintOpacity={0.86}
              className="border border-[#9CE0C4]/35 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9CE0C4] font-display text-[11px] font-bold text-[#081F1A]">
                AS
              </span>
            </GlassSurface>
          </a>

          <div className="rounded-full border border-[#9CE0C4]/30 bg-[#081F1A]/90 px-2 py-1 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <PillNav
              items={navItems}
              activeHref={activeHref}
              onItemClick={(item) => {
                const targetHref = item.href ?? "#top";
                setActiveHref(targetHref);
                const el = document.querySelector(targetHref);
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              theme="dark"
              layout="joined"
              size="md"
              surface="none"
              itemStyle="plain"
              collapse="never"
              highlightColor="#9CE0C4"
              highlightTextColor="#081F1A"
              textColor="#F5F3EE"
              indicator="pill"
            />
          </div>

          <Magnet>
            <a
              href={SALON.telHref}
              className="btn-salon btn-rose !min-h-[48px] !px-5 !text-[13px] shrink-0 whitespace-nowrap shadow-[0_10px_28px_rgba(217,107,112,0.35)]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Call Studio</span>
            </a>
          </Magnet>
        </div>
      </div>

      {/* Mobile / Tablet Brand Header + StaggeredMenu */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] flex h-[64px] items-center justify-between px-4 lg:hidden">
        <a
          href="#top"
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#9CE0C4]/30 bg-[#081F1A]/90 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.32)] backdrop-blur-md"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#9CE0C4] font-display text-[11px] font-bold text-[#081F1A]">
            AS
          </span>
          <span className="font-display text-sm font-semibold text-[#F5F3EE]">
            As Hair Art
          </span>
        </a>
      </div>

      <div className="lg:hidden">
        <StaggeredMenu
          position="right"
          isFixed={true}
          colors={["#0F332B", "#081F1A"]}
          accentColor="#9CE0C4"
          menuButtonColor="#F5F3EE"
          openMenuButtonColor="#9CE0C4"
          items={staggeredItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          changeMenuColorOnOpen={true}
          closeOnClickAway={true}
        />
      </div>
    </>
  );
}
