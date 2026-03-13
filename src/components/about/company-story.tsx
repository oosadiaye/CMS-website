import { AnimateIn } from "@/components/ui/animate-in";

export function CompanyStory() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <AnimateIn direction="left">
            <h2 className="text-3xl font-bold text-nimtim-navy sm:text-4xl">
              Our Story
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Nimtim Global Logistics was founded with a clear mission: to
                solve the challenges of international shipping from Nigeria. Too
                many businesses and individuals struggled with unreliable
                carriers, opaque pricing, and customs delays that turned simple
                shipments into weeks-long ordeals.
              </p>
              <p>
                Starting from a small office in Victoria Island, Lagos, we built
                relationships with global carriers including DHL, UPS, and
                FedEx, while developing deep expertise in Nigerian customs
                regulations — from NAFDAC compliance for food exports to SON
                requirements for manufactured goods.
              </p>
              <p>
                Today, Nimtim serves thousands of clients across Nigeria,
                shipping to over 150 countries. From frozen food exports to the
                UK, to commercial cargo bound for Toronto and Calgary, to
                personal parcels heading to loved ones in Houston — we handle it
                all with the care and reliability our clients have come to
                expect.
              </p>
            </div>
          </AnimateIn>
          <AnimateIn direction="right">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
              alt="Container port with cargo ships and cranes"
              className="h-full w-full rounded-[10px] object-cover"
            />
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
