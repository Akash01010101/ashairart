import { SalonNav } from "@/components/SalonNav";
import { HeroSection } from "@/components/HeroSection";
import { RibbonManifestoSection } from "@/components/RibbonManifestoSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StudioFeatureSection } from "@/components/StudioFeatureSection";
import { MirrorIdentitySection } from "@/components/MirrorIdentitySection";
import { LookbookSection } from "@/components/LookbookSection";
import { BookingStepperSection } from "@/components/BookingStepperSection";
import { VisitFooterSection } from "@/components/VisitFooterSection";
import { MobileStickyBar } from "@/components/MobileStickyBar";

export default function HomePage() {
  return (
    <>
      <SalonNav />
      <main id="main-content">
        <HeroSection />
        <RibbonManifestoSection />
        <ServicesSection />
        <StudioFeatureSection />
        <MirrorIdentitySection />
        <LookbookSection />
        <BookingStepperSection />
      </main>
      <VisitFooterSection />
      <MobileStickyBar />
    </>
  );
}
