
import {
  API_CONFIG,
  API_ENDPOINTS,
  getApiUrl,
} from "../config/apiConfig";

/* ========================================
   CUSTOM API ERROR
======================================== */

export class EnquiryApiError extends Error {
  constructor(
    message,
    {
      status = null,
      code = "UNKNOWN_ERROR",
      fieldErrors = {},
    } = {}
  ) {
    super(message);

    this.name = "EnquiryApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

/* ========================================
   API AVAILABILITY
======================================== */

export function isEnquiryApiConfigured() {
  return API_CONFIG.isConfigured;
}

/* ========================================
   REQUEST PAYLOAD NORMALIZATION
======================================== */

function normalizeText(value) {
  return String(value ?? "").trim();
}

function prepareEnquiryPayload(data) {
  const quantity = Number(data.quantity);

  if (
    !Number.isFinite(quantity) ||
    quantity <= 0
  ) {
    throw new EnquiryApiError(
      "Please enter a valid quantity.",
      {
        code: "VALIDATION_ERROR",

        fieldErrors: {
          quantity:
            "Quantity must be greater than zero.",
        },
      }
    );
  }

  if (data.consent !== true) {
    throw new EnquiryApiError(
      "Please provide your consent before submitting.",
      {
        code: "VALIDATION_ERROR",

        fieldErrors: {
          consent: "Consent is required.",
        },
      }
    );
  }

  return {
    fullName: normalizeText(data.fullName),

    companyName: normalizeText(
      data.companyName
    ),

    email: normalizeText(data.email),

    phone: normalizeText(data.phone),

    country: normalizeText(data.country),

    product: normalizeText(data.product),

    quantity,

    unit: normalizeText(data.unit),

    enquiryType: normalizeText(
      data.enquiryType
    ),

    message: normalizeText(data.message),

    consent: true,
  };
}

/* ========================================
   SAFE RESPONSE PARSING
======================================== */

async function parseResponse(response) {
  const contentType =
    response.headers.get("content-type") ||
    "";

  if (
    !contentType.includes("application/json")
  ) {
    return null;
  }

  try {
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    return null;
  }
}

/* ========================================
   HTTP ERROR HANDLING
======================================== */

function createHttpError(response, body) {
  const status = response.status;

  switch (status) {
    case 400:
      return new EnquiryApiError(
        "Please verify your enquiry details.",
        {
          status,
          code: "BAD_REQUEST",
        }
      );

    case 409:
      return new EnquiryApiError(
        "A conflicting enquiry was detected. Please contact us before submitting again.",
        {
          status,
          code: "CONFLICT",
        }
      );

    case 422:
      return new EnquiryApiError(
        "Some enquiry details are invalid. Please review your information.",
        {
          status,
          code: "VALIDATION_ERROR",

          fieldErrors:
            body?.errors &&
            typeof body.errors === "object" &&
            !Array.isArray(body.errors)
              ? body.errors
              : {},
        }
      );

    case 429:
      return new EnquiryApiError(
        "Too many requests. Please wait before trying again.",
        {
          status,
          code: "RATE_LIMIT_EXCEEDED",
        }
      );

    case 503:
      return new EnquiryApiError(
        "Our enquiry service is temporarily unavailable. Please contact us by email.",
        {
          status,
          code: "SERVICE_UNAVAILABLE",
        }
      );

    default:
      return new EnquiryApiError(
        status >= 500
          ? "We could not confirm your enquiry submission. Please contact us before trying again."
          : "Unable to submit your enquiry. Please verify your information or contact us by email.",
        {
          status,
          code:
            status >= 500
              ? "SERVER_ERROR"
              : "REQUEST_FAILED",
        }
      );
  }
}

/* ========================================
   SUBMIT BUYER ENQUIRY
======================================== */

export async function submitEnquiry(data) {
  if (!isEnquiryApiConfigured()) {
    throw new EnquiryApiError(
      "Online enquiry submission is not available yet. Please contact us by email.",
      {
        code: "API_NOT_CONFIGURED",
      }
    );
  }

  const payload =
    prepareEnquiryPayload(data);

  const controller =
    new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, API_CONFIG.timeout);

  try {
    const response = await fetch(
      getApiUrl(API_ENDPOINTS.ENQUIRIES),
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Accept: "application/json",
        },

        body: JSON.stringify(payload),

        signal: controller.signal,

        credentials: "omit",

        cache: "no-store",
      }
    );

    const responseBody =
      await parseResponse(response);

    if (!response.ok) {
      throw createHttpError(
        response,
        responseBody
      );
    }

    if (
      response.status !== 201 ||
      responseBody?.success !== true ||
      typeof responseBody?.data?.enquiryId !==
        "string" ||
      !responseBody.data.enquiryId.trim()
    ) {
      throw new EnquiryApiError(
        "We could not confirm your enquiry submission. Please contact us before submitting again.",
        {
          status: response.status,
          code: "INVALID_API_RESPONSE",
        }
      );
    }

    return responseBody;
  } catch (error) {
    if (error instanceof EnquiryApiError) {
      throw error;
    }

    if (error.name === "AbortError") {
      throw new EnquiryApiError(
        "The request timed out. Your enquiry may have been received. Please contact us before submitting again.",
        {
          code: "REQUEST_TIMEOUT",
        }
      );
    }

    if (error instanceof TypeError) {
      throw new EnquiryApiError(
        "A connection error occurred. We could not confirm your enquiry submission.",
        {
          code: "NETWORK_ERROR",
        }
      );
    }

    throw new EnquiryApiError(
      "An unexpected error occurred. Please contact us by email.",
      {
        code: "UNEXPECTED_ERROR",
      }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
