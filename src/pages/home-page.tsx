import { SeoHead } from "@/components/seo/seo-head";
import { HeroDitheringCard } from "@/components/hero/hero-dithering-card";
import { TrustIndicators } from "@/components/home/trust-indicators";
import { ServicesOverview } from "@/components/home/services-overview";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { CtaSection } from "@/components/home/cta-section";

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Nimtim Global Logistics | International Shipping from Nigeria"
        description="Nimtim Global Logistics - Reliable international shipping from Nigeria to 150+ countries. Freight forwarding, customs clearance, frozen shipments, and door-to-door delivery."
        path="/"
      />
      <HeroDitheringCard />
      <TrustIndicators />
      <ServicesOverview />
      <HowItWorks />
      <Testimonials />
      <CtaSection />
    </>
  );
}
