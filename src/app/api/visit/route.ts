import { isBot, underLimit, VISIT_APPS, visitMessage, type Visit } from "@/lib/visits";

const MAX_BODY = 2000;

/**
 * A page of one of my apps says it was opened (navigator.sendBeacon, once per browser tab),
 * and I get a push. Off until NTFY_TOPIC is set. The beacon never reads the answer: always 204.
 */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return done;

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
    const response = await fetch(process.env.NTFY_URL || "https://ntfy.sh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.NTFY_TOKEN
          ? { Authorization: `Bearer ${process.env.NTFY_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        topic,
        title: `Visite sur ${app}`,
        message: visitMessage(visit, request.headers),
        tags: ["eyes"],
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error(`Visit notification refused: ${response.status}`);
  } catch (error) {
    console.error("Visit notification failed", error);
  }
  return done;
}
