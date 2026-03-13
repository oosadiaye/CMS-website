import { motion } from "framer-motion";
import {
  MapPin,
  Globe,
  DollarSign,
  BarChart3,
  Shield,
  HeadphonesIcon,
} from "lucide-react";
import { AnimateIn } from "@/components/ui/animate-in";

const reasons = [
  {
    icon: MapPin,
    title: "Nigerian Expertise",
    description:
      "Deep understanding of Nigerian customs, NAFDAC, SON regulations, and the unique challenges of shipping from West Africa.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description:
      "Partnerships with DHL, UPS, FedEx, and regional carriers give us reach across 150+ countries worldwide.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprises. We provide clear, all-inclusive quotes upfront so you know exactly what you're paying.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Tracking",
    description:
      "Track your shipment at every stage — from pickup in Nigeria to final delivery at the destination, with SMS and email updates.",
  },
  {
    icon: Shield,
    title: "Customs Specialists",
    description:
      "Licensed customs brokers who handle documentation, duties, and compliance so your goods clear without delays or penalties.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description:
      "A responsive team available by phone, email, and WhatsApp to answer questions and resolve issues quickly.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center">
          <h2 className="text-3xl font-bold text-nimtim-navy sm:text-4xl">
            Why Choose Nimtim?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We combine local expertise with global reach to deliver logistics
            solutions you can count on.
          </p>
        </AnimateIn>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="flex gap-4"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-nimtim-light transition-colors duration-300 hover:bg-nimtim-grey group">
                <reason.icon className="size-6 text-nimtim-navy transition-colors duration-300 group-hover:text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-nimtim-dark">
                  {reason.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
