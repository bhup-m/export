import { apiRequest, ApiError } from "./apiClient";

export { ApiError as EnquiryApiError };

export async function submitEnquiry(payload) {
  try {
    const response = await apiRequest("/enquiries", {
      method: "POST",
      body: {
        fullName: payload.fullName.trim(),
        companyName: payload.companyName.trim(),
        email: payload.email.trim(),
        phone: payload.phone?.trim() || null,
        country: payload.country,
        product: payload.product,
        quantity: payload.quantity,
        unit: payload.unit,
        enquiryType: payload.enquiryType,
        message: payload.message?.trim() || null,
        consent: payload.consent === true,
      },
    });

    return {
      ...response,
      enquiryId: response.data?.enquiryId || null,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      const errors = error.errors || {};

      error.fieldErrors = Array.isArray(errors)
        ? errors
        : Object.entries(errors).flatMap(
            ([field, messages]) =>
              (Array.isArray(messages)
                ? messages
                : [messages]
              ).map((message) => ({
                field,
                message:
                  typeof message === "string"
                    ? message
                    : message?.message || "Invalid field value.",
              }))
          );
    }

    throw error;
  }
}
