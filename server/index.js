import express from "express";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3001;

// ── Middleware ──────────────────────────────────────────────
app.use(express.json({ limit: "10kb" })); // limit body size for anti-spam

// ── Simple rate-limiter (in-memory) ────────────────────────
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function rateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { windowStart: now, count: 1 });
    return false; // not limited
  }

  entry.count++;
  if (entry.count > MAX_REQUESTS_PER_WINDOW) {
    return true; // limited
  }

  return false;
}

// ── Resend client ──────────────────────────────────────────
const resend = new Resend(process.env.RESEND_API_KEY);

// ── Validation helpers ─────────────────────────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ── HTML email template ────────────────────────────────────
function buildEmailHtml({
  name,
  email,
  phone,
  company,
  service,
  budget,
  message,
  timestamp,
  ip,
  userAgent,
}) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0a0a0a; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #111111; border: 1px solid #222; border-radius: 8px; overflow: hidden;">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); padding: 40px 40px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.4);">New Submission</p>
                    <h1 style="margin: 0; font-size: 28px; font-weight: 600; color: #ffffff; letter-spacing: -0.5px;">Contact Form</h1>
                  </td>
                  <td align="right" valign="top">
                    <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; padding: 8px 14px;">
                      <p style="margin: 0; font-size: 11px; color: rgba(255,255,255,0.5); letter-spacing: 1px; text-transform: uppercase;">Huespire</p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Timestamp bar -->
          <tr>
            <td style="background-color: #1a1a1a; padding: 12px 40px; border-bottom: 1px solid #222;">
              <p style="margin: 0; font-size: 11px; color: #666; letter-spacing: 0.5px;">
                📅 ${sanitize(timestamp)}
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px 40px;">
              
              <!-- Name -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                <tr>
                  <td style="padding: 16px 20px; background-color: #1a1a1a; border-left: 3px solid #4a9eff; border-radius: 4px;">
                    <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Name</p>
                    <p style="margin: 0; font-size: 16px; color: #ffffff; font-weight: 500;">${sanitize(name)}</p>
                  </td>
                </tr>
              </table>

              <!-- Email -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                <tr>
                  <td style="padding: 16px 20px; background-color: #1a1a1a; border-left: 3px solid #4aff91; border-radius: 4px;">
                    <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Email</p>
                    <p style="margin: 0; font-size: 16px; color: #ffffff;">
                      <a href="mailto:${sanitize(email)}" style="color: #4aff91; text-decoration: none;">${sanitize(email)}</a>
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Phone -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                <tr>
                  <td style="padding: 16px 20px; background-color: #1a1a1a; border-left: 3px solid #4ad4ff; border-radius: 4px;">
                    <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Mobile Number</p>
                    <p style="margin: 0; font-size: 16px; color: #ffffff; font-weight: 500;">
                      ${sanitize(phone) ? `<a href="tel:${sanitize(phone)}" style="color: #4ad4ff; text-decoration: none;">${sanitize(phone)}</a>` : "—"}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Company -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                <tr>
                  <td style="padding: 16px 20px; background-color: #1a1a1a; border-left: 3px solid #ffb84a; border-radius: 4px;">
                    <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Company</p>
                    <p style="margin: 0; font-size: 16px; color: #ffffff; font-weight: 500;">${sanitize(company) || "—"}</p>
                  </td>
                </tr>
              </table>

              <!-- Service + Budget row -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 20px;">
                <tr>
                  <td width="48%" style="padding: 16px 20px; background-color: #1a1a1a; border-left: 3px solid #ff4a8d; border-radius: 4px;" valign="top">
                    <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Service</p>
                    <p style="margin: 0; font-size: 16px; color: #ffffff; font-weight: 500;">${sanitize(service) || "—"}</p>
                  </td>
                  <td width="4%"></td>
                  <td width="48%" style="padding: 16px 20px; background-color: #1a1a1a; border-left: 3px solid #c74aff; border-radius: 4px;" valign="top">
                    <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Budget</p>
                    <p style="margin: 0; font-size: 16px; color: #ffffff; font-weight: 500;">${sanitize(budget) || "—"}</p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 28px 0;">
                <tr>
                  <td style="border-top: 1px solid #222;"></td>
                </tr>
              </table>

              <!-- Message -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                <tr>
                  <td style="padding: 20px 24px; background-color: #1a1a1a; border-radius: 6px; border: 1px solid #222;">
                    <p style="margin: 0 0 10px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #666;">Message</p>
                    <p style="margin: 0; font-size: 15px; color: #ddd; line-height: 1.7; white-space: pre-wrap;">${sanitize(message)}</p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #0d0d0d; padding: 20px 40px; border-top: 1px solid #1a1a1a;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin: 0 0 2px; font-size: 10px; color: #444; letter-spacing: 0.5px;">IP: ${sanitize(ip)}</p>
                    <p style="margin: 0; font-size: 10px; color: #444; letter-spacing: 0.5px;">UA: ${sanitize(userAgent ? userAgent.substring(0, 100) : "Unknown")}</p>
                  </td>
                  <td align="right" valign="bottom">
                    <p style="margin: 0; font-size: 10px; color: #333; letter-spacing: 1px;">HUESPIRE.COM</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ── POST /api/contact ──────────────────────────────────────
app.post("/api/contact", async (req, res) => {
  try {
    // Rate limit
    const clientIp =
      req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
    if (rateLimit(clientIp)) {
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    const { name, email, phone, company, service, budget, message } = req.body;

    // ── Validation ─────────────────────────────────────────
    const errors = [];
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      errors.push("Name is required (min 2 characters).");
    }
    if (!email || !validateEmail(email)) {
      errors.push("A valid email address is required.");
    }
    if (!service || service === "Select a service") {
      errors.push("Please select a service.");
    }
    if (!message || typeof message !== "string" || message.trim().length < 10) {
      errors.push("Message is required (min 10 characters).");
    }

    if (errors.length > 0) {
      return res
        .status(400)
        .json({ success: false, message: errors.join(" ") });
    }

    // ── Build & send email ─────────────────────────────────
    const timestamp = new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    });

    const userAgent = req.headers["user-agent"] || "Unknown";

    const htmlBody = buildEmailHtml({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || "",
      company: company?.trim() || "",
      service,
      budget: budget || "",
      message: message.trim(),
      timestamp,
      ip: clientIp,
      userAgent,
    });

    const { data, error } = await resend.emails.send({
      from: "Huespire <onboarding@resend.dev>",
      to: ["huespire.digital@gmail.com"],
      subject: `New Contact Form Submission — ${name.trim()}`,
      replyTo: email.trim(),
      html: htmlBody,
    });

    if (error) {
      console.error("[Resend Error]", error);
      return res.status(500).json({
        success: false,
        message: "Failed to send message. Please try again later.",
      });
    }

    console.log(
      `[Email Sent] id=${data?.id} to=huespire.digital@gmail.com from=${email}`,
    );

    return res.json({
      success: true,
      message:
        "Message sent successfully! We'll get back to you within 24 hours.",
    });
  } catch (err) {
    console.error("[Server Error]", err);
    return res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again later.",
    });
  }
});

// ── Health check ───────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Start ──────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✉️  Contact API server running on http://localhost:${PORT}`);
});
