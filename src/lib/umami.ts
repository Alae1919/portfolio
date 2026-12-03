// Optional Umami analytics. Nothing is loaded unless UMAMI_SITE_ID is configured.
export const UMAMI_SRC = process.env.UMAMI_DOMAIN || "https://cloud.umami.is/script.js";
export const UMAMI_ORIGIN = URL.canParse(UMAMI_SRC) ? new URL(UMAMI_SRC).origin : "";
