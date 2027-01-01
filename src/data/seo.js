import { getProductBySlug } from "./products";

export const SITE_SEO = {
  name: "Sharanga Exports",
  url: "https://sharangaexports.com",
  email: "exports@sharangaexports.com",
  locale: "en_IN",

  title:
    "Sharanga Exports | Indian Fruits, Vegetables & Agricultural Produce",

  description:
    "Discover Indian fruits, vegetables and agricultural produce with Sharanga Exports. Connect with us for international sourcing, bulk purchase and export enquiries.",
};

const pageMetadata = {
  "/": {
    title: SITE_SEO.title,
    description: SITE_SEO.description,
  },

  "/about": {
    title: "About Us | Sharanga Exports",
    description:
      "Learn about Sharanga Exports, our agricultural sourcing approach and our commitment to building international business partnerships.",
  },

  "/products": {
    title:
      "Agricultural Export Products from India | Sharanga Exports",

    description:
      "Explore Indian fruits, vegetables, spices, maize and groundnuts for international sourcing and bulk purchase enquiries.",
  },

  "/farmers": {
    title:
      "Indian Farmers & Agricultural Sourcing | Sharanga Exports",

    description:
      "Explore our approach to agricultural sourcing, farmer relationships and connecting Indian produce with international buyers.",
  },

  "/quality": {
    title:
      "Produce Quality & Export Standards | Sharanga Exports",

    description:
      "Learn about our approach to produce quality, grading, packaging, freshness and buyer-specific export requirements.",
  },

  "/markets": {
    title:
      "Global Agricultural Export Markets | Sharanga Exports",

    description:
      "Explore international agricultural sourcing opportunities across the Middle East, Asia, Europe, Africa and other global markets.",
  },

  "/contact": {
    title:
      "Contact Us & Request Export Quotation | Sharanga Exports",

    description:
      "Contact Sharanga Exports for agricultural product sourcing, bulk orders, quotations and international business enquiries.",
  },

  "/privacy-policy": {
    title: "Privacy Policy | Sharanga Exports",
    description:
      "Read the Sharanga Exports website privacy policy.",
  },

  "/terms-and-conditions": {
    title: "Terms & Conditions | Sharanga Exports",
    description:
      "Read the terms and conditions of the Sharanga Exports website.",
  },
};

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  const productMatch = path.match(
    /^\/products\/([^/]+)$/
  );

  if (productMatch) {
    const product = getProductBySlug(productMatch[1]);

    if (product) {
      return {
        title: `${product.name} from India | Sharanga Exports`,

        description:
          `${product.name} sourcing from India. Explore product specifications, packaging, availability and bulk export enquiry options.`,

        canonical:
          `${SITE_SEO.url}/products/${product.slug}`,

        indexable: true,
      };
    }
  }

  const page = pageMetadata[path];

  if (page) {
    return {
      ...page,
      canonical: `${SITE_SEO.url}${path}`,
      indexable: true,
    };
  }

  return {
    title: "Page Not Found | Sharanga Exports",
    description: "The requested page could not be found.",
    canonical: null,
    indexable: false,
  };
}