import { SeoHead } from "@/components/seo/seo-head";
import { BreadcrumbSchema } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { TrackingForm } from "@/components/tracking/tracking-form";

export function TrackingPage() {
  return (
    <>
      <SeoHead
        title="Track Your Shipment | Nimtim Global Logistics"
        description="Track your international shipment in real-time. Enter your tracking number to get instant status updates from Nimtim Global Logistics."
        path="/tracking"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nimtimlogistics.com/" },
          { name: "Track Shipment", url: "https://nimtimlogistics.com/tracking" },
        ]}
      />
      <PageHeader
        title="Track Your Shipment"
        subtitle="Enter your tracking number and select your carrier to get real-time updates on your shipment's status."
        imageUrl="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&q=80"
      />
      <TrackingForm />
    </>
  );
}
