"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { SALON_PHOTOS } from "@/data/salon";
import DomeGallery from "./reactbits/DomeGallery";
import AccordionGallery from "./reactbits/AccordionGallery";
import Stack from "./reactbits/Stack";
import Masonry from "./reactbits/Masonry";
import GradualBlur from "./reactbits/GradualBlur";

/**
 * Multi-sensory real-photo gallery showcasing ONLY genuine Justdial salon photos:
 * 3D DomeGallery + AccordionGallery + swipeable Stack + Masonry with built-in lightbox.
 */
export function LookbookSection() {
  const byId = (id: string) => SALON_PHOTOS.find((p) => p.id === id) ?? SALON_PHOTOS[0];

  const domeImages = useMemo(
    () =>
      SALON_PHOTOS.slice(0, 12).map((p) => ({
        src: p.src,
        alt: p.alt,
      })),
    []
  );

  const accordionItems = useMemo(() => {
    const storefront = byId("new-storefront");
    const interior = byId("new-interior");
    const highlights = byId("new-highlights");
    const spa = byId("new-hair-spa");
    const perm = byId("new-perm-result");
    return [
      { image: storefront.src, label: storefront.label, title: storefront.label, subtitle: "Illuminated AS fascia" },
      { image: interior.src, label: interior.label, title: interior.label, subtitle: "Renovated studio" },
      { image: highlights.src, label: highlights.label, title: highlights.label, subtitle: "Colour & foils" },
      { image: spa.src, label: spa.label, title: spa.label, subtitle: "Steam treatment" },
      { image: perm.src, label: perm.label, title: perm.label, subtitle: "Glossy curls" },
    ];
  }, []);

  const stackCards = useMemo(
    () =>
      [byId("new-curly-fade"), byId("new-stylist-mirror"), byId("new-perm-mirror"), byId("new-greenwall")].map((p) => (
        <div
          key={p.id}
          className="relative h-full w-full overflow-hidden rounded-[18px] bg-[#081F1A]"
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes="360px"
            className="object-cover"
          />
        </div>
      )),
    []
  );

  const masonryItems = useMemo(
    () =>
      SALON_PHOTOS.slice(0, 12).map((p) => ({
        id: p.id,
        img: p.src,
        url: p.src,
        title: p.label,
        width: p.width,
        height: p.height,
        alt: p.alt,
      })),
    []
  );

  return (
    <section
      id="lookbook"
      className="relative scroll-mt-24 bg-[#F5F3EE] py-20 text-[#081F1A] md:py-28"
    >
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D96B70]">
              100% Real Studio Photos · Zero Stock
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Studio{" "}
              <span className="font-editorial font-normal italic text-[#0F5A49]">
                Lookbook
              </span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14px] text-[#4F635C] md:text-right">
            Latest real studio interior, storefront, haircut, colour, spa &amp;
            perming photos from As Hair Art Unisex.
          </p>
        </div>

        {/* 1. Interactive 3D Spherical DomeGallery */}
        <div className="relative mb-16 h-[440px] w-full overflow-hidden rounded-[28px] bg-[#081F1A] sm:h-[520px]">
          <DomeGallery
            images={domeImages}
            fit={0.62}
            overlayBlurColor="#081F1A"
            imageBorderRadius="16px"
            openedImageBorderRadius="20px"
            grayscale={false}
          />
          <GradualBlur
            position="bottom"
            height="4rem"
            strength={1.6}
            className="pointer-events-none"
          />
        </div>

        {/* 2. AccordionGallery + Swipeable Stack */}
        <div className="mb-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <AccordionGallery
              items={accordionItems}
              accentColor="#9CE0C4"
              overlayColor="#081F1A"
              textColor="#F5F3EE"
              height={420}
              gap={10}
              radius={16}
              grayscale={true}
              tilt={0}
              trigger="click"
            />
          </div>

          <div className="flex flex-col items-center lg:col-span-4">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#4F635C]">
              Drag or tap stack
            </p>
            <div className="h-[340px] w-full max-w-[300px]">
              <Stack
                cards={stackCards}
                visible={4}
                spread={18}
                depth={40}
                radius={18}
                frame={6}
                frameColor="#FFFFFF"
                shadow={true}
                sendToBackOnClick={true}
                autoplay={true}
                autoplayDelay={4200}
                pauseOnHover={true}
              />
            </div>
          </div>
        </div>

        {/* 3. Real Mixed-Ratio Masonry Grid with built-in Keyboard Lightbox */}
        <div className="border-t border-[#081F1A]/12 pt-14">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-2xl font-semibold">
              Full gallery archive
            </h3>
            <span className="text-[13px] text-[#4F635C]">
              Tap any photo to open lightbox
            </span>
          </div>

          <Masonry
            items={masonryItems}
            columns="auto"
            columnWidth={260}
            gap={14}
            radius={14}
            hoverEffect="zoom"
            focusOnHover={true}
            captions="hover"
            lightbox={true}
            draggable={false}
            bounce={0}
            parallax={0.08}
            revealOnScroll={true}
          />
        </div>
      </div>
    </section>
  );
}
