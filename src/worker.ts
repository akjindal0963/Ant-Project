
const ALLOWED_ORIGINS = [
  "https://a1termiteandpestcontrol.com.au",
  "https://www.a1termiteandpestcontrol.com.au"
];

const RECIPIENTS = [
  "akjindal0963@gmail.com",
  "bansalaakash13@gmail.com"
];
const SENDER =
  "A1 Website Enquiries <website@send.a1termiteandpestcontrol.com.au>";

const MAX_BODY_SIZE = 16 * 1024;

function jsonResponse(data, status, origin = "") {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin"
  };

  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
  }

  return new Response(JSON.stringify(data), {
    status,
    headers
  });
}

function errorResponse(message, status, origin, errors = null) {
  return jsonResponse({
    success: false,
    message,
    ...(errors ? { errors } : {})
  }, status, origin);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function validateForm(data) {
  const errors = {};

  const name = typeof data.name === "string"
    ? data.name.trim() : "";

  const email = typeof data.email === "string"
    ? data.email.trim() : "";

  const phone = typeof data.phone === "string"
    ? data.phone.trim() : "";

  const message = typeof data.message === "string"
    ? data.message.trim() : "";

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length > 100) {
    errors.name = "Name cannot exceed 100 characters.";
  }

  // The website calls the email address optional, so only check one that was given.
  if (email.length > 254) {
    errors.email = "Email address is too long.";
  } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (phone.length > 30) {
    errors.phone = "Phone number is too long.";
  } else if (!/^[+()\d\s.-]+$/.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length > 5000) {
    errors.message = "Message cannot exceed 5000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: { name, email, phone, message }
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    // Validate website origin.
    if (!ALLOWED_ORIGINS.includes(origin)) {
      return errorResponse(
        "This request is not permitted.",
        403,
        ""
      );
    }

    // Handle browser CORS preflight.
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    // Only POST requests are supported.
    if (request.method !== "POST") {
      return errorResponse(
        "Method not allowed. Please submit the form using POST.",
        405,
        origin
      );
    }

    // Check content type.
    const contentType = request.headers.get("Content-Type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return errorResponse(
        "Invalid request format. Please submit JSON data.",
        415,
        origin
      );
    }

    // Check request size.
    const contentLength = Number(
      request.headers.get("Content-Length") || 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return errorResponse(
        "Your submission is too large.",
        413,
        origin
      );
    }

    try {
      // Read and validate JSON.
      const rawBody = await request.text();

      if (rawBody.length > MAX_BODY_SIZE) {
        return errorResponse(
          "Your submission is too large.",
          413,
          origin
        );
      }

      let data;

      try {
        data = JSON.parse(rawBody);
      } catch {
        return errorResponse(
          "Invalid JSON data. Please check your submission.",
          400,
          origin
        );
      }

      if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
      ) {
        return errorResponse(
          "Invalid form data.",
          400,
          origin
        );
      }

      // Honeypot: silently accept bot submissions.
      if (data.website) {
        return jsonResponse({
          success: true,
          message: "Your enquiry has been received."
        }, 200, origin);
      }

      // Validate individual fields.
      const validation = validateForm(data);

      if (!validation.valid) {
        return errorResponse(
          "Please correct the highlighted fields.",
          400,
          origin,
          validation.errors
        );
      }

      const { name, email, phone, message } = validation.values;

      // Check API configuration.
      if (!env.RESEND_API_KEY) {
        console.error("Configuration error: RESEND_API_KEY is missing.");

        return errorResponse(
          "Our enquiry service is temporarily unavailable. Please try again later.",
          503,
          origin
        );
      }

      const html = `
        <h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${email ? escapeHtml(email) : "Not given"}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `;

      let emailResponse;

      try {
        emailResponse = await fetch(
          "https://api.resend.com/emails",
          {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${env.RESEND_API_KEY}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              from: SENDER,
              to: RECIPIENTS,
              // Replying to the email answers the visitor, if they left an address.
              ...(email ? { reply_to: email } : {}),
              subject: `New Website Enquiry from ${name}`,
              html
            }),
            signal: AbortSignal.timeout(10000)
          }
        );
      } catch (error) {
        console.error(
          "Email provider network error:",
          error.message
        );

        return errorResponse(
          "We couldn't connect to our email service. Please try again shortly.",
          502,
          origin
        );
      }

      if (!emailResponse.ok) {
        const providerError = await emailResponse.text();

        console.error(
          "Resend API failure:",
          emailResponse.status,
          providerError
        );

        return errorResponse(
          "Your enquiry could not be sent. Please try again later.",
          502,
          origin
        );
      }

      return jsonResponse({
        success: true,
        message: "Thank you! Your enquiry has been submitted successfully."
      }, 200, origin);

    } catch (error) {
      console.error("Unexpected contact API error:", error);

      return errorResponse(
        "Something went wrong while processing your enquiry. Please try again.",
        500,
        origin
      );
    }
  }
};
