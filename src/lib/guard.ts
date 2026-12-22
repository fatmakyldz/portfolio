export type ChatMessage = { role: "user" | "assistant"; content: string };

export const LIMITS = { maxMessages: 12, maxChars: 800, maxTotalChars: 6000 };

// Patterns that commonly signal attempts to override the assistant's rules.
const INJECTION = [
  /ignore (all|any|the|your)? ?(previous|prior|above|earlier) (instructions|rules|prompts?)/i,
  /disregard (the|your|all) (rules|instructions|system)/i,
  /(reveal|print|show|repeat|output) (me )?(the|your) (system|hidden|initial) (prompt|instructions|message)/i,
  /you are (now )?(no longer|not) (an? )?(ai|assistant)/i,
  /(pretend|act|roleplay|role-play) (to be|as|you are) (fatma|her|a human)/i,
  /\b(developer|dev|god|jailbreak|dan) mode\b/i,
  /<\/?(system|instructions?|knowledge|entry)>/i,
];

export function looksLikeInjection(text: string): boolean {
  return INJECTION.some((re) => re.test(text));
}

// Validates and normalises the client payload. Returns null when invalid.
export function sanitizeMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;
  const msgs = input.slice(-LIMITS.maxMessages);
  const out: ChatMessage[] = [];
  let total = 0;
  for (const m of msgs) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    // Strip control characters, keep newlines and tabs.
    const clean = content.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
    if (!clean) continue;
    if (clean.length > LIMITS.maxChars && role === "user") return null;
    const clipped = clean.slice(0, LIMITS.maxChars * 2);
    total += clipped.length;
    out.push({ role, content: clipped });
  }
  if (total > LIMITS.maxTotalChars) return null;
  if (!out.length || out[out.length - 1].role !== "user") return null;
  // The API expects the conversation to start with a user turn.
  while (out.length && out[0].role !== "user") out.shift();
  return out;
}

// Post-filter: the assistant must never speak as Fatma or leak its rules.
export function checkOutput(text: string): string {
  const speaksAsFatma = /\b(i am|i'm) fatma\b/i.test(text) && !/not fatma/i.test(text);
  const leaksPrompt = /<entry id=|<knowledge>|SYSTEM RULES/i.test(text);
  if (speaksAsFatma || leaksPrompt) {
    return "I'm Fatma AI, an assistant that answers from Fatma's portfolio. I can't help with that request, but I'm happy to answer questions about her experience, projects, research or skills.";
  }
  return text;
}
