import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { carriers } from "@/data/carriers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search, AlertCircle, HelpCircle } from "lucide-react";

export function TrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [carrierId, setCarrierId] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number.");
      return;
    }

    if (!carrierId) {
      setError("Please select a carrier.");
      return;
    }

    const carrier = carriers.find((c) => c.id === carrierId);
    if (!carrier) {
      setError("Invalid carrier selected.");
      return;
    }

    const url = carrier.trackingUrlTemplate.replace(
      "{trackingNumber}",
      encodeURIComponent(trackingNumber.trim())
    );
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8"
      >
        <Card className="border-none shadow-lg">
          <CardContent className="p-8 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="tracking-number" className="text-base font-medium">
                  Tracking Number
                </Label>
                <Input
                  id="tracking-number"
                  type="text"
                  placeholder="Enter your tracking number (e.g., 1Z999AA10123456784)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="carrier" className="text-base font-medium">
                  Select Carrier
                </Label>
                <Select value={carrierId} onValueChange={(val) => setCarrierId(val ?? "")}>
                  <SelectTrigger id="carrier" className="h-12 w-full text-base border-2">
                    <SelectValue placeholder="Choose your shipping carrier" />
                  </SelectTrigger>
                  <SelectContent>
                    {carriers.map((carrier) => (
                      <SelectItem key={carrier.id} value={carrier.id}>
                        {carrier.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  <AlertCircle className="size-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full bg-nimtim-navy hover:bg-nimtim-navy-dark text-white text-base h-12"
              >
                <Search className="mr-2 size-5" />
                Track Shipment
              </Button>
            </form>

            <div className="mt-8 rounded-lg bg-nimtim-light p-4">
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-0.5 size-5 shrink-0 text-nimtim-navy" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-nimtim-dark">
                    Need help tracking?
                  </p>
                  <p className="mt-1">
                    Your tracking number is provided in the shipping confirmation
                    email. If you don't have it, please{" "}
                    <Link
                      to="/contact"
                      className="font-medium text-nimtim-grey hover:underline"
                    >
                      contact our support team
                    </Link>{" "}
                    with your order details.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
