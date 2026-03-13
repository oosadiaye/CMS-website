import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { AnimateIn } from "@/components/ui/animate-in";
import { useSettings } from "@/hooks/use-settings";

export function CtaSection() {
  const { settings } = useSettings();

  const heading = settings.cta_heading || "Ready to Ship? Let's Get Started.";
  const subtitle = settings.cta_subtitle || "Whether you're shipping a single parcel or managing commercial freight, our team is ready to help. Get a free quote today.";

  let phone = "+2348060757237";
  if (settings.phones) {
    try {
      const phones = JSON.parse(settings.phones);
      if (Array.isArray(phones) && phones.length > 0) phone = phones[0];
    } catch {}
  }

  return (
    <section className="bg-nimtim-grey py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimateIn>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            {subtitle}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              render={<Link to="/contact" />}
              size="lg"
              className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white text-base px-8 py-6 rounded-xl"
            >
              Get a Free Quote <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button
              render={<a href={`tel:${phone}`} />}
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 text-base px-8 py-6 rounded-xl bg-white/5"
            >
              <Phone className="mr-2 size-5" /> Call Us Now
            </Button>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
