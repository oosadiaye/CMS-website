import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Globe,
  Ship,
  FileCheck,
  Truck,
  ArrowRight,
} from "lucide-react";
import { AnimateIn } from "@/components/ui/animate-in";

const featuredServices = [
  {
    icon: Globe,
    title: "International Shipping",
    description:
      "Ship from Nigeria to the UK, USA, Canada, and 150+ countries with door-to-door delivery and real-time tracking.",
  },
  {
    icon: Ship,
    title: "Air & Sea Freight",
    description:
      "Flexible freight solutions for cargo of any size — from express air shipments to cost-effective full container loads.",
  },
  {
    icon: FileCheck,
    title: "Customs Clearance",
    description:
      "Licensed customs brokers handle all documentation, duties, and compliance for hassle-free import and export.",
  },
  {
    icon: Truck,
    title: "Haulage & Warehousing",
    description:
      "Secure inland transport and climate-controlled storage facilities across Lagos and Port Harcourt.",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center">
          <h2 className="text-3xl font-bold text-nimtim-navy sm:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From a single parcel to full container loads, we provide end-to-end
            logistics solutions tailored to your needs.
          </p>
        </AnimateIn>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.12,
                ease: [0.25, 0.4, 0.25, 1],
              }}
            >
              <Card className="group h-full border-none bg-white shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                  <div className="mb-3 flex size-12 items-center justify-center rounded-lg bg-nimtim-light transition-colors duration-300 group-hover:bg-nimtim-grey">
                    <service.icon className="size-6 text-nimtim-navy transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <CardTitle className="text-lg text-nimtim-dark">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center text-sm font-medium text-nimtim-grey transition-colors hover:text-nimtim-grey-dark"
                  >
                    Learn More{" "}
                    <ArrowRight className="ml-1 size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
