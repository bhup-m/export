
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
};

/* ========================================
   PRIMARY NAVIGATION
======================================== */

export const navLinks = [
  {
    label: "Home",
    href: ROUTES.HOME,
  },
  {
    label: "About Us",
    href: ROUTES.ABOUT,
  },
  {
    label: "Products",
    href: ROUTES.PRODUCTS,
  },
  {
    label: "Our Farmers",
    href: ROUTES.FARMERS,
  },
  {
    label: "Quality",
    href: ROUTES.QUALITY,
  },
  {
    label: "Global Markets",
    href: ROUTES.MARKETS,
  },
];

/* ========================================
   FOOTER NAVIGATION
======================================== */

export const footerLinks = [
  {
    label: "Home",
    href: ROUTES.HOME,
  },
  {
    label: "About Us",
    href: ROUTES.ABOUT,
  },
  {
    label: "Our Products",
    href: ROUTES.PRODUCTS,
  },
  {
    label: "Our Farmers",
    href: ROUTES.FARMERS,
  },
  {
    label: "Quality & Standards",
    href: ROUTES.QUALITY,
  },
  {
    label: "Global Markets",
    href: ROUTES.MARKETS,
  },
  {
    label: "Contact Us",
    href: ROUTES.CONTACT,
  },
];

/* ========================================
   PRODUCT DETAILS URL
======================================== */

export function getProductDetailsUrl(productSlug) {
  return `${ROUTES.PRODUCTS}/${encodeURIComponent(
    productSlug
  )}`;
}

/* ========================================
   CENTRALIZED ENQUIRY URL
======================================== */

export function getEnquiryUrl({
  product,
  country,
  enquiryType,
} = {}) {
  const params = new URLSearchParams();

  if (
    typeof product === "string" &&
    product.trim()
  ) {
    params.set(
      "product",
      product.trim().toLowerCase()
    );
  }

  if (
    typeof country === "string" &&
    country.trim()
  ) {
    params.set(
      "country",
      country.trim().toUpperCase()
    );
  }

  if (
    typeof enquiryType === "string" &&
    enquiryType.trim()
  ) {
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
   PRODUCT ENQUIRY URL
======================================== */

export function getProductEnquiryUrl(productSlug) {
  return getEnquiryUrl({
    product: productSlug,
  });
}

/* ========================================
   COUNTRY ENQUIRY URL
======================================== */

export function getCountryEnquiryUrl(countryCode) {
  return getEnquiryUrl({
    country: countryCode,
  });
}

/* ========================================
   PRODUCT-MARKET ENQUIRY URL
======================================== */

export function getMarketEnquiryUrl(
  productSlug,
  countryCode
) {
  return getEnquiryUrl({
    product: productSlug,
    country: countryCode,
  });
}

/* ========================================
   PARTNERSHIP ENQUIRY URL
======================================== */

export function getPartnershipEnquiryUrl(
  enquiryType = "Long-Term Supply Partnership"
) {
  return getEnquiryUrl({
    enquiryType,
  });
}
