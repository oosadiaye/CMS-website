import { SeoHead } from "@/components/seo/seo-head";
import { BreadcrumbSchema } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { ServicesList } from "@/components/services/services-list";

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Our Services | Nimtim Global Logistics"
        description="International shipping services from Nigeria — air & sea freight, frozen shipments, DHL express, customs clearance, haulage, and warehousing."
        path="/services"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nimtimlogistics.com/" },
          { name: "Our Services", url: "https://nimtimlogistics.com/services" },
        ]}
      />
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive logistics solutions for every shipping need — from express parcels to full container loads."
        imageUrl="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&q=80"
      />
      <ServicesList />
    </>
  );
}
