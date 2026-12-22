export type ChatMessage = { role: "user" | "assistant"; content: string };

// maxChars applies to the question being asked now. Earlier turns are context:
// they are clipped and the oldest are dropped to fit the budget, never rejected.
export const LIMITS = { maxMessages: 12, maxChars: 800, maxHistoryChars: 1200, maxTotalChars: 8000 };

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

export type SanitizeResult = { ok: true; messages: ChatMessage[] } | { ok: false; reason: "invalid" | "too_long" };

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

// Validates and normalises the client payload.
// Only the latest user message is length-checked; history is trimmed to a budget.
export function checkMessages(input: unknown): SanitizeResult {
  if (!Array.isArray(input) || input.length === 0) return { ok: false, reason: "invalid" };
  const parsed: ChatMessage[] = [];
  for (const m of input.slice(-LIMITS.maxMessages * 2)) {
    if (!m || typeof m !== "object") return { ok: false, reason: "invalid" };
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return { ok: false, reason: "invalid" };
    const clean = content.replace(CONTROL, "").trim();
    if (clean) parsed.push({ role, content: clean });
  }
  const last = parsed[parsed.length - 1];
  if (!last || last.role !== "user") return { ok: false, reason: "invalid" };
  if (last.content.length > LIMITS.maxChars) return { ok: false, reason: "too_long" };

  // Walk back from the question, keeping as much recent context as fits.
  const kept: ChatMessage[] = [last];
  let total = last.content.length;
  for (let i = parsed.length - 2; i >= 0 && kept.length < LIMITS.maxMessages; i--) {
    const m = parsed[i];
    const text = m.content.length > LIMITS.maxHistoryChars ? m.content.slice(0, LIMITS.maxHistoryChars) + " [...]" : m.content;
    if (total + text.length > LIMITS.maxTotalChars) break;
    total += text.length;
    kept.unshift({ role: m.role, content: text });
  }
  // Merge consecutive turns from the same role and start with a user turn.
  const merged: ChatMessage[] = [];
  for (const m of kept) {
    const prev = merged[merged.length - 1];
    if (prev && prev.role === m.role) prev.content += "\n\n" + m.content;
    else merged.push({ ...m });
  }
  while (merged.length && merged[0].role !== "user") merged.shift();
  return { ok: true, messages: merged };
}

// Back-compatible helper: the cleaned messages, or null when the payload is unusable.
export function sanitizeMessages(input: unknown): ChatMessage[] | null {
  const r = checkMessages(input);
  return r.ok ? r.messages : null;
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
