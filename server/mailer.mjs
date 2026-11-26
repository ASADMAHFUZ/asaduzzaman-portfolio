import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function loadEnvFile(root) {
  const file = path.join(root, ".env");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const refresh = key === "GMAIL_USER" || key === "GMAIL_APP_PASSWORD";
    if (process.env[key] && !refresh) continue;
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

export function readContactPayload(payload) {
  const clean = (value) => String(value || "").replace(/[\r\n]+/g, " ").trim();
  const name = clean(payload.name);
  const email = clean(payload.email);
  const subject = clean(payload.subject);
  const message = String(payload.message || "").trim();
  const honey = String(payload._honey || payload.honey || "").trim();

  if (honey) return { ok: true, spam: true };
  if (!name || !email || !message) {
    return { ok: false, error: "Name, email, and message are required." };
  }
  if (name.length > 120 || email.length > 200 || subject.length > 200 || message.length > 5000) {
    return { ok: false, error: "One of the fields is too long." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid email." };
  }

  return {
    ok: true,
    spam: false,
    data: { name, email, subject, message },
  };
}

export async function sendToInbox(payload) {
  const user = (process.env.GMAIL_USER || "mdasadujjaman101@gmail.com").trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  if (!pass) {
    const error = new Error("Gmail app password is not configured.");
    error.code = "NO_MAIL_SETUP";
    throw error;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const subject = payload.subject || `Portfolio message from ${payload.name}`;
  await transporter.sendMail({
    from: `"Portfolio contact" <${user}>`,
    to: user,
    replyTo: { name: payload.name, address: payload.email },
    subject,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.subject ? `Subject: ${payload.subject}` : "",
      "",
      payload.message,
    ]
      .filter((line) => line !== "")
      .join("\n"),
  });
}
