import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { useSettings } from "@/hooks/use-settings";

export function HeroDitheringCard() {
  const { settings } = useSettings();

  const heading = settings.hero_heading || "Ship Anywhere in the World from";
  const highlight = settings.hero_highlight || "Nigeria";
  const subtitle = settings.hero_subtitle || "Reliable international logistics for businesses and individuals. Door-to-door delivery, customs clearance, and real-time tracking across 150+ countries.";
  const ctaPrimary = settings.hero_cta_primary || "Get a Free Quote";
  const ctaSecondary = settings.hero_cta_secondary || "Track Your Shipment";
  const bgImage = settings.hero_background_image || "https://images.unsplash.com/photo-1559297434-fae8a1916a79?w=1920&q=80";

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden h-auto min-h-0 py-[50px] sm:h-[90vh] sm:min-h-[600px] sm:py-0">
      {/* Background Image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img src={bgImage} alt="" className="h-full w-full object-cover" loading="eager" decoding="async" />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-b from-nimtim-navy/80 via-nimtim-navy/60 to-nimtim-navy/80"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 sm:mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur-sm"
        >
          Trusted by 15,000+ shippers across Nigeria
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          {heading}{" "}
          <span className="relative inline-block">
            <span className="absolute inset-0 -skew-y-2 rounded-md bg-nimtim-grey" aria-hidden="true" />
            <span className="relative px-3 py-1">{highlight}</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-white/90 lg:text-xl"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-6 sm:mt-10 flex flex-col items-center justify-center gap-3 sm:gap-4 sm:flex-row"
        >
          <Button
            render={<Link to="/contact" />}
            size="lg"
            className="bg-nimtim-grey hover:bg-nimtim-grey-dark text-white text-base px-8 py-6 rounded-xl"
          >
            {ctaPrimary} <ArrowRight className="ml-2 size-5" />
          </Button>
          <Button
            render={<Link to="/tracking" />}
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 text-base px-8 py-6 rounded-xl bg-white/5 backdrop-blur-sm"
          >
            <Search className="mr-2 size-5" /> {ctaSecondary}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
