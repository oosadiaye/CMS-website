import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Package, Globe, Clock, Award } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useSettings } from "@/hooks/use-settings";

interface Stat {
  icon: LucideIcon;
  target: number;
  suffix: string;
  prefix: string;
  decimals: number;
  label: string;
}

const defaultStats: Stat[] = [
  { icon: Package, target: 15000, suffix: "+", prefix: "", decimals: 0, label: "Shipments Delivered" },
  { icon: Globe, target: 150, suffix: "+", prefix: "", decimals: 0, label: "Countries Reached" },
  { icon: Clock, target: 8, suffix: "+", prefix: "", decimals: 0, label: "Years of Experience" },
  { icon: Award, target: 99.2, suffix: "%", prefix: "", decimals: 1, label: "On-Time Delivery" },
];

const iconMap: Record<string, LucideIcon> = { Package, Globe, Clock, Award };

function AnimatedCounter({
  target,
  suffix,
  prefix,
  decimals,
  isVisible,
}: {
  target: number;
  suffix: string;
  prefix: string;
  decimals: number;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const startTime = performance.now();

    function tick() {
      const now = performance.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(tick);
  }, [isVisible, target]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : Math.floor(count).toLocaleString();

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function TrustIndicators() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { settings } = useSettings();

  // Parse stats from API or use defaults
  const stats: Stat[] = (() => {
    if (settings.stats) {
      try {
        const parsed = JSON.parse(settings.stats);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((s: any, i: number) => ({
            icon: iconMap[s.icon] || defaultStats[i]?.icon || Package,
            target: s.target ?? 0,
            suffix: s.suffix ?? "",
            prefix: s.prefix ?? "",
            decimals: s.decimals ?? 0,
            label: s.label ?? "",
          }));
        }
      } catch {}
    }
    return defaultStats;
  })();

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-y bg-nimtim-light py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col items-center text-center"
            >
              <stat.icon className="mb-3 size-8 text-nimtim-grey" />
              <span className="text-3xl font-bold text-nimtim-navy sm:text-4xl">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  decimals={stat.decimals}
                  isVisible={isVisible}
                />
              </span>
              <span className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
