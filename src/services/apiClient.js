const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "/api"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status = 0, errors = {}) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest(
  endpoint,
  {
    method = "GET",
    body,
    headers = {},
    accessToken,
    credentials = "omit",
    signal,
    responseType = "json",
  } = {}
) {
  if (
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//")
  ) {
    throw new Error("Invalid API endpoint.");
  }

  const requestHeaders = new Headers(headers);

  requestHeaders.set(
    "Accept",
    responseType === "blob"
        ? "text/csv"
        : "application/json"
    );

  if (body !== undefined) {
    requestHeaders.set(
      "Content-Type",
      "application/json"
    );
  }

  if (accessToken) {
    requestHeaders.set(
      "Authorization",
      `Bearer ${accessToken}`
    );
  }

  let response;

  try {
    response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      {
        method,
        headers: requestHeaders,
        credentials,
        signal,
        body:
          body !== undefined
            ? JSON.stringify(body)
            : undefined,
      }
    );
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    throw new ApiError(
      "Unable to connect to the server. Please try again."
    );
  }

  if (response.status === 204) {
    return null;
  }

  if (response.ok && responseType === "blob") {
    return response.blob();
  }

  let result;

  try {
    result = await response.json();
  } catch {
    throw new ApiError(
      "Invalid server response.",
      response.status
    );
  }

  if (!response.ok || result?.success === false) {
    throw new ApiError(
      result?.message || "Request failed.",
      response.status,
      result?.errors || {}
    );
  }

  return result;
}