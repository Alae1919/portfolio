// Visit notifications: the pages of my apps POST here, and I get a push on my phone (ntfy).
// See src/app/api/visit/route.ts. Nothing is stored, and no IP address is sent.

/** Origins allowed to report a visit, and the name shown in the notification. */
export const VISIT_APPS: Record<string, string> = {
  "https://recruitai.be": "RecruitAI",
  "https://www.recruitai.be": "RecruitAI",
  "https://chessmind.eu": "REXCHESS",
  "https://www.chessmind.eu": "REXCHESS",
};

const BOT =
  /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime|monitor|facebookexternalhit|whatsapp|curl|wget|python|axios/i;

export function isBot(userAgent: string): boolean {
  return !userAgent || BOT.test(userAgent);
}

/** "Chrome · Windows", as far as the user agent tells. */
export function describeDevice(ua: string): string {
  const browser = /Edg\//.test(ua) ? "Edge"
    : /OPR\//.test(ua) ? "Opera"
    : /SamsungBrowser/.test(ua) ? "Samsung Internet"
    : /Firefox|FxiOS/.test(ua) ? "Firefox"
    : /Chrome|CriOS/.test(ua) ? "Chrome"
    : /Safari/.test(ua) ? "Safari"
    : "Navigateur inconnu";
  const os = /iPhone|iPad/.test(ua) ? "iOS"
    : /Android/.test(ua) ? "Android"
    : /Windows/.test(ua) ? "Windows"
    : /Mac OS X/.test(ua) ? "macOS"
    : /Linux/.test(ua) ? "Linux"
    : "système inconnu";
  return `${browser} · ${os}`;
}

const clean = (value: unknown, max: number) =>
  typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max)
    : "";

/** Only the site a visitor came from: a full referrer can carry search terms or private paths. */
function referrerHost(value: unknown): string {
  const raw = clean(value, 500);
  return URL.canParse(raw) ? new URL(raw).hostname : "";
}

export type Visit = { path?: unknown; referrer?: unknown };

export function visitMessage(visit: Visit, headers: Headers): string {
  // Set by Vercel from the visitor's address; the city is URL-encoded
  let city = headers.get("x-vercel-ip-city") ?? "";
  try {
    city = decodeURIComponent(city);
  } catch {
    // keep it as it came
  }
  const place = [clean(city, 60), headers.get("x-vercel-ip-country")]
    .filter(Boolean)
    .join(", ");
  // no query string: it can hold a token (password reset links...)
  const path = clean(visit.path, 120).split(/[?#]/)[0] || "/";
  return [
    `Page : ${path}`,
    `Lieu : ${place || "inconnu"}`,
    `Vient de : ${referrerHost(visit.referrer) || "accès direct"}`,
    describeDevice(headers.get("user-agent") ?? ""),
  ].join("\n");
}

// Per server instance, so approximate: enough to stop a script from flooding my phone.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 20;
const MAX_PER_VISITOR = 3;
let hits: { at: number; ip: string }[] = [];

export function underLimit(ip: string, now = Date.now()): boolean {
  hits = hits.filter((hit) => now - hit.at < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return false;
  if (hits.filter((hit) => hit.ip === ip).length >= MAX_PER_VISITOR) return false;
  hits.push({ at: now, ip });
  return true;
}
