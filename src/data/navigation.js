
/* ========================================
   APPLICATION ROUTES
======================================== */

export const ROUTES = {
  HOME: "/",

  ABOUT: "/about",

  PRODUCTS: "/products",

  FARMERS: "/farmers",

  PROCESS: "/#process",

  QUALITY: "/quality",

  MARKETS: "/markets",

  CONTACT: "/contact",

  HOME_CONTACT: "/#contact",

  BUYER_ENQUIRY: "/contact#buyer-enquiry",

  PRIVACY_POLICY: "/privacy-policy",

  TERMS_AND_CONDITIONS: "/terms-and-conditions",
};

/* ========================================
   MAIN NAVIGATION
======================================== */

export const navLinks = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About Us", href: ROUTES.ABOUT },
  { label: "Products", href: ROUTES.PRODUCTS },
  { label: "Our Farmers", href: ROUTES.FARMERS },
  { label: "Quality", href: ROUTES.QUALITY },
  { label: "Global Markets", href: ROUTES.MARKETS },
];

/* ========================================
   FOOTER NAVIGATION
======================================== */

export const footerLinks = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About Us", href: ROUTES.ABOUT },
  { label: "Our Products", href: ROUTES.PRODUCTS },
  { label: "Our Farmers", href: ROUTES.FARMERS },
  { label: "Quality & Standards", href: ROUTES.QUALITY },
  { label: "Global Markets", href: ROUTES.MARKETS },
  { label: "Contact Us", href: ROUTES.CONTACT },
];

/* ========================================
   LEGAL NAVIGATION
======================================== */

export const legalLinks = [
  {
    label: "Privacy Policy",
    href: ROUTES.PRIVACY_POLICY,
  },
  {
    label: "Terms & Conditions",
    href: ROUTES.TERMS_AND_CONDITIONS,
  },
];

/* ========================================
   PRODUCT DETAILS ROUTE
======================================== */

export function getProductDetailsUrl(productSlug) {
  return `${ROUTES.PRODUCTS}/${encodeURIComponent(
    productSlug
  )}`;
}

/* ========================================
   BUYER ENQUIRY ROUTES
======================================== */

export function getEnquiryUrl({
  product,
  country,
  enquiryType,
} = {}) {
  const params = new URLSearchParams();

  if (product?.trim()) {
    params.set(
      "product",
      product.trim().toLowerCase()
    );
  }

  if (country?.trim()) {
    params.set(
      "country",
      country.trim().toUpperCase()
    );
  }

  if (enquiryType?.trim()) {
    params.set(
      "enquiryType",
      enquiryType.trim()
    );
  }

  const queryString = params.toString();

  return queryString
    ? `${ROUTES.CONTACT}?${queryString}#buyer-enquiry`
    : ROUTES.BUYER_ENQUIRY;
}

/* ========================================
   CONTEXTUAL ENQUIRY HELPERS
======================================== */

export function getProductEnquiryUrl(productSlug) {
  return getEnquiryUrl({
    product: productSlug,
  });
}

export function getCountryEnquiryUrl(countryCode) {
  return getEnquiryUrl({
    country: countryCode,
  });
}

export function getMarketEnquiryUrl(
  productSlug,
  countryCode
) {
  return getEnquiryUrl({
    product: productSlug,
    country: countryCode,
  });
}

export function getPartnershipEnquiryUrl(
  enquiryType = "Long-Term Supply Partnership"
) {
  return getEnquiryUrl({
    enquiryType,
  });
}
