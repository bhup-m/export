
import { getName, getNames } from "country-list";

import { getActiveProducts } from "../data/products";
import { enquiryTypes } from "../data/contactDetails";

/* ========================================
   COUNTRY OPTIONS
======================================== */

export const enquiryCountries = [
  ...new Set(getNames()),
].sort((a, b) => a.localeCompare(b));

/* ========================================
   PRODUCT RESOLUTION
======================================== */

export function resolveEnquiryProduct(productSlug) {
  if (typeof productSlug !== "string") {
    return "";
  }

  const normalizedSlug = productSlug
    .trim()
    .toLowerCase();

  if (!normalizedSlug) {
    return "";
  }

  const product = getActiveProducts().find(
    (item) => item.slug === normalizedSlug
  );

  return product?.name || "";
}

/* ========================================
   COUNTRY RESOLUTION
======================================== */

export function resolveEnquiryCountry(countryCode) {
  if (typeof countryCode !== "string") {
    return "";
  }

  const normalizedCode = countryCode
    .trim()
    .toUpperCase();

  if (!/^[A-Z]{2}$/.test(normalizedCode)) {
    return "";
  }

  const countryName = getName(normalizedCode);

  return enquiryCountries.includes(countryName)
    ? countryName
    : "";
}

/* ========================================
   ENQUIRY TYPE RESOLUTION
======================================== */

export function resolveEnquiryType(enquiryType) {
  if (typeof enquiryType !== "string") {
    return "";
  }

  const normalizedType = enquiryType
    .trim()
    .toLowerCase();

  return (
    enquiryTypes.find(
      (type) =>
        type.toLowerCase() === normalizedType
    ) || ""
  );
}

/* ========================================
   CENTRALIZED ENQUIRY CONTEXT
======================================== */

export function getEnquiryContext(searchParams) {
  return {
    product: resolveEnquiryProduct(
      searchParams.get("product")
    ),

    country: resolveEnquiryCountry(
      searchParams.get("country")
    ),

    enquiryType: resolveEnquiryType(
      searchParams.get("enquiryType")
    ),
  };
}
