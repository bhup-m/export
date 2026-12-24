import { apiRequest, ApiError } from "./apiClient";

let refreshInFlight = null;

async function buildSession(response) {
  const accessToken = response?.data?.accessToken;

  if (!accessToken) {
    throw new ApiError(
      "Invalid authentication response."
    );
  }

  const profile = await apiRequest("/auth/me", {
    accessToken,
  });

  return {
    accessToken,
    admin: profile.data,
  };
}

export async function loginAdmin(email, password) {
  const response = await apiRequest(
    "/auth/browser/login",
    {
      method: "POST",
      credentials: "include",
      body: {
        email: email.trim(),
        password,
      },
    }
  );

  return buildSession(response);
}

export function refreshAdminSession() {
  if (!refreshInFlight) {
    refreshInFlight = apiRequest(
      "/auth/browser/refresh",
      {
        method: "POST",
        credentials: "include",
      }
    )
      .then(buildSession)
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
}

export async function logoutAdmin() {
  return apiRequest(
    "/auth/browser/logout",
    {
      method: "POST",
      credentials: "include",
    }
  );
}