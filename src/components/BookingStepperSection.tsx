"use client";

import React, { useMemo, useState } from "react";
import { Instagram, Mail, Phone } from "lucide-react";
import {
  buildBookingMailto,
  buildOptionalWhatsAppUrl,
  SALON,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryKey,
} from "@/data/salon";
import Stepper, { Step } from "./reactbits/Stepper";

const DAYS = ["Today", "Tomorrow", "This Weekend", "Next Week"];
const SLOTS = ["10 AM – 1 PM", "1 PM – 4 PM", "4 PM – 7 PM", "7 PM – 10 PM"];
const MODES = ["At Salon (Indralok Phase 2)", "Home Service Request"];

/**
 * Interactive 4-step Appointment Request Wizard powered by React Bits Stepper.
 * Uses ONLY verified contact channels (Call 07947420738, Email vs4571315@gmail.com,
 * Instagram DM) — with an optional WhatsApp slot ready if owner supplies a real number.
 */
export function BookingStepperSection() {
  const [category, setCategory] = useState<ServiceCategoryKey>("Hair Care");
  const servicesInCat = useMemo(
    () => SALON_SERVICES.filter((s) => s.category === category),
    [category]
  );
  const [service, setService] = useState<string>(SALON_SERVICES[0].name);
  const [day, setDay] = useState<string>(DAYS[0]);
  const [slot, setSlot] = useState<string>(SLOTS[2]);
  const [mode, setMode] = useState<string>(MODES[0]);
  const [name, setName] = useState("");

  const handleCategoryPick = (cat: ServiceCategoryKey) => {
    setCategory(cat);
    const first = SALON_SERVICES.find((s) => s.category === cat);
    if (first) setService(first.name);
  };

  const mailtoUrl = buildBookingMailto({ category, service, day, slot, mode, name });
  const optionalWa = buildOptionalWhatsAppUrl(
    `Hello As Hair Art, I would like to book ${service} (${category}) for ${day}, ${slot} — ${mode}.${name ? ` Name: ${name}` : ""}`
  );

  return (
    <section
      id="book"
      className="scroll-mt-24 bg-[#E3ECE6] py-20 text-[#081F1A] md:py-28"
    >
      <div className="wrap">
        <div className="mx-auto mb-10 max-w-[680px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D96B70]">
            4-Step Appointment Builder
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
            Plan your{" "}
            <span className="font-editorial font-normal italic text-[#0F5A49]">
              studio visit
            </span>
          </h2>
          <p className="mt-3 text-[15px] text-[#4F635C]">
            Pick your treatment and preferred slot, then confirm directly via
            phone call, email, or Instagram DM.
          </p>
        </div>

        <div className="mx-auto max-w-[760px]">
          <Stepper
            initialStep={1}
            backButtonText="Back"
            nextButtonText="Next Step"
            width="100%"
            theme="dark"
            accentColor="#9CE0C4"
            radius={24}
            style={
              {
                "--stepper-frame": "#081F1A",
                "--stepper-frame-edge": "rgba(156, 224, 196, 0.28)",
                "--stepper-frame-highlight": "rgba(156, 224, 196, 0.14)",
                "--stepper-frame-shadow": "0 28px 60px -24px rgba(8, 31, 26, 0.45)",
                "--stepper-tile": "linear-gradient(180deg, #133E34 0%, #0F332B 100%)",
                "--stepper-tile-edge": "rgba(156, 224, 196, 0.24)",
                "--stepper-tile-highlight": "rgba(156, 224, 196, 0.14)",
                "--stepper-well": "rgba(255, 255, 255, 0.06)",
                "--stepper-track": "rgba(156, 224, 196, 0.16)",
                "--stepper-ink": "#F5F3EE",
                "--stepper-muted": "rgba(198, 216, 209, 0.72)",
                "--stepper-faint": "rgba(156, 224, 196, 0.28)",
                "--stepper-solid": "#9CE0C4",
                "--stepper-solid-ink": "#081F1A",
              } as React.CSSProperties
            }
          >
            <Step title="Category" description="Choose what you need">
              <div className="grid grid-cols-2 gap-2.5 py-4 sm:grid-cols-3">
                {SERVICE_CATEGORIES.map((cat) => {
                  const active = cat === category;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryPick(cat)}
                      className={`min-h-[48px] cursor-pointer rounded-xl border px-3 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#9CE0C4] bg-[#9CE0C4] text-[#081F1A]"
                          : "border-[#9CE0C4]/25 bg-[#0F332B] text-[#F5F3EE] hover:border-[#9CE0C4]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </Step>

            <Step title="Service" description="Exact Justdial menu">
              <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-2">
                {servicesInCat.map((s) => {
                  const active = s.name === service;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setService(s.name)}
                      className={`min-h-[46px] cursor-pointer rounded-xl border px-4 text-left text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#9CE0C4] bg-[#9CE0C4] text-[#081F1A]"
                          : "border-[#9CE0C4]/22 bg-[#0F332B] text-[#F5F3EE] hover:border-[#9CE0C4]"
                      }`}
                    >
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </Step>

            <Step title="Timing" description="Day, slot & visit mode">
              <div className="space-y-4 py-4">
                <div>
                  <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-[#9CE0C4]">
                    Preferred Day
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {DAYS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDay(d)}
                        className={`min-h-[42px] cursor-pointer rounded-full border px-4 text-[13px] font-medium ${
                          d === day
                            ? "border-[#9CE0C4] bg-[#9CE0C4] text-[#081F1A]"
                            : "border-[#9CE0C4]/25 bg-[#0F332B] text-[#F5F3EE]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-[#9CE0C4]">
                    Time Window (Open 10 AM – 10 PM)
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSlot(t)}
                        className={`min-h-[42px] cursor-pointer rounded-full border px-3 text-[12px] font-medium tabular-nums ${
                          t === slot
                            ? "border-[#D96B70] bg-[#D96B70] text-white"
                            : "border-[#9CE0C4]/25 bg-[#0F332B] text-[#F5F3EE]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-[#9CE0C4]">
                    Visit Type
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {MODES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`min-h-[42px] cursor-pointer rounded-full border px-4 text-[13px] font-medium ${
                          m === mode
                            ? "border-[#9CE0C4] bg-[#9CE0C4] text-[#081F1A]"
                            : "border-[#9CE0C4]/25 bg-[#0F332B] text-[#F5F3EE]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Step>

            <Step title="Confirm" description="Send directly to the studio">
              <div className="space-y-4 py-4">
                <div className="rounded-xl border border-[#9CE0C4]/25 bg-[#0F332B] p-4 text-[14px]">
                  <p className="font-semibold text-[#F5F3EE]">{service}</p>
                  <p className="mt-1 text-[#C6D8D1]">
                    {category} · {day} · {slot}
                  </p>
                  <p className="text-[#C6D8D1]">{mode}</p>
                </div>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional)"
                  className="min-h-[46px] w-full rounded-xl border border-[#9CE0C4]/30 bg-[#0F332B] px-4 text-[14px] text-[#F5F3EE] placeholder:text-[#A6BEB5]/70"
                />

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <a href={SALON.telHref} className="btn-salon btn-mint tabular-nums">
                    <Phone className="h-4 w-4" />
                    <span>Call Studio</span>
                  </a>
                  <a href={mailtoUrl} className="btn-salon btn-rose">
                    <Mail className="h-4 w-4" />
                    <span>Email Request</span>
                  </a>
                  <a
                    href={optionalWa ?? SALON.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-salon btn-chrome-outline"
                  >
                    <Instagram className="h-4 w-4 text-[#9CE0C4]" />
                    <span>{optionalWa ? "WhatsApp" : "Instagram DM"}</span>
                  </a>
                </div>
              </div>
            </Step>
          </Stepper>
        </div>
      </div>
    </section>
  );
}
