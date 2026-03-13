import { SeoHead } from "@/components/seo/seo-head";
import { BreadcrumbSchema, LocalBusinessSchema } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";
import { AnimateIn } from "@/components/ui/animate-in";

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us | Nimtim Global Logistics"
        description="Get in touch with Nimtim Global Logistics. Visit our Lagos office, call us, or send a message for shipping quotes and inquiries."
        path="/contact"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nimtimlogistics.com/" },
          { name: "Contact Us", url: "https://nimtimlogistics.com/contact" },
        ]}
      />
      <LocalBusinessSchema />
      <PageHeader
        title="Contact Us"
        subtitle="Have a question or need a shipping quote? We'd love to hear from you."
        imageUrl="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
            <AnimateIn direction="left" className="lg:col-span-3">
              <ContactForm />
            </AnimateIn>
            <AnimateIn direction="right" delay={0.2} className="lg:col-span-2">
              <ContactInfo />
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
