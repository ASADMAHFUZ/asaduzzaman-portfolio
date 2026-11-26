import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnvFile, readContactPayload, sendToInbox } from "./mailer.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.CONTACT_PORT) || 5501;

loadEnvFile(ROOT);

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function handleContact(req, res) {
  try {
    loadEnvFile(ROOT);
    const raw = await readBody(req);
    const payload = JSON.parse(raw || "{}");
    const parsed = readContactPayload(payload);

    if (!parsed.ok) {
      return sendJson(res, 400, { success: false, error: parsed.error });
    }
    if (parsed.spam) {
      return sendJson(res, 200, { success: true, message: "Message sent." });
    }

    await sendToInbox(parsed.data);
    return sendJson(res, 200, {
      success: true,
      message: "Message sent.",
    });
  } catch (error) {
    if (error.code === "NO_MAIL_SETUP") {
      console.error(error.message);
      return sendJson(res, 503, {
        success: false,
        error: "The contact form is not connected to Gmail yet.",
      });
    }
    console.error(error);
    return sendJson(res, 500, {
      success: false,
      error: "Could not send the message. Please try again.",
    });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);

  if (req.method === "OPTIONS" && url.pathname === "/api/contact") {
    return sendJson(res, 204, {});
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    return handleContact(req, res);
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Contact API at http://127.0.0.1:${PORT}/api/contact`);
});
