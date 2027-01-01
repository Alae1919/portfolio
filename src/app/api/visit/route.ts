import { isBot, underLimit, VISIT_APPS, visitMessage, type Visit } from "@/lib/visits";

const MAX_BODY = 2000;

/**
 * A page of one of my apps says it was opened (navigator.sendBeacon, once per browser tab),
 * and my Telegram bot writes to me. Off until TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set. The beacon never reads the answer: always 204.
 */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return done;

  const origin = request.headers.get("origin") ?? "";
  // The portfolio reports to itself, under whatever domain serves it
  const own =
    URL.canParse(origin) && new URL(origin).host === request.headers.get("host");
  const app = own ? "Portfolio" : VISIT_APPS[origin];
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  if (!app || isBot(request.headers.get("user-agent") ?? "") || !underLimit(ip)) {
    return done;
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return done;
  let visit: Visit;
  try {
    visit = JSON.parse(text) ?? {};
  } catch {
    return done;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // plain text (no parse_mode): what a visitor sends cannot add formatting
      body: JSON.stringify({
        chat_id: chatId,
        text: `👀 Visite sur ${app}\n${visitMessage(visit, request.headers)}`,
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error(`Visit notification refused: ${response.status}`);
  } catch (error) {
    // the name only: the request's address holds the bot token
    console.error("Visit notification failed:", error instanceof Error ? error.name : "unknown");
  }
  return done;
}
