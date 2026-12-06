
import {
  Sprout,
  Handshake,
  Globe2,
} from "lucide-react";

import { contactDetails } from "./contactDetails";

/* ========================================
   BUSINESS LOCATION
======================================== */

const location = contactDetails.location;

export const businessLocation = {
  title: [
    location.city,
    location.district,
  ]
    .filter(Boolean)
    .join(", "),

  subtitle: [
    location.state,
    location.country,
  ]
    .filter(Boolean)
    .join(", "),

  fullLocation: [
    location.city,
    location.district,
    location.state,
    location.country,
  ]
    .filter(Boolean)
    .join(", "),
};

/* ========================================
   BUSINESS INFORMATION
======================================== */

export const businessInformation = {
  eyebrow: "OUR GEOGRAPHICAL ROOTS",

  title: "Local Roots.",

  highlight: "Global Vision.",

  description:
    "Rooted in Maharashtra's agricultural trading community, Sharanga Global Exports brings together generations of family experience and a vision to connect Indian agricultural produce with international business opportunities.",

  heritage:
    "30+ years of family experience in agricultural trade",

  businessFocus:
    "Fresh agricultural produce sourcing and international trade opportunities",

  locationNote:
    "The location shown represents our regional business roots, not a verified office or warehouse address. Please contact us before planning a business visit.",

  imageCaption:
    "Illustrative agricultural landscape",
};

/* ========================================
   BUSINESS STRENGTHS
======================================== */

export const businessLocationStrengths = [
  {
    id: "agricultural-heritage",

    icon: Sprout,

    title: "Agricultural Heritage",

    description:
      "Generations of family experience in agricultural trading and regional produce sourcing.",
  },

  {
    id: "regional-relationships",

    icon: Handshake,

    title: "Regional Relationships",

    description:
      "Agricultural sourcing opportunities supported by farmer and merchant relationships.",
  },

  {
    id: "international-vision",

    icon: Globe2,

    title: "International Vision",

    description:
      "Exploring opportunities to connect Indian agricultural produce with international buyers.",
  },
];

/* ========================================
   GOOGLE MAPS NAVIGATION
======================================== */

export function getBusinessLocationMapUrl() {
  const params = new URLSearchParams({
    api: "1",

    query: businessLocation.fullLocation,
  });

  return `https://www.google.com/maps/search/?${params.toString()}`;
}
