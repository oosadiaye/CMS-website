import { SeoHead } from "@/components/seo/seo-head";
import { BreadcrumbSchema } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { CompanyStory } from "@/components/about/company-story";
import { MissionVision } from "@/components/about/mission-vision";
import { WhyChooseUs } from "@/components/about/why-choose-us";

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us | Nimtim Global Logistics"
        description="Learn about Nimtim Global Logistics — Nigeria's trusted partner for international shipping, freight forwarding, and customs clearance since 2016."
        path="/about"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nimtimlogistics.com/" },
          { name: "About Us", url: "https://nimtimlogistics.com/about" },
        ]}
      />
      <PageHeader
        title="About Nimtim Global Logistics"
        subtitle="Your trusted partner for international shipping from Nigeria to the world."
        imageUrl="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80"
      />
      <CompanyStory />
      <MissionVision />
      <WhyChooseUs />
    </>
  );
}
