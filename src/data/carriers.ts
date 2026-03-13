import type { Carrier } from "@/types";

export const carriers: Carrier[] = [
  {
    id: "dhl",
    name: "DHL Express",
    trackingUrlTemplate:
      "https://www.dhl.com/en/express/tracking.html?AWB={trackingNumber}&brand=DHL",
  },
  {
    id: "ups",
    name: "UPS",
    trackingUrlTemplate:
      "https://www.ups.com/track?tracknum={trackingNumber}",
  },
  {
    id: "fedex",
    name: "FedEx",
    trackingUrlTemplate:
      "https://www.fedex.com/fedextrack/?trknbr={trackingNumber}",
  },
  {
    id: "aramex",
    name: "Aramex",
    trackingUrlTemplate:
      "https://www.aramex.com/track/results?ShipmentNumber={trackingNumber}",
  },
  {
    id: "other",
    name: "Other Carrier",
    trackingUrlTemplate:
      "https://www.17track.net/en/track#nums={trackingNumber}",
  },
];
