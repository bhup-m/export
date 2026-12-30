import drumsticksImage from "../assets/images/products/drumsticks.webp";
import grapesImage from "../assets/images/products/grapes.webp";
import maizeImage from "../assets/images/products/maize.webp";
import mangoImage from "../assets/images/products/mango.webp";
import garlicImage from "../assets/images/products/garlic.webp";
import gingerImage from "../assets/images/products/ginger.webp";
import turmericImage from "../assets/images/products/fresh-turmeric.webp";
import guavaImage from "../assets/images/products/guava.webp";
import bottleGourdImage from "../assets/images/products/bottle-gourd.webp";
import groundnutsImage from "../assets/images/products/groundnuts.webp";

// Draft catalogue entries. Confirm actual varieties, grades, availability,
// packing, quantities and destination requirements before accepting orders.
// Generated images are illustrative and do not depict verified shipments.

export const additionalProducts = [
  {
    id: 7,
    name: "Fresh Drumsticks",
    slug: "drumsticks",
    category: "vegetables",
    categoryLabel: "Vegetables",
    image: drumsticksImage,
    gallery: [drumsticksImage],
    description:
      "Fresh green moringa pods, commonly known as drumsticks, used in a variety of traditional cuisines.",
    longDescription:
      "Drumsticks are elongated edible moringa pods used in curries, soups and other preparations. Sourcing enquiries can specify pod length, tenderness, maturity and packing requirements.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to seasonal availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Fresh Moringa Pods" },
      { label: "Origin", value: "India" },
      { label: "Colour", value: "Green" },
      { label: "Pod Length", value: "As per buyer requirement" },
      { label: "Tenderness and Grade", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Produce Packaging (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: [
      "Edible moringa pods",
      "Length-based selection",
      "Traditional culinary applications",
    ],
    searchKeywords: ["drumstick", "drumsticks", "moringa", "moringa pods", "sahjan", "shevga"],
  },
  {
    id: 8,
    name: "Fresh Grapes",
    slug: "grapes",
    category: "fruits",
    categoryLabel: "Fruits",
    image: grapesImage,
    gallery: [grapesImage],
    description:
      "Fresh Indian table grapes, with variety, berry size and maturity specified according to buyer needs.",
    longDescription:
      "Table grapes are a popular fresh fruit for retail and wholesale markets. Enquiries can specify the required variety, seeded or seedless preference, berry diameter, maturity and packing format, subject to sourcing availability.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to seasonal availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Fresh Table Grapes" },
      { label: "Origin", value: "India" },
      { label: "Variety", value: "On request" },
      { label: "Seeded / Seedless", value: "To be agreed" },
      { label: "Berry Diameter", value: "As per buyer requirement" },
      { label: "Maturity / Brix", value: "To be agreed and verified" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Fruit Cartons (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Fresh table fruit", "Variety-based sourcing enquiries", "Berry size requirements"],
    searchKeywords: ["grape", "grapes", "table grapes", "green grapes", "angoor", "draksha"],
  },
  {
    id: 9,
    name: "Maize",
    slug: "maize",
    category: "grains",
    categoryLabel: "Grains",
    image: maizeImage,
    gallery: [maizeImage],
    description:
      "Indian yellow maize grain for enquiries based on intended use, grain quality and buyer specifications.",
    longDescription:
      "Maize is a versatile cereal grain with food, feed and processing applications. The intended application, grain quality, moisture requirements and applicable destination requirements must be agreed before sourcing.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to sourcing availability and applicable requirements.",
    },
    specifications: [
      { label: "Product", value: "Dry Yellow Maize Grain" },
      { label: "Origin", value: "India" },
      { label: "Intended Use", value: "To be agreed" },
      { label: "Grade", value: "To be agreed" },
      { label: "Moisture", value: "To be agreed and verified" },
      { label: "Foreign Matter", value: "To be agreed and verified" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Bulk Grain Bags (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Yellow maize grain", "Quality-specific sourcing enquiries", "Multiple potential applications"],
    searchKeywords: ["maize", "corn", "yellow maize", "dry corn", "grain", "makka", "maka"],
  },
  {
    id: 10,
    name: "Fresh Mango",
    slug: "mango",
    category: "fruits",
    categoryLabel: "Fruits",
    image: mangoImage,
    gallery: [mangoImage],
    description:
      "Fresh Indian mangoes known for their characteristic aroma, flavour and seasonal appeal.",
    longDescription:
      "Indian mangoes are available in diverse varieties, with differences in size, flesh characteristics and maturity. Sourcing enquiries can specify variety, fruit size, maturity at dispatch and packing needs.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to harvest season, variety and destination requirements.",
    },
    specifications: [
      { label: "Product", value: "Fresh Mango" },
      { label: "Origin", value: "India" },
      { label: "Variety", value: "On request" },
      { label: "Fruit Size / Weight", value: "As per buyer requirement" },
      { label: "Maturity", value: "To be agreed" },
      { label: "Grade", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Fruit Cartons (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Distinctive mango aroma", "Seasonal fruit", "Variety-based enquiries"],
    searchKeywords: ["mango", "mangoes", "aam", "amba", "fresh mango", "tropical fruit"],
  },
  {
    id: 11,
    name: "Garlic",
    slug: "garlic",
    category: "vegetables",
    categoryLabel: "Vegetables",
    image: garlicImage,
    gallery: [garlicImage],
    description:
      "Indian garlic bulbs with characteristic aroma and flavour for culinary and ingredient markets.",
    longDescription:
      "Garlic is a widely used bulb vegetable. Buyer enquiries can specify bulb size, variety, condition, sorting requirements and packaging before sourcing is confirmed.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to sourcing availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Garlic Bulbs" },
      { label: "Origin", value: "India" },
      { label: "Variety", value: "On request" },
      { label: "Bulb Diameter", value: "As per buyer requirement" },
      { label: "Grade / Condition", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Ventilated Packaging (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Whole garlic bulbs", "Characteristic aroma", "Size-based selection"],
    searchKeywords: ["garlic", "garlic bulbs", "lahsun", "lasun", "bulb vegetable"],
  },
  {
    id: 12,
    name: "Fresh Ginger",
    slug: "ginger",
    category: "spices",
    categoryLabel: "Spices & Roots",
    image: gingerImage,
    gallery: [gingerImage],
    description:
      "Fresh ginger rhizomes valued for their distinctive aroma and pungent flavour.",
    longDescription:
      "Fresh ginger is used in cooking and beverage preparations. Sourcing enquiries can specify rhizome size, maturity, surface condition and packing requirements.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to seasonal availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Fresh Ginger Rhizomes" },
      { label: "Origin", value: "India" },
      { label: "Variety", value: "On request" },
      { label: "Rhizome Size", value: "As per buyer requirement" },
      { label: "Maturity / Condition", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Produce Packaging (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Fresh rhizomes", "Characteristic pungency", "Culinary ingredient"],
    searchKeywords: ["ginger", "fresh ginger", "adrak", "ale", "ginger root", "rhizome"],
  },
  {
    id: 13,
    name: "Fresh Turmeric",
    slug: "fresh-turmeric",
    category: "spices",
    categoryLabel: "Spices & Roots",
    image: turmericImage,
    gallery: [turmericImage],
    description:
      "Fresh, undried turmeric rhizomes recognised for their orange-yellow flesh and distinctive aroma.",
    longDescription:
      "Fresh turmeric, also called wet turmeric, is the undried rhizome used in culinary and ingredient applications. Buyers can specify rhizome type, size, condition and any required quality measurements.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to seasonal availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Fresh / Wet Turmeric" },
      { label: "Origin", value: "India" },
      { label: "Form", value: "Fresh, undried rhizomes" },
      { label: "Rhizome Type / Size", value: "As per buyer requirement" },
      { label: "Condition / Grade", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Produce Packaging (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Undried turmeric rhizomes", "Orange-yellow flesh", "Culinary ingredient"],
    searchKeywords: ["turmeric", "fresh turmeric", "wet turmeric", "raw turmeric", "haldi", "halad"],
  },
  {
    id: 14,
    name: "Fresh Guava",
    slug: "guava",
    category: "fruits",
    categoryLabel: "Fruits",
    image: guavaImage,
    gallery: [guavaImage],
    description:
      "Fresh Indian guavas appreciated for their characteristic fragrance and fruit texture.",
    longDescription:
      "Guava is a tropical fruit with a range of varieties, fruit sizes and flesh colours. Enquiries can specify the preferred variety, maturity, flesh colour, fruit size and packaging requirements.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to seasonal availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Fresh Guava" },
      { label: "Origin", value: "India" },
      { label: "Variety / Flesh Colour", value: "On request" },
      { label: "Fruit Size", value: "As per buyer requirement" },
      { label: "Maturity / Grade", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Fruit Cartons (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Characteristic fragrance", "Tropical fruit", "Variety and size requirements"],
    searchKeywords: ["guava", "guavas", "amrood", "amrud", "peru", "tropical fruit"],
  },
  {
    id: 15,
    name: "Bottle Gourd",
    slug: "bottle-gourd",
    category: "vegetables",
    categoryLabel: "Vegetables",
    image: bottleGourdImage,
    gallery: [bottleGourdImage],
    description:
      "Fresh bottle gourds with light green skin, commonly used in traditional vegetable preparations.",
    longDescription:
      "Bottle gourd is a versatile vegetable used in a variety of cooked dishes. Buyers can specify shape, size, maturity, tenderness and packaging needs for sourcing enquiries.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to seasonal availability and agreed specifications.",
    },
    specifications: [
      { label: "Product", value: "Fresh Bottle Gourd" },
      { label: "Origin", value: "India" },
      { label: "Colour", value: "Light Green" },
      { label: "Shape / Size", value: "As per buyer requirement" },
      { label: "Maturity / Grade", value: "To be agreed" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Produce Packaging (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Light green skin", "Shape and size requirements", "Versatile culinary applications"],
    searchKeywords: ["bottle gourd", "bottlegourd", "lauki", "dudhi", "dudhi bhopla", "calabash"],
  },
  {
    id: 16,
    name: "Groundnuts",
    slug: "groundnuts",
    category: "nuts-oilseeds",
    categoryLabel: "Nuts & Oilseeds",
    image: groundnutsImage,
    gallery: [groundnutsImage],
    description:
      "Indian groundnuts, also known as peanuts, with product form and quality requirements agreed per enquiry.",
    longDescription:
      "Groundnuts are legumes used in food and oil processing. Buyers can specify shelled or in-shell form, kernel count, intended use, moisture and applicable testing requirements before sourcing is confirmed.",
    origin: "India",
    featured: false,
    active: true,
    availability: {
      status: "on-request",
      label: "Available on Request",
      note: "Subject to sourcing availability and applicable destination requirements.",
    },
    specifications: [
      { label: "Product", value: "Groundnuts (Peanuts)" },
      { label: "Origin", value: "India" },
      { label: "Form (Shelled / In-Shell)", value: "To be agreed" },
      { label: "Variety / Kernel Count", value: "To be agreed" },
      { label: "Moisture", value: "To be agreed and verified" },
      { label: "Aflatoxin Requirements", value: "To be agreed and verified" },
      { label: "Minimum Order", value: "On request" },
    ],
    packaging: [
      "Protective Bulk Packaging (on request)",
      "Buyer-Specific Packaging",
    ],
    highlights: ["Peanuts", "Form-specific sourcing enquiries", "Food and oilseed applications"],
    searchKeywords: ["groundnuts", "groundnut", "peanut", "peanuts", "oilseed", "mungfali", "shengdana"],
  },
];
