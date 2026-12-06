
/* ========================================
   API ENVIRONMENT CONFIGURATION
======================================== */

const rawBaseUrl = String(
  import.meta.env.VITE_API_BASE_URL ?? ""
).trim();

const API_BASE_URL = rawBaseUrl.replace(
  /\/+$/,
  ""
);

const configuredTimeout = Number(
  import.meta.env.VITE_API_TIMEOUT_MS
);

const DEFAULT_TIMEOUT = 15000;

const API_TIMEOUT =
  Number.isFinite(configuredTimeout) &&
  configuredTimeout >= 1000 &&
  configuredTimeout <= 120000
    ? configuredTimeout
    : DEFAULT_TIMEOUT;

/* ========================================
   BASE URL VALIDATION
======================================== */

function isValidApiBaseUrl(value) {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);

    return (
      ["http:", "https:"].includes(
        url.protocol
      ) &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}

/* ========================================
   API CONFIGURATION
======================================== */

export const API_CONFIG = Object.freeze({
  baseUrl: API_BASE_URL,

  timeout: API_TIMEOUT,

  isConfigured:
    isValidApiBaseUrl(API_BASE_URL),
});

/* ========================================
   API ENDPOINTS
======================================== */

export const API_ENDPOINTS = Object.freeze({
  ENQUIRIES: "/api/enquiries",
});

/* ========================================
   API URL BUILDER
======================================== */

export function getApiUrl(endpoint) {
  if (!API_CONFIG.isConfigured) {
    throw new Error(
      "Backend API is not configured."
    );
  }

  if (
    typeof endpoint !== "string" ||
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//")
  ) {
    throw new Error(
      "Invalid API endpoint."
    );
  }

  return `${API_CONFIG.baseUrl}${endpoint}`;
}
