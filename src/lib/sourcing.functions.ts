import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const ESS_RECIPIENT = "easysourcingsolution@gmail.com";
export const MAX_FILES = 5;
// Vercel Functions accept at most 4.5 MB bodies; base64 increases file size by ~33%.
export const MAX_TOTAL_BYTES = 3 * 1024 * 1024; // 3 MB of binary attachments combined
export const ALLOWED_EXTENSIONS = [
  "jpg", "jpeg", "png", "webp", "gif", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "csv", "ai", "eps", "svg", "zip",
];

const opt = z.string().trim().max(5000).optional().default("");

const schema = z.object({
  fullName: z.string().trim().min(1).max(150),
  company: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/),
  country: z.string().trim().min(1).max(100),
  contactMethod: opt,
  category: z.string().trim().min(1).max(100),
  requirement: z.string().trim().min(1).max(5000),
  quantity: z.string().trim().min(1).max(200),
  customization: opt,
  branding: opt,
  productCustomization: opt,
  packaging: opt,
  destination: z.string().trim().min(1).max(100),
  targetPrice: opt,
  timeline: opt,
  additional: opt,
  website: z.string().max(0).optional().default(""), // honeypot
  elapsedMs: z.number().min(0),
  files: z
    .array(
      z.object({
        name: z.string().max(200),
        type: z.string().max(200),
        size: z.number().min(0),
        base64: z.string(),
      }),
    )
    .max(MAX_FILES)
    .default([]),
});

export type SourcingRequest = z.input<typeof schema>;

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>");

export const submitSourcingRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    // Silent spam rejection: honeypot filled or submitted unrealistically fast.
    if (data.website || data.elapsedMs < 1500) return { ok: true as const };

    const total = data.files.reduce((s, f) => s + f.size, 0);
    if (total > MAX_TOTAL_BYTES) return { ok: false as const, error: "Files exceed the upload limit." };
    for (const f of data.files) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_EXTENSIONS.includes(ext)) return { ok: false as const, error: `File type not allowed: ${f.name}` };
    }

    const apiKey = process.env["RESEND_API_KEY"];
    // Optional. When unset we fall back to Resend's onboarding sender, which can
    // deliver to the Resend account owner's own address without a custom domain.
    // Set RESEND_FROM_EMAIL to a verified sender for production-grade delivery.
    const from = process.env["RESEND_FROM_EMAIL"] || "ESS Website <onboarding@resend.dev>";
    if (!apiKey) {
      console.error("Sourcing email unavailable: missing RESEND_API_KEY.");
      return { ok: false as const, error: "not_configured" };
    }

    const rows: [string, string][] = [
      ["Full Name", data.fullName],
      ["Company Name", data.company],
      ["Business Email", data.email],
      ["Phone / WhatsApp", data.phone],
      ["Country", data.country],
      ["Preferred Contact Method", data.contactMethod],
      ["Product Category", data.category],
      ["Product / Requirement", data.requirement],
      ["Estimated Quantity", data.quantity],
      ["Customization / Private Label", data.customization],
      ["Branding / Logo Requirements", data.branding],
      ["Product Customization Requirements", data.productCustomization],
      ["Packaging Requirements", data.packaging],
      ["Destination Country", data.destination],
      ["Target Price", data.targetPrice],
      ["Desired Delivery Timeline", data.timeline],
      ["Additional Requirements", data.additional],
      ["Attached Files", data.files.map((f) => f.name).join(", ")],
    ];
    const filled = rows.map(([k, v]) => [k, v || "—"] as const);
    const html = `<h2 style="font-family:Georgia,serif;color:#1f3d2b">New ESS Sourcing Request</h2>
<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${filled.map(([k, v]) => `<tr><td style="border:1px solid #ddd;background:#f6f3ea;font-weight:bold;vertical-align:top;width:220px">${esc(k)}</td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`).join("")}
</table>`;
    const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");

    let res: Response;
    try {
      res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [ESS_RECIPIENT],
          reply_to: data.email,
          subject: `New ESS Sourcing Request – ${data.category} – ${data.company}`,
          html,
          text,
          attachments: data.files.map((f) => ({ filename: f.name, content: f.base64 })),
        }),
      });
    } catch (error) {
      console.error("Sourcing email network error", error);
      return { ok: false as const, error: "send_failed" };
    }
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return { ok: false as const, error: "send_failed" };
    }
    return { ok: true as const };
  });
