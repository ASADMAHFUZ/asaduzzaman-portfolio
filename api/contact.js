import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnvFile, readContactPayload, sendToInbox } from "../server/mailer.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
}

export default async function handler(req, res) {
  setCors(res);
  loadEnvFile(root);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  try {
    const payload = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const parsed = readContactPayload(payload);

    if (!parsed.ok) {
      return res.status(400).json({ success: false, error: parsed.error });
    }
    if (parsed.spam) {
      return res.status(200).json({ success: true, message: "Message sent." });
    }

    await sendToInbox(parsed.data);
    return res.status(200).json({ success: true, message: "Message sent." });
  } catch (error) {
    if (error.code === "NO_MAIL_SETUP") {
      console.error(error.message);
      return res.status(503).json({
        success: false,
        error: "Sorry, your message couldn’t be sent right now. Please email me directly at mdasadujjaman101@gmail.com.",
      });
    }
    console.error(error);
    return res.status(500).json({
      success: false,
      error: "Sorry, your message couldn’t be sent right now. Please email me directly at mdasadujjaman101@gmail.com.",
    });
  }
}
