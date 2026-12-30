"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Banknote,
  Clock,
  CreditCard,
  Instagram,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Star,
} from "lucide-react";
import { getSalonOpenStatus, SALON, SALON_PHOTOS } from "@/data/salon";
import DotGrid from "./reactbits/DotGrid";
import GlassIcons from "./reactbits/GlassIcons";
import DecryptedText from "./reactbits/DecryptedText";
import CountUp from "./reactbits/CountUp";

/**
 * Interactive DotGrid band + GlassIcons refractive payment modes +
 * 4.2★ Justdial summary + Mon–Sun hours + real AS fascia signboard footer.
 */
export function VisitFooterSection() {
  const [status, setStatus] = useState<{ day: string; label: string; isOpen: boolean } | null>(null);

  useEffect(() => {
    setStatus(getSalonOpenStatus(new Date()));
  }, []);

  const paymentItems = useMemo(
    () => [
      {
        icon: <Smartphone className="h-5 w-5" />,
        label: "UPI",
        color: "linear-gradient(135deg, #2FA380, #0F5A49)",
      },
      {
        icon: <CreditCard className="h-5 w-5" />,
        label: "Cards",
        color: "linear-gradient(135deg, #32B8AD, #126F78)",
      },
      {
        icon: <Landmark className="h-5 w-5" />,
        label: "Net Banking",
        color: "linear-gradient(135deg, #527C74, #1B3B35)",
      },
      {
        icon: <Banknote className="h-5 w-5" />,
        label: "Cash",
        color: "linear-gradient(135deg, #E28085, #B84D53)",
      },
    ],
    []
  );

  return (
    <footer
      id="visit"
      className="relative scroll-mt-24 overflow-hidden bg-[#081F1A] pb-24 pt-20 text-[#F5F3EE] sm:pb-16 md:pt-28"
    >
      {/* Interactive Canvas2D DotGrid backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-85" aria-hidden="true">
        <DotGrid
          dotSize={5}
          gap={24}
          baseColor="#26735F"
          activeColor="#B8FFE0"
          proximity={170}
          strength={0.92}
          mouseInteraction={true}
          clickShock={true}
          fade={0.18}
          dpr={1.25}
        />
      </div>

      <div className="wrap relative z-10">
        {/* Rating Summary + Payment GlassIcons */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#9CE0C4]/20 pb-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9CE0C4]">
              Verified Justdial Summary
            </p>
            <div className="mt-4 flex flex-wrap items-end gap-5">
              <div className="flex items-baseline gap-2 leading-none">
                <span className="font-display text-[clamp(3.5rem,7vw,5.2rem)] font-semibold tabular-nums text-[#F5F3EE]">
                  <CountUp to={4.2} decimals={1} duration={1.4} />
                </span>
                <span className="text-xl text-[#A6BEB5]">/ 5</span>
              </div>
              <div className="pb-2">
                <div className="flex items-center gap-1" aria-label="4.2 out of 5 rating">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s <= 4
                          ? "fill-[#D96B70] text-[#D96B70]"
                          : "fill-[#D96B70]/25 text-[#D96B70]/45"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-[14px] text-[#C6D8D1] tabular-nums">
                  Based on {SALON.rating.total} ratings on Justdial
                </p>
              </div>
            </div>
            <a
              href={SALON.justdialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#9CE0C4] hover:underline"
            >
              Read all reviews on Justdial
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#A6BEB5]">
              Accepted Payment Modes
            </p>
            <GlassIcons
              items={paymentItems}
              size={66}
              gap={28}
              columns={4}
              roundness={0.42}
              plate="tilt"
              tilt={16}
              frost={0.12}
              shine={0.8}
              tint="#081F1A"
              tintOpacity={0.22}
              iconColor="#FFFFFF"
              labels="always"
              theme="dark"
              hover="lift"
            />
          </div>
        </div>

        {/* Visit Details + Real AS Signboard + Hours */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#9CE0C4]/20 py-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-[#9CE0C4]/25 bg-black">
              <Image
                src={(SALON_PHOTOS.find((p) => p.id === "sign") ?? SALON_PHOTOS[0]).src}
                alt={(SALON_PHOTOS.find((p) => p.id === "sign") ?? SALON_PHOTOS[0]).alt}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <address className="not-italic text-[15px] leading-[1.65] text-[#D6E5DF]">
              <p className="font-display text-xl font-semibold text-[#F5F3EE]">
                {SALON.fullName}
              </p>
              <p className="mt-2">
                {SALON.addressLine1}
                <br />
                {SALON.addressLine2}
                <br />
                Bhayandar East, Thane -{" "}
                <DecryptedText
                  text={SALON.postalCode}
                  animateOn="view"
                  speed={60}
                  className="font-semibold text-[#9CE0C4] tabular-nums"
                />
                , Maharashtra
              </p>
            </address>

            <a
              href={SALON.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-salon btn-mint mt-5"
            >
              <MapPin className="h-4 w-4" />
              <span>Open Directions</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 border-b border-[#9CE0C4]/20 pb-3">
              <span className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#9CE0C4]">
                <Clock className="h-4 w-4" />
                Opening Hours
              </span>
              {status && (
                <span className="text-[12px] text-[#E3ECE6] tabular-nums">
                  {status.label}
                </span>
              )}
            </div>

            <dl className="divide-y divide-[#9CE0C4]/14 text-[14px]">
              {SALON.hours.map((h) => {
                const isToday = status?.day === h.day;
                return (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between py-2.5 ${
                      isToday ? "font-semibold text-[#9CE0C4]" : "text-[#C6D8D1]"
                    }`}
                  >
                    <dt className="flex items-center gap-2">
                      <span>{h.day}</span>
                      {isToday && (
                        <span className="rounded-full bg-[#9CE0C4] px-2 py-0.5 text-[10px] font-bold uppercase text-[#081F1A]">
                          Today
                        </span>
                      )}
                    </dt>
                    <dd className="tabular-nums">
                      {h.open} – {h.close}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="text-[12px] text-[#A6BEB5]">{SALON.hoursNote}</p>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#9CE0C4]">
              Direct Contact
            </p>
            <a
              href={SALON.telHref}
              className="flex items-center gap-2.5 font-display text-2xl font-semibold text-[#F5F3EE] hover:text-[#9CE0C4]"
            >
              <Phone className="h-5 w-5 text-[#9CE0C4]" />
              <DecryptedText
                text={SALON.phoneDisplay}
                animateOn="view"
                speed={55}
                className="tabular-nums"
              />
            </a>
            <a
              href={SALON.mailtoHref}
              className="flex items-center gap-2 text-[14px] text-[#C6D8D1] hover:text-[#9CE0C4]"
            >
              <Mail className="h-4 w-4 text-[#D96B70]" />
              <span>{SALON.email}</span>
            </a>
            <a
              href={SALON.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[14px] text-[#C6D8D1] hover:text-[#9CE0C4]"
            >
              <Instagram className="h-4 w-4 text-[#D96B70]" />
              <span>{SALON.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Monumental Footer Wordmark */}
        <div className="overflow-hidden pt-8" aria-hidden="true">
          <p className="font-display whitespace-nowrap text-[clamp(2.4rem,10.5vw,9.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#9CE0C4]/85">
            As Hair Art
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#A6BEB5]">
          <span>
            {SALON.fullName} · Proprietor: {SALON.proprietor} · Est.{" "}
            {SALON.establishedYear}
          </span>
          <span>Photos &amp; details verified via Justdial listing</span>
        </div>
      </div>
    </footer>
  );
}
