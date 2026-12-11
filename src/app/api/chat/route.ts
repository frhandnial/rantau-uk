import { chatAiConfigured, systemPrompt } from "@/lib/chat-ai";

// POST { messages: [{ role, content }] } -> { reply } or { error }. Nothing is stored or logged.
// On any error the chat falls back to its built-in answers, so visitors always get a reply.

const MAX_BODY = 16_000;
const MAX_CHARS = 500;
const HISTORY = 8;

type Message = { role: "user" | "assistant"; content: string };

const reply = (data: object, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

// A light brake per visitor. Each server instance keeps its own count, so also set a
// spending limit with the AI provider.
const visits = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  if (visits.size > 5000) visits.clear();
  const recent = (visits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= 40 || recent.filter((t) => now - t < 60_000).length >= 10) return true;
  visits.set(ip, [...recent, now]);
  return false;
}

function sameSite(request: Request): boolean {
  try {
    return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host");
  } catch {
    return false;
  }
}

function clean(body: unknown): Message[] | null {
  const list = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || !list.length) return null;
  const out: Message[] = [];
  for (const m of list.slice(-HISTORY)) {
    if ((m?.role !== "user" && m?.role !== "assistant") || typeof m.content !== "string") return null;
    const content = m.content.trim();
    if (!content || (m.role === "user" && content.length > MAX_CHARS)) return null;
    out.push({ role: m.role, content: content.slice(0, 1500) });
  }
  return out.at(-1)?.role === "user" ? out : null;
}

export async function POST(request: Request) {
  if (!sameSite(request)) return reply({ error: "forbidden" }, 403);
  if (!chatAiConfigured()) return reply({ error: "off" }, 503);
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (tooMany(ip)) return reply({ error: "slow_down" }, 429);

  let messages: Message[] | null = null;
  try {
    const text = await request.text();
    if (text.length <= MAX_BODY) messages = clean(JSON.parse(text));
  } catch {
    // not JSON: handled below
  }
  if (!messages) return reply({ error: "bad_request" }, 400);

  const model = process.env.CHAT_MODEL ?? "";
  try {
    const response = await fetch(process.env.CHAT_API_URL ?? "", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.CHAT_API_KEY}` },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model,
        temperature: 0.3,
        messages: [{ role: "system", content: systemPrompt() }, ...messages],
        [/gemma-4|gpt-oss|qwen3/.test(model) ? "max_completion_tokens" : "max_tokens"]: 400,
        // Gemma 4 "thinks" first by default, which can use up the whole reply allowance
        ...(/gemma-4/.test(model) && { chat_template_kwargs: { enable_thinking: false } }),
      }),
    });
    if (!response.ok) return reply({ error: "busy" }, 503);
    const data = await response.json();
    const raw: unknown = data?.choices?.[0]?.message?.content;
    const text = typeof raw === "string" ? raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim().slice(0, 2500) : "";
    return text ? reply({ reply: text }) : reply({ error: "busy" }, 503);
  } catch {
    return reply({ error: "busy" }, 503);
  }
}
