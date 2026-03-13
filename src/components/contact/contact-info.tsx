import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useSettings } from "@/hooks/use-settings";

export function ContactInfo() {
  const { settings } = useSettings();

  const address = settings.address || "4, Aremu Lawal Street, OFF Funsho Owoyemi, Jankara, Ahmadiya, Ojokoro, Lagos, Nigeria";
  const email = settings.email || "info@nimtimlogistics.com";
  const businessHours = settings.business_hours || "Monday – Friday: 8:00 AM – 6:00 PM (WAT)";

  let phones: string[] = ["+2348060757237", "+2348154702424"];
  if (settings.phones) {
    try {
      const parsed = JSON.parse(settings.phones);
      if (Array.isArray(parsed) && parsed.length > 0) phones = parsed;
    } catch {}
  }

  const contactDetails = [
    {
      icon: MapPin,
      title: "Office Address",
      lines: [address],
    },
    {
      icon: Phone,
      title: "Phone",
      lines: phones,
      hrefs: phones.map((p) => `tel:${p}`),
    },
    {
      icon: Mail,
      title: "Email",
      lines: [email],
      hrefs: [`mailto:${email}`],
    },
    {
      icon: Clock,
      title: "Business Hours",
      lines: [businessHours],
    },
  ];

  return (
    <div className="space-y-6">
      {contactDetails.map((detail) => (
        <Card key={detail.title} className="border-none shadow-md">
          <CardContent className="flex gap-4 p-5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-nimtim-light">
              <detail.icon className="size-5 text-nimtim-navy" />
            </div>
            <div>
              <h3 className="font-semibold text-nimtim-dark">{detail.title}</h3>
              <div className="mt-1 space-y-0.5">
                {detail.lines.map((line, i) =>
                  detail.hrefs?.[i] ? (
                    <a
                      key={line}
                      href={detail.hrefs[i]}
                      className="block text-sm text-muted-foreground hover:text-nimtim-grey"
                    >
                      {line}
                    </a>
                  ) : (
                    <p key={line} className="text-sm text-muted-foreground">
                      {line}
                    </p>
                  )
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Google Map */}
      <Card className="overflow-hidden border-none shadow-md">
        <iframe
          title="Nimtim Global Logistics Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.8!2d3.3!3d6.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s4%2C+Aremu+Lawal+Street%2C+OFF+Funsho+Owoyemi%2C+Jankara%2C+Ahmadiya%2C+Ojokoro%2C+Lagos%2C+Nigeria!5e0!3m2!1sen!2sng!4v1710000000000"
          width="100%"
          height="220"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full"
        />
      </Card>
    </div>
  );
}
