
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const PORT = 8000;

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
]);

const scenario =
  process.env.MOCK_SCENARIO || "success";

const MAX_BODY_SIZE = 64 * 1024;

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });

  response.end(JSON.stringify(data));
}

const server = createServer(
  async (request, response) => {
    const origin = request.headers.origin;

    if (origin && allowedOrigins.has(origin)) {
      response.setHeader(
        "Access-Control-Allow-Origin",
        origin
      );

      response.setHeader("Vary", "Origin");
    }

    response.setHeader(
      "Access-Control-Allow-Methods",
      "POST, OPTIONS"
    );

    response.setHeader(
      "Access-Control-Allow-Headers",
      "Content-Type, Accept"
    );

    if (origin && !allowedOrigins.has(origin)) {
      return sendJson(response, 403, {
        success: false,
        message: "Origin not allowed.",
      });
    }

    if (request.method === "OPTIONS") {
      response.writeHead(204);
      return response.end();
    }

    if (
      request.method !== "POST" ||
      request.url !== "/api/enquiries"
    ) {
      return sendJson(response, 404, {
        success: false,
        message: "Endpoint not found.",
      });
    }

    try {
      let rawBody = "";
      let bodySize = 0;

      for await (const chunk of request) {
        bodySize += chunk.length;

        if (bodySize > MAX_BODY_SIZE) {
          return sendJson(response, 413, {
            success: false,
            message: "Request too large.",
          });
        }

        rawBody += chunk.toString();
      }

      const data = JSON.parse(rawBody);

      if (scenario === "validation") {
        return sendJson(response, 422, {
          success: false,
          message: "Validation failed.",
          errors: {
            email: "Please verify your email.",
          },
        });
      }

      if (scenario === "rate-limit") {
        return sendJson(response, 429, {
          success: false,
          message: "Too many requests.",
        });
      }

      if (scenario === "conflict") {
        return sendJson(response, 409, {
          success: false,
          message: "Conflicting enquiry.",
        });
      }

      if (scenario === "server-error") {
        return sendJson(response, 500, {
          success: false,
          message: "Mock server error.",
        });
      }

      if (scenario === "unavailable") {
        return sendJson(response, 503, {
          success: false,
          message: "Service unavailable.",
        });
      }

      if (scenario === "invalid-response") {
        return sendJson(response, 200, {
          message: "Invalid response contract.",
        });
      }

      if (scenario === "timeout") {
        await new Promise((resolve) =>
          setTimeout(resolve, 20000)
        );

        if (response.destroyed) {
          return;
        }
      }

      if (
        !data.fullName ||
        !data.companyName ||
        !data.email ||
        !data.country ||
        !data.product ||
        !data.unit ||
        !data.enquiryType ||
        typeof data.quantity !== "number" ||
        data.quantity <= 0 ||
        data.consent !== true
      ) {
        return sendJson(response, 422, {
          success: false,
          message: "Required fields are invalid.",
        });
      }

      const enquiryId =
        `SGE-TEST-${randomUUID()
          .slice(0, 8)
          .toUpperCase()}`;

      return sendJson(response, 201, {
        success: true,

        message:
          "Test enquiry received. No data has been stored.",

        data: {
          enquiryId,
          status: "NEW",
          createdAt:
            new Date().toISOString(),
        },
      });
    } catch {
      if (!response.destroyed) {
        return sendJson(response, 400, {
          success: false,
          message: "Invalid request.",
        });
      }
    }
  }
);

server.listen(PORT, "127.0.0.1", () => {
  console.log(
    `Mock enquiry API: http://127.0.0.1:${PORT}`
  );

  console.log(`Scenario: ${scenario}`);

  console.log(
    "Development only. No enquiries are stored."
  );
});
