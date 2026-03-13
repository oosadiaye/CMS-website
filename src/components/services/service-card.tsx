import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  Ship,
  Snowflake,
  Zap,
  Plane,
  Home,
  FileCheck,
  Warehouse,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Ship,
  Snowflake,
  Zap,
  Plane,
  Home,
  FileCheck,
  Warehouse,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Globe;
  const isReversed = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.4, 0.25, 1],
      }}
    >
      <Card className="overflow-hidden rounded-[10px] border-none ring-0 p-0 gap-0 bg-white shadow-md">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 ${
            isReversed ? "lg:[direction:rtl]" : ""
          }`}
        >
          <div className="relative h-64 lg:h-full min-h-[280px] overflow-hidden">
            <img
              src={service.imageUrl}
              alt={service.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute left-4 top-4 lg:[direction:ltr]">
              <Badge className="bg-nimtim-grey text-white border-none">
                <Icon className="mr-1 size-3" />
                {service.title}
              </Badge>
            </div>
          </div>

          <CardContent className="flex flex-col justify-center p-8 lg:p-10 lg:[direction:ltr]">
            <h3 className="text-2xl font-bold text-nimtim-navy">
              {service.title}
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {service.description}
            </p>
            <ul className="mt-6 space-y-2">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-nimtim-dark"
                >
                  <CheckCircle className="mt-0.5 size-4 shrink-0 text-nimtim-grey" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                render={<Link to="/contact" />}
                className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white"
              >
                Request a Quote <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}
