
/* ========================================
   ENQUIRY VALIDATION LIMITS
======================================== */

export const ENQUIRY_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,

  companyNameMin: 2,
  companyNameMax: 150,

  emailMax: 254,
  phoneMax: 30,
  messageMax: 2000,
};

/* ========================================
   TEXT VALIDATION
======================================== */

function validateRequiredText(
  value,
  label,
  minLength,
  maxLength
) {
  const normalizedValue = String(
    value ?? ""
  ).trim();

  if (!normalizedValue) {
    return `${label} is required.`;
  }

  if (normalizedValue.length < minLength) {
    return `${label} must contain at least ${minLength} characters.`;
  }

  if (normalizedValue.length > maxLength) {
    return `${label} must not exceed ${maxLength} characters.`;
  }

  return true;
}

/* ========================================
   FULL NAME
======================================== */

export function validateFullName(value) {
  return validateRequiredText(
    value,
    "Full name",
    ENQUIRY_LIMITS.fullNameMin,
    ENQUIRY_LIMITS.fullNameMax
  );
}

/* ========================================
   COMPANY NAME
======================================== */

export function validateCompanyName(value) {
  return validateRequiredText(
    value,
    "Company name",
    ENQUIRY_LIMITS.companyNameMin,
    ENQUIRY_LIMITS.companyNameMax
  );
}

/* ========================================
   EMAIL VALIDATION
======================================== */

export function validateEmail(value) {
  const email = String(value ?? "").trim();

  if (!email) {
    return "Business email is required.";
  }

  if (email.length > ENQUIRY_LIMITS.emailMax) {
    return "Email address is too long.";
  }

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return "Enter a valid email address.";
  }

  return true;
}

/* ========================================
   PHONE NORMALIZATION
======================================== */

export function normalizePhone(value) {
  return String(value ?? "")
    .trim()
    .replace(/[\s().-]/g, "");
}

/* ========================================
   INTERNATIONAL PHONE VALIDATION
======================================== */

export function validatePhone(value) {
  const phone = String(value ?? "").trim();

  if (!phone) {
    return true;
  }

  if (phone.length > ENQUIRY_LIMITS.phoneMax) {
    return "Phone number is too long.";
  }

  if (!/^\+[\d\s().-]+$/.test(phone)) {
    return "Include the international country code, for example +91.";
  }

  const normalizedPhone =
    normalizePhone(phone);

  const internationalPattern =
    /^\+[1-9]\d{7,14}$/;

  if (!internationalPattern.test(
    normalizedPhone
  )) {
    return "Enter a valid international phone number.";
  }

  return true;
}

/* ========================================
   DROPDOWN VALIDATION
======================================== */

export function validateAllowedOption(
  value,
  allowedOptions,
  label
) {
  if (!value) {
    return `Select ${label}.`;
  }

  if (!allowedOptions.includes(value)) {
    return `Select a valid ${label}.`;
  }

  return true;
}

/* ========================================
   QUANTITY VALIDATION
======================================== */

export function validateQuantity(
  value,
  unit
) {
  const rawValue = String(
    value ?? ""
  ).trim();

  if (!rawValue) {
    return "Required quantity is required.";
  }

  if (!/^\d+(?:\.\d+)?$/.test(rawValue)) {
    return "Enter a valid positive quantity.";
  }

  const quantity = Number(rawValue);

  if (
    !Number.isFinite(quantity) ||
    quantity <= 0 ||
    quantity > Number.MAX_SAFE_INTEGER
  ) {
    return "Quantity must be a valid positive number.";
  }

  const wholeNumberUnits = [
    "Boxes / Cartons",
    "20ft Container",
    "40ft Container",
  ];

  if (
    wholeNumberUnits.includes(unit) &&
    !Number.isInteger(quantity)
  ) {
    return "Enter a whole number for the selected unit.";
  }

  return true;
}

/* ========================================
   MESSAGE VALIDATION
======================================== */

export function validateMessage(value) {
  const message = String(
    value ?? ""
  ).trim();

  if (
    message.length >
    ENQUIRY_LIMITS.messageMax
  ) {
    return `Maximum ${ENQUIRY_LIMITS.messageMax} characters allowed.`;
  }

  return true;
}

/* ========================================
   CONSENT VALIDATION
======================================== */

export function validateConsent(value) {
  return (
    value === true ||
    "Your consent is required."
  );
}

/* ========================================
   CENTRALIZED FORM RULES
======================================== */

export function createEnquiryValidationRules({
  countries,
  productOptions,
  quantityUnits,
  enquiryTypes,
}) {
  return {
    fullName: {
      validate: validateFullName,
    },

    companyName: {
      validate: validateCompanyName,
    },

    email: {
      validate: validateEmail,
    },

    phone: {
      validate: validatePhone,
    },

    country: {
      validate: (value) =>
        validateAllowedOption(
          value,
          countries,
          "country"
        ),
    },

    product: {
      validate: (value) =>
        validateAllowedOption(
          value,
          productOptions,
          "product"
        ),
    },

    quantity: {
      deps: ["unit"],

      validate: (value, formValues) =>
        validateQuantity(
          value,
          formValues.unit
        ),
    },

    unit: {
      deps: ["quantity"],

      validate: (value) =>
        validateAllowedOption(
          value,
          quantityUnits,
          "quantity unit"
        ),
    },

    enquiryType: {
      validate: (value) =>
        validateAllowedOption(
          value,
          enquiryTypes,
          "enquiry type"
        ),
    },

    message: {
      validate: validateMessage,
    },

    consent: {
      validate: validateConsent,
    },
  };
}

/* ========================================
   PAYLOAD NORMALIZATION
======================================== */

export function normalizeEnquiryPayload(data) {
  return {
    fullName: data.fullName.trim(),

    companyName: data.companyName.trim(),

    email: data.email.trim(),

    phone: normalizePhone(data.phone),

    country: data.country,

    product: data.product,

    quantity: Number(data.quantity),

    unit: data.unit,

    enquiryType: data.enquiryType,

    message: data.message.trim(),

    consent: data.consent === true,
  };
}
