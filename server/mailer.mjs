import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function buildHtml({ name, email, subject, message }) {
  const row = (label, value) => `
    <tr>
      <td style="padding:10px 14px;width:110px;color:#8a8f98;font-size:13px;vertical-align:top;border-bottom:1px solid #eee;">${label}</td>
      <td style="padding:10px 14px;color:#1a1d21;font-size:15px;border-bottom:1px solid #eee;">${value}</td>
    </tr>`;
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;background:#f4f4f6;padding:24px;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6e6ea;">
      <div style="background:linear-gradient(135deg,#FF8D5E,#FF6B6B);padding:18px 22px;color:#ffffff;">
        <div style="font-size:13px;opacity:.9;">New message from your portfolio</div>
        <div style="font-size:20px;font-weight:bold;margin-top:4px;">${escapeHtml(subject || "No subject")}</div>
      </div>
      <table style="width:100%;border-collapse:collapse;">
        ${row("Name", escapeHtml(name))}
        ${row("Email", `<a href="mailto:${escapeHtml(email)}" style="color:#FF6B6B;">${escapeHtml(email)}</a>`)}
        ${row("Subject", escapeHtml(subject || "—"))}
        ${row("Details", escapeHtml(message).replace(/\n/g, "<br>"))}
      </table>
      <div style="padding:14px 22px;color:#8a8f98;font-size:12px;">Hit Reply to answer ${escapeHtml(name)} directly.</div>
    </div>
  </div>`;
}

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
      `Subject: ${payload.subject || "-"}`,
      "",
      "Details:",
      payload.message,
    ].join("\n"),
    html: buildHtml(payload),
  });
}
