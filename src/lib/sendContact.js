async function parseJson(response) {
  return response.json().catch(() => ({}));
}

export async function sendContactMessage(payload) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("API unavailable");
  }

  const data = await parseJson(response);
  if (!response.ok || data.success === false) {
    return {
      success: false,
      message: data.error || data.message || "Sorry, your message couldn’t be sent right now. Please email me directly at mdasadujjaman101@gmail.com.",
    };
  }

  return { success: true, message: data.message || "Message sent." };
}

export const CONTACT_EMAIL = "mdasadujjaman101@gmail.com";
