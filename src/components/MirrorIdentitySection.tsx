"use client";

import React, { useMemo } from "react";
import { SALON, SALON_PHOTOS } from "@/data/salon";
import LiquidChrome from "./reactbits/LiquidChrome";
import ReflectiveCard from "./reactbits/ReflectiveCard";
import ProfileCard from "./reactbits/ProfileCard";
import Folder from "./reactbits/Folder";

/**
 * LiquidChrome silver-mirror showcase hosting ReflectiveCard (salon mirror motif!),
 * 3D holographic ProfileCard (Instagram/Contact), and interactive opening Folder.
 */
export function MirrorIdentitySection() {
  const folderItems = useMemo(
    () => [
      {
        title: "Open Daily",
        description: "10:00 AM – 10:00 PM · Jan 1 holiday note",
      },
      {
        title: "Home Services",
        description: "Available on prior booking call",
      },
      {
        title: "Shop No 1",
        description: "Opp. Binisha, Indralok Phase 2",
      },
    ],
    []
  );

  return (
    <section className="relative overflow-hidden bg-[#081F1A] py-20 text-[#F5F3EE] md:py-28">
      {/* WebGL LiquidChrome brushed-mirror atmosphere */}
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
        <LiquidChrome
          color="#8CE8C5"
          speed={0.48}
          amplitude={0.42}
          roughness={0.22}
          exposure={1.25}
          interactive={true}
          maxDevicePixelRatio={1.25}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #081F1A 0%, rgba(8,31,26,0.22) 50%, #081F1A 100%)",
          }}
        />
      </div>

      <div className="wrap relative z-10">
        <div className="mb-12 max-w-[640px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9CE0C4]">
            Craft &amp; Presence · Est. 2014
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
            Mirrors, craft &amp;{" "}
            <span className="font-editorial font-normal italic text-[#9CE0C4]">
              twelve years
            </span>{" "}
            of local trust
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-3">
          {/* 1. Brushed-Chrome ReflectiveCard (salon mirror!) */}
          <div className="flex justify-center">
            <ReflectiveCard
              name={SALON.proprietor}
              role="Proprietor · As Hair Art (Unisex)"
              badge="EST. 2014"
              status="Available Now"
              statusColor="#9CE0C4"
              idLabel="YEARS"
              idValue="12 YRS"
              theme="dark"
              tint="#9CE0C4"
              metalness={0.85}
              roughness={0.22}
              shine={0.75}
              glare={0.6}
              webcam={false}
              enableTilt={true}
              width="100%"
              height={380}
              radius={22}
            />
          </div>

          {/* 2. 3D Holographic ProfileCard */}
          <div className="flex justify-center">
            <ProfileCard
              avatarUrl={(SALON_PHOTOS.find((p) => p.id === "new-storefront") ?? SALON_PHOTOS[0]).src}
              name={SALON.name}
              title="Unisex Salon & Bridal Studio"
              handle="as_hair_art"
              status="Open till 10 PM"
              statusColor="#9CE0C4"
              contactText="Instagram"
              showUserInfo={true}
              theme="dark"
              backdropColor="#0C2922"
              radius={22}
              holo={0.55}
              enableTilt={true}
              onContactClick={() =>
                window.open(SALON.instagramUrl, "_blank", "noopener,noreferrer")
              }
            />
          </div>

          {/* 3. Interactive opening Studio Folder */}
          <div className="flex flex-col items-center justify-center rounded-[22px] border border-[#9CE0C4]/25 bg-[#0C2922]/85 p-8 text-center backdrop-blur-md">
            <p className="mb-8 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#9CE0C4]">
              Tap folder for Quick Info
            </p>
            <div className="flex h-[210px] items-center justify-center">
              <Folder
                items={folderItems}
                label="Studio Info"
                mode="flap"
                variant="solid"
                color="#0F5A49"
                paperColor="#F5F3EE"
                layout="spread"
                size={1.08}
                openOn="click"
                theme="dark"
              />
            </div>
            <p className="mt-6 text-[13px] text-[#A6BEB5]">
              Staff: {SALON.staffCountLabel} · Price Category: {SALON.priceCategory}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
