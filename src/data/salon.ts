export type ServiceCategoryKey =
  | "Hair Care"
  | "Skin Care"
  | "Makeup"
  | "Grooming"
  | "Hair Removal"
  | "Mehandi & Tattoo";

export type SalonService = {
  id: string;
  name: string;
  category: ServiceCategoryKey;
  note?: string;
};

export type SalonPhoto = {
  id: string;
  src: string;
  alt: string;
  label: string;
  group: "ambience" | "exterior" | "work";
  width: number;
  height: number;
};

/**
 * Single verified source of truth for As Hair Art (Unisex) — Indralok Phase 2, Bhayandar East.
 * Sourced strictly from the live Justdial listing (022PXX22-XX22-130403160554-T4V9_BZDET).
 * Zero invented prices, stats, reviews, or phone numbers.
 */
export const SALON = {
  name: "As Hair Art",
  fullName: "As Hair Art (Unisex)",
  tagline: "Unisex Hair, Skin, Makeup & Grooming Studio",
  proprietor: "Mr Ashish",
  establishedYear: 2014,
  yearsInBusiness: 12,
  staffCountLabel: "Less than 10",
  priceCategory: "Economy",
  highlights: ["Home Services Offered", "Facial", "Bridal Makeup"],
  badges: ["Claimed", "12 Years in Business", "Available Now"],
  summary:
    "Unisex salon offering expert services in hair styling, hair cut, hair wash, basic makeup and party makeup.",
  addressLine1: "Shop No 1, Ram Krishna Co Operative Housing Society",
  addressLine2: "Opposite Binisha, Indralok Phase 2",
  addressLine3: "Bhayandar East, Thane - 401105, Maharashtra",
  addressShort: "Indralok Phase 2, Bhayandar East",
  landmark: "Opposite Binisha, Indralok Phase 2",
  postalCode: "401105",
  coordinates: {
    lat: 19.3024565,
    lng: 72.864477,
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=19.3024565,72.864477",
  phoneDisplay: "+91 98205 39336",
  telHref: "tel:+919820539336",
  // Verified directly from the salon's own storefront fascia signboard photo (Ashish · 9820539336)
  whatsappNumber: "919820539336",
  justdialPhoneDisplay: "07947420738",
  email: "vs4571315@gmail.com",
  mailtoHref: "mailto:vs4571315@gmail.com",
  instagramHandle: "@as_hair_art_unisex_salon",
  instagramUrl: "https://instagram.com/as_hair_art_unisex_salon",
  justdialUrl: "https://www.justdial.com/DT-43A7RRX2",
  rating: {
    average: 4.2,
    total: 5,
  },
  hoursNote: "Holiday note: Hours may be affected on New Year's Day (1 Jan).",
  hours: [
    { day: "Monday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
    { day: "Tuesday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
    { day: "Wednesday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
    { day: "Thursday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
    { day: "Friday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
    { day: "Saturday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
    { day: "Sunday", open: "10:00 AM", close: "10:00 PM", openMin: 600, closeMin: 1320 },
  ],
  paymentModes: [
    { id: "upi", label: "UPI", sub: "Instant scan & pay" },
    { id: "card", label: "Visa / Master / RuPay", sub: "Debit & credit cards" },
    { id: "netbanking", label: "Net Banking", sub: "Direct bank transfer" },
    { id: "cash", label: "Cash", sub: "Pay at reception" },
  ],
} as const;

export const SERVICE_CATEGORIES: ServiceCategoryKey[] = [
  "Hair Care",
  "Skin Care",
  "Makeup",
  "Grooming",
  "Hair Removal",
  "Mehandi & Tattoo",
];

// All 28 individual treatment services + 3 verified attributes (Unisex, Economy, Home Services Offered) = 31 total Justdial entries
export const SALON_SERVICES: SalonService[] = [
  // Hair Care (12)
  { id: "h1", name: "Creative Hair Cut", category: "Hair Care" },
  { id: "h2", name: "Advance Hair Cut", category: "Hair Care" },
  { id: "h3", name: "Basic Hair Cut", category: "Hair Care" },
  { id: "h4", name: "Hair Cut", category: "Hair Care" },
  { id: "h5", name: "Hair Cut - Trim", category: "Hair Care" },
  { id: "h6", name: "Kids Hair Cut", category: "Hair Care" },
  { id: "h7", name: "Hairstyling", category: "Hair Care" },
  { id: "h8", name: "Hair Ironing", category: "Hair Care" },
  { id: "h9", name: "Hair Straightening", category: "Hair Care" },
  { id: "h10", name: "Hair Rebonding", category: "Hair Care" },
  { id: "h11", name: "Hair Treatment - Keratine Cysteine", category: "Hair Care" },
  { id: "h12", name: "Hair Extension", category: "Hair Care" },

  // Skin Care (5)
  { id: "s1", name: "Gold Facial", category: "Skin Care" },
  { id: "s2", name: "Facial", category: "Skin Care" },
  { id: "s3", name: "Clean Up", category: "Skin Care" },
  { id: "s4", name: "Bleaching", category: "Skin Care" },
  { id: "s5", name: "Skin Treatment", category: "Skin Care" },

  // Makeup (4)
  { id: "m1", name: "Bridal Package", category: "Makeup", note: "Highlight" },
  { id: "m2", name: "Bridal Makeup", category: "Makeup", note: "Highlight" },
  { id: "m3", name: "Party Makeup", category: "Makeup" },
  { id: "m4", name: "Basic Makeup", category: "Makeup" },

  // Grooming (2)
  { id: "g1", name: "Beard Trimming", category: "Grooming" },
  { id: "g2", name: "Shaving", category: "Grooming" },

  // Hair Removal (2)
  { id: "r1", name: "Threading - Eyebrows", category: "Hair Removal" },
  { id: "r2", name: "Threading - Forehead", category: "Hair Removal" },

  // Mehandi & Tattoo (3)
  { id: "t1", name: "Bridal Mehandi", category: "Mehandi & Tattoo" },
  { id: "t2", name: "Basic Mehandi", category: "Mehandi & Tattoo" },
  { id: "t3", name: "Colour Tattoo", category: "Mehandi & Tattoo" },
];

export const SALON_PHOTOS: SalonPhoto[] = [
  { id: "hero", src: "/images/salon-hero.jpg", alt: "As Hair Art Unisex green-wall interior, stocked shelves, wash station and salon chair", label: "Signature Studio Interior", group: "ambience", width: 1200, height: 1600 },
  { id: "wide", src: "/images/salon-wide.jpg", alt: "Wide interior view of As Hair Art Unisex salon in Indralok Phase 2", label: "Main Styling Floor", group: "ambience", width: 1600, height: 1200 },
  { id: "haircut", src: "/images/salon-haircut.jpg", alt: "Haircut in progress at As Hair Art Unisex salon", label: "Live Hair Styling", group: "work", width: 1200, height: 900 },
  { id: "stations", src: "/images/salon-stations.jpg", alt: "Styling mirrors and dark shelves on green accent wall", label: "Mirror Stations", group: "ambience", width: 1200, height: 900 },
  { id: "reception", src: "/images/salon-reception.jpg", alt: "Reception desk inside As Hair Art Unisex salon", label: "Reception Desk", group: "ambience", width: 1200, height: 900 },
  { id: "shelves", src: "/images/salon-shelves.jpg", alt: "Haircare and treatment bottles lined on black floating shelves", label: "Treatment Wall", group: "ambience", width: 1200, height: 1600 },
  { id: "front", src: "/images/salon-front.jpg", alt: "Storefront glass entrance of As Hair Art Unisex in Indralok Phase 2", label: "Storefront Entrance", group: "exterior", width: 1200, height: 900 },
  { id: "sign", src: "/images/salon-sign.jpg", alt: "Straight-on black fascia signboard reading AS Hair Art Unisex Salon", label: "AS Hair Art Fascia", group: "exterior", width: 1400, height: 788 },
  { id: "opening", src: "/images/salon-opening.jpg", alt: "Salon doorway decorated with balloon arch", label: "Celebration Entrance", group: "exterior", width: 1200, height: 1600 },
  { id: "mirror-alt", src: "/images/salon-mirror-alt.jpg", alt: "Alternate angle of salon mirrors and shelves", label: "Studio Angle", group: "ambience", width: 1200, height: 1600 },
  { id: "window", src: "/images/salon-window.jpg", alt: "Storefront glass posters for salon services", label: "Studio Window", group: "exterior", width: 1200, height: 900 },
  { id: "sign-day", src: "/images/salon-sign-day.jpg", alt: "Daylight view of AS Hair Art signboard", label: "Daylight Signage", group: "exterior", width: 1200, height: 900 },
  { id: "sign-angle", src: "/images/salon-sign-angle.jpg", alt: "Angled close-up of AS Hair Art Unisex signboard", label: "Signage Detail", group: "exterior", width: 1200, height: 900 },
  { id: "sign-close", src: "/images/salon-sign-close.jpg", alt: "Close-up of AS logo on black storefront board", label: "AS Emblem", group: "exterior", width: 1200, height: 900 },
  { id: "sign-dark", src: "/images/salon-sign-dark.jpg", alt: "Evening storefront signage view", label: "Evening Fascia", group: "exterior", width: 1200, height: 900 },
  { id: "street-alt", src: "/images/salon-street-alt.jpg", alt: "Street-facing exterior view of As Hair Art", label: "Indralok Street View", group: "exterior", width: 1200, height: 1600 },
  { id: "exterior-old", src: "/images/salon-exterior-old.jpg", alt: "Earlier exterior storefront photo of As Hair Art", label: "Heritage Storefront", group: "exterior", width: 1200, height: 900 },
  { id: "sign-crop", src: "/images/salon-sign-crop.jpg", alt: "Side view of Hair Art Unisex signboard", label: "Exterior View", group: "exterior", width: 1200, height: 900 },
];

export function getSalonOpenStatus(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const day = parts.find((p) => p.type === "weekday")?.value ?? "Monday";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 10);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const mins = (hour === 24 ? 0 : hour) * 60 + minute;
  const isOpen = mins >= 600 && mins < 1320;

  return {
    day,
    isOpen,
    label: isOpen ? "Open now · Closes 10:00 PM" : "Closed · Opens 10:00 AM",
    timeFormatted: new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(now),
  };
}

export function buildBookingMailto(params: {
  category: string;
  service: string;
  day: string;
  slot: string;
  mode: string;
  name?: string;
}) {
  const subject = encodeURIComponent(`Appointment Request: ${params.service} — As Hair Art`);
  const body = encodeURIComponent(
    [
      `Hello Mr Ashish / As Hair Art team,`,
      ``,
      `I would like to request an appointment:`,
      `• Category: ${params.category}`,
      `• Service: ${params.service}`,
      `• Preferred Day: ${params.day}`,
      `• Preferred Time: ${params.slot}`,
      `• Visit Type: ${params.mode}`,
      ...(params.name?.trim() ? [`• Name: ${params.name.trim()}`] : []),
      ``,
      `Please confirm availability. Thank you!`,
    ].join("\n")
  );
  return `mailto:${SALON.email}?subject=${subject}&body=${body}`;
}

export function buildOptionalWhatsAppUrl(text: string): string | null {
  if (!SALON.whatsappNumber) return null;
  return `https://wa.me/${SALON.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
