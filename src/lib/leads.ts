/**
 * Lead capture → Google Sheets (via a Google Apps Script web app).
 *
 * The site is static (Cloudflare Pages), so every form posts its data to an
 * Apps Script endpoint that appends a row to a tab in one Google Sheet.
 * Setup steps and the script itself live in `google-apps-script/`.
 *
 * Configure the endpoint with VITE_LEADS_ENDPOINT (in .env locally and in
 * Cloudflare Pages → Settings → Environment variables for production).
 */

export type LeadSheet = "Subscriptions" | "Consultations" | "Demo Requests";

export type LeadData = Record<string, string | number | boolean | null | undefined>;

const ENDPOINT = ((import.meta.env["VITE_LEADS_ENDPOINT"] as string | undefined) ?? "").trim();

export const isLeadsConfigured = ENDPOINT.startsWith("https://script.google.com/");

/** Egyptian mobile (01xxxxxxxxx) or an international number with 8–15 digits. */
export function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, "");
  return /^01[0125]\d{8}$/.test(digits) || /^\+?\d{8,15}$/.test(digits);
}

/**
 * Sends a lead to the sheet and resolves to true only when the sheet confirms
 * the row was saved. Never throws.
 *
 * `honeypot` is the value of a hidden field real users never fill; when it is
 * non-empty the submission is treated as spam and silently "succeeds".
 */
export async function submitLead(sheet: LeadSheet, data: LeadData, honeypot = ""): Promise<boolean> {
  if (honeypot.trim() !== "") return true;
  if (!isLeadsConfigured) {
    if (import.meta.env.DEV) console.warn("[leads] VITE_LEADS_ENDPOINT is not set; lead not saved", sheet, data);
    return false;
  }

  const payload = {
    sheet,
    data: {
      ...data,
      page: typeof window !== "undefined" ? window.location.pathname : "",
      language: typeof document !== "undefined" ? document.documentElement.lang : "",
    },
  };

  try {
    // text/plain keeps this a "simple" CORS request (no preflight, which Apps
    // Script does not answer); Apps Script replies with Access-Control-Allow-Origin: *.
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!json.ok && import.meta.env.DEV) console.warn("[leads] sheet rejected lead", json.error);
    return json.ok === true;
  } catch (err) {
    if (import.meta.env.DEV) console.warn("[leads] failed to send lead", err);
    return false;
  }
}
