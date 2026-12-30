import type { Metadata, Viewport } from "next";
import { SALON } from "@/data/salon";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#081F1A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.justdial.com"),
  title: `${SALON.fullName} — Hair, Skin, Makeup & Grooming | Bhayandar East`,
  description:
    "As Hair Art (Unisex), Indralok Phase 2, Bhayandar East — Est. 2014 (12 years in business). Hair cuts, keratine cysteine, rebonding, bridal makeup, facials, mehandi & home services.",
  openGraph: {
    title: `${SALON.fullName} | Indralok Phase 2, Bhayandar East`,
    description:
      "Unisex salon since 2014 offering hair styling, keratine, bridal makeup, facials, grooming, mehandi & home services. Open daily 10 AM – 10 PM.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/salon-hero.jpg",
        width: 1200,
        height: 1600,
        alt: "As Hair Art Unisex salon interior in Indralok Phase 2, Bhayandar East",
      },
    ],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23081F1A'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%239CE0C4' font-family='sans-serif' font-weight='700' font-size='26'%3EAS%3C/text%3E%3C/svg%3E",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SALON.fullName,
  foundingDate: "2014",
  telephone: SALON.phoneDisplay,
  email: SALON.email,
  priceRange: SALON.priceCategory,
  sameAs: [SALON.instagramUrl, SALON.justdialUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SALON.addressLine1}, ${SALON.addressLine2}`,
    addressLocality: "Bhayandar East, Thane",
    addressRegion: "Maharashtra",
    postalCode: SALON.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SALON.coordinates.lat,
    longitude: SALON.coordinates.lng,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SALON.rating.average,
    ratingCount: SALON.rating.total,
    bestRating: 5,
    worstRating: 1,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Instrument+Serif:ital@0;1&family=Onest:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#9CE0C4] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#081F1A]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
