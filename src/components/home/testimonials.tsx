import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { testimonials as staticTestimonials } from "@/data/testimonials";
import { AnimateIn } from "@/components/ui/animate-in";
import { api } from "@/lib/api";

interface Testimonial {
  id: number | string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(staticTestimonials);

  useEffect(() => {
    api<Testimonial[]>("/testimonials")
      .then((data) => {
        if (data.length > 0) setTestimonials(data);
      })
      .catch(() => {});
  }, []);

  const loopedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center">
          <h2 className="text-3xl font-bold text-nimtim-navy sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Thousands of businesses and individuals trust Nimtim to deliver
            their shipments safely and on time.
          </p>
        </AnimateIn>
      </div>

      {/* Marquee container */}
      <div className="mt-12 relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />

        <div className="flex animate-marquee w-max gap-6 px-6">
          {loopedTestimonials.map((testimonial, i) => (
            <Card
              key={`${testimonial.id}-${i}`}
              className="w-[340px] shrink-0 border-none bg-white shadow-md sm:w-[380px]"
            >
              <CardContent className="pt-6">
                <Quote className="mb-4 size-8 text-nimtim-grey/30" />
                <p className="text-sm leading-relaxed text-nimtim-dark/80">
                  "{testimonial.quote}"
                </p>
                <div className="mt-4 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="size-4 fill-nimtim-grey text-nimtim-grey"
                    />
                  ))}
                </div>
                <div className="mt-4 border-t pt-4">
                  <p className="font-semibold text-nimtim-dark">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
