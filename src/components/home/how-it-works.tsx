import { motion } from "framer-motion";
import { FileText, Truck, Globe } from "lucide-react";
import { AnimateIn } from "@/components/ui/animate-in";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Request a Quote",
    description:
      "Tell us what you're shipping, where it's going, and when you need it there. We'll provide a transparent, competitive quote within hours.",
  },
  {
    icon: Truck,
    step: "02",
    title: "We Handle the Logistics",
    description:
      "From pickup at your door to customs clearance and international transit — we manage every step so you don't have to.",
  },
  {
    icon: Globe,
    step: "03",
    title: "Delivered Worldwide",
    description:
      "Your shipment arrives safely at its destination with full tracking. We confirm delivery and keep you informed every step of the way.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-nimtim-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center">
          <h2 className="text-3xl font-bold text-nimtim-navy sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Shipping with Nimtim is simple. Three easy steps and your cargo is
            on its way.
          </p>
        </AnimateIn>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="relative text-center"
            >
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-12 hidden h-0.5 w-full translate-x-1/2 bg-nimtim-navy/10 md:block" />
              )}

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative mx-auto mb-6 flex size-24 items-center justify-center rounded-full bg-white shadow-md"
              >
                <item.icon className="size-10 text-nimtim-navy" />
                <span className="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-nimtim-grey text-sm font-bold text-white">
                  {item.step}
                </span>
              </motion.div>
              <h3 className="text-xl font-semibold text-nimtim-dark">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
