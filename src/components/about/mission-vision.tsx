import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

export function MissionVision() {
  return (
    <section className="bg-nimtim-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full border-none bg-white shadow-md">
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-lg bg-nimtim-navy">
                  <Target className="size-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-nimtim-navy">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  To empower Nigerian businesses and individuals with world-class
                  logistics solutions that bridge borders and build trust. We are
                  committed to making international shipping from Nigeria as
                  simple, transparent, and reliable as it should be — removing
                  barriers so our clients can focus on what matters most.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Card className="h-full border-none bg-white shadow-md">
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-lg bg-nimtim-grey">
                  <Eye className="size-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-nimtim-navy">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  To be West Africa's most trusted international logistics
                  partner, known for reliability, transparency, and innovation.
                  We envision a future where shipping from Nigeria to anywhere in
                  the world is as seamless as sending a local package — and we're
                  building that future every day.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
