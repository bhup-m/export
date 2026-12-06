
import {
  LayoutGrid,
  Sprout,
  ClipboardList,
  PackageCheck,
  Ship,
  Handshake,
} from "lucide-react";

import { getActiveProducts } from "./products";
import { contactDetails } from "./contactDetails";

/* ========================================
   FAQ CATEGORIES
======================================== */

export const faqCategories = [
  {
    id: "all",
    label: "All Questions",
    icon: LayoutGrid,
  },
  {
    id: "products",
    label: "Products & Sourcing",
    icon: Sprout,
  },
  {
    id: "orders",
    label: "Orders & Quotations",
    icon: ClipboardList,
  },
  {
    id: "quality",
    label: "Packaging & Quality",
    icon: PackageCheck,
  },
  {
    id: "shipping",
    label: "Shipping & Logistics",
    icon: Ship,
  },
  {
    id: "partnerships",
    label: "Payments & Partnerships",
    icon: Handshake,
  },
];

/* ========================================
   DYNAMIC PRODUCT INFORMATION
======================================== */

const productNames = getActiveProducts()
  .map((product) => product.name)
  .join(", ");

const productPortfolioAnswer = productNames
  ? `Our product portfolio includes ${productNames}. Availability depends on seasonal conditions, sourcing feasibility and individual buyer requirements.`
  : "Please contact us to discuss our current agricultural product sourcing opportunities.";

/* ========================================
   FREQUENTLY ASKED QUESTIONS
======================================== */

export const contactFAQs = [
  /* Products & Sourcing */

  {
    id: "available-products",
    category: "products",
    question: "What agricultural products do you offer?",
    answer: productPortfolioAnswer,
    keywords: [
      "vegetables",
      "fruits",
      "catalogue",
      "produce",
    ],
  },
  {
    id: "minimum-order",
    category: "products",
    question: "What is your minimum order quantity?",
    answer:
      "Minimum order quantities depend on the product, packaging format, seasonal availability and proposed supply arrangement. Share your requirements so that we can assess suitable sourcing options.",
    keywords: [
      "moq",
      "bulk",
      "quantity",
      "volume",
    ],
  },
  {
    id: "product-origin",
    category: "products",
    question: "Where are your agricultural products sourced from?",
    answer:
      "Our agricultural roots are in Maharashtra, India. We aim to source suitable produce through farmer and merchant relationships, depending on product availability and buyer specifications.",
    keywords: [
      "farmers",
      "india",
      "maharashtra",
      "origin",
    ],
  },
  {
    id: "seasonal-availability",
    category: "products",
    question: "Are your products available throughout the year?",
    answer:
      "Agricultural availability varies according to growing seasons, weather conditions, regional supply and market demand. Product availability must be confirmed for each proposed order.",
    keywords: [
      "season",
      "stock",
      "availability",
      "harvest",
    ],
  },

  /* Orders & Quotations */

  {
    id: "request-quotation",
    category: "orders",
    question: "How can I request a product quotation?",
    answer:
      "Complete our international buyer enquiry form with your product, required quantity, destination country and additional specifications. You can also contact us directly by business email.",
    keywords: [
      "price",
      "quote",
      "rfq",
      "enquiry",
    ],
  },
  {
    id: "product-pricing",
    category: "orders",
    question: "How are product prices determined?",
    answer:
      "Product prices depend on prevailing agricultural market conditions, product grade, quantity, packaging, logistics and agreed delivery terms. Final pricing is subject to a mutually accepted quotation.",
    keywords: [
      "cost",
      "rate",
      "price",
      "quotation",
    ],
  },
  {
    id: "multiple-products",
    category: "orders",
    question: "Can I enquire about multiple products in one request?",
    answer:
      "Yes. Select Multiple Products in our enquiry form and provide the required products, individual quantities, grades and packaging preferences in the additional requirements field.",
    keywords: [
      "mixed",
      "combined",
      "multiple",
      "order",
    ],
  },
  {
    id: "order-confirmation",
    category: "orders",
    question: "Does submitting an enquiry confirm my order?",
    answer:
      "No. An enquiry initiates a business discussion. An order can only be confirmed after product availability, specifications, pricing, payment terms and other applicable conditions have been mutually agreed.",
    keywords: [
      "confirmation",
      "contract",
      "purchase",
      "agreement",
    ],
  },

  /* Packaging & Quality */

  {
    id: "custom-packaging",
    category: "quality",
    question: "Can I request customized packaging?",
    answer:
      "You can include your preferred packaging materials, sizes, weights and labelling requirements in your enquiry. Packaging feasibility will be assessed according to product characteristics and destination requirements.",
    keywords: [
      "cartons",
      "mesh",
      "bags",
      "custom",
      "label",
    ],
  },
  {
    id: "quality-approach",
    category: "quality",
    question: "How do you approach product quality?",
    answer:
      "Our quality-focused approach includes produce selection, visual assessment, sorting, grading and appropriate packaging. Specific quality requirements and inspection arrangements are discussed for each proposed supply.",
    keywords: [
      "inspection",
      "grading",
      "sorting",
      "freshness",
    ],
  },
  {
    id: "product-specifications",
    category: "quality",
    question: "Can I specify product size and grade requirements?",
    answer:
      "Yes. Buyers can share preferred sizes, grades, maturity levels and other product specifications. Sourcing feasibility and acceptable tolerances can then be discussed before order confirmation.",
    keywords: [
      "size",
      "grade",
      "specifications",
      "standards",
    ],
  },
  {
    id: "certification-requirements",
    category: "quality",
    question: "Can I request specific certificates or inspection documents?",
    answer:
      "Please include your certification, testing and inspection requirements in your enquiry. Applicable documentation, availability and compliance requirements must be verified before any supply commitment is made.",
    keywords: [
      "certificate",
      "phytosanitary",
      "testing",
      "compliance",
      "food safety",
    ],
  },

  /* Shipping & Logistics */

  {
    id: "destination-markets",
    category: "shipping",
    question: "Which countries can I enquire from?",
    answer:
      "We welcome international business enquiries from different regions. Product eligibility, destination regulations, logistics and commercial feasibility are assessed individually before confirming any supply arrangement.",
    keywords: [
      "country",
      "uae",
      "europe",
      "asia",
      "africa",
      "export",
    ],
  },
  {
    id: "delivery-terms",
    category: "shipping",
    question: "Which Incoterms are available?",
    answer:
      "Delivery terms such as FOB, CFR or CIF may be considered where appropriate for the shipment method and transaction. The applicable Incoterm, named location and responsibilities must be mutually agreed during quotation.",
    keywords: [
      "incoterms",
      "fob",
      "cif",
      "cfr",
      "freight",
    ],
  },
  {
    id: "shipment-timeline",
    category: "shipping",
    question: "How long does shipment preparation and delivery take?",
    answer:
      "Timelines depend on sourcing availability, product preparation, packaging, documentation, transport arrangements and destination requirements. Estimated timelines can be discussed once the order requirements are understood.",
    keywords: [
      "delivery",
      "lead time",
      "transit",
      "shipping",
    ],
  },
  {
    id: "export-documentation",
    category: "shipping",
    question: "What export documentation may be required?",
    answer:
      "Depending on the product and destination, documentation may include a commercial invoice, packing list, transport document, certificate of origin and phytosanitary certificate. Applicable requirements must be verified for each shipment.",
    keywords: [
      "documents",
      "customs",
      "invoice",
      "packing list",
      "certificate",
    ],
  },

  /* Payments & Partnerships */

  {
    id: "payment-terms",
    category: "partnerships",
    question: "What payment terms do you offer?",
    answer:
      "Payment terms and settlement arrangements are discussed individually, considering the transaction, buyer requirements and commercial risk. Final payment conditions must be mutually agreed before order confirmation.",
    keywords: [
      "payment",
      "advance",
      "bank",
      "credit",
      "lc",
    ],
  },
  {
    id: "long-term-partnership",
    category: "partnerships",
    question: "Can we establish a long-term supply partnership?",
    answer:
      "We welcome discussions with importers, distributors, wholesalers and other business partners interested in long-term agricultural sourcing. Select Long-Term Supply Partnership in our enquiry form to share your requirements.",
    keywords: [
      "partnership",
      "contract",
      "regular",
      "distributor",
    ],
  },
  {
    id: "business-visit",
    category: "partnerships",
    question: "Can I arrange a business meeting or visit?",
    answer:
      "Please contact us in advance to discuss your business requirements and suitable meeting arrangements. Any physical visit must be mutually coordinated and confirmed beforehand.",
    keywords: [
      "visit",
      "office",
      "meeting",
      "appointment",
    ],
  },
  {
    id: "contact-business",
    category: "partnerships",
    question: "How can I contact Sharanga Global Exports?",
    answer:
      `You can reach us through our business enquiry form or by emailing ${contactDetails.email}. Include your company information and business requirements so that we can better understand your enquiry.`,
    keywords: [
      "email",
      "contact",
      "support",
      "communication",
    ],
  },
];

/* ========================================
   CATEGORY HELPER
======================================== */

export function getFAQCategory(categoryId) {
  return faqCategories.find(
    (category) => category.id === categoryId
  );
}

/* ========================================
   FILTERING & SEARCH
======================================== */

export function getFilteredFAQs({
  category = "all",
  search = "",
} = {}) {
  const searchTerms = String(search ?? "")
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return contactFAQs.filter((faq) => {
    const matchesCategory =
      category === "all" ||
      faq.category === category;

    if (!matchesCategory) {
      return false;
    }

    const searchableContent = [
      faq.question,
      faq.answer,
      getFAQCategory(faq.category)?.label,
      ...faq.keywords,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchTerms.every((term) =>
      searchableContent.includes(term)
    );
  });
}

/* ========================================
   CATEGORY COUNTS
======================================== */

export function getFAQCategoryCount(categoryId) {
  return contactFAQs.filter(
    (faq) =>
      categoryId === "all" ||
      faq.category === categoryId
  ).length;
}
