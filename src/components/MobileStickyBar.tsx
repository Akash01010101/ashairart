"use client";

import React from "react";
import { Calendar, Instagram, Phone } from "lucide-react";
import { SALON } from "@/data/salon";

export function MobileStickyBar() {
  return (
    <nav
      aria-label="Quick salon actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#9CE0C4]/25 bg-[#081F1A]/94 px-3 pt-2.5 backdrop-blur-lg sm:hidden"
      style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
        <a href={SALON.telHref} className="btn-salon btn-mint !min-h-[44px] !px-3 !text-[13px]">
          <Phone className="h-4 w-4" />
          <span>Call</span>
        </a>
        <a href="#book" className="btn-salon btn-rose !min-h-[44px] !px-3 !text-[13px]">
          <Calendar className="h-4 w-4" />
          <span>Book</span>
        </a>
        <a
          href={SALON.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Instagram"
          className="btn-salon btn-chrome-outline !min-h-[44px] !w-[46px] !px-0"
        >
          <Instagram className="h-4 w-4 text-[#9CE0C4]" />
        </a>
      </div>
    </nav>
  );
}
