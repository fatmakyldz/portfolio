"use client";
import { SmartLink as Link } from "@/components/SmartLink";
import { useCallback, useEffect, useRef, useState } from "react";
import { offlineAnswer } from "@/lib/knowledge";
import { suggested } from "@/content/portfolio";

type Msg = { role: "user" | "assistant"; content: string; sources?: { title: string; url: string }[]; error?: boolean };

// Recent turns sent as context; the server trims further if needed.
const HISTORY = 10;


const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";
const MAX = 800;

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<Element | null>(null);

  const ask = useCallback(
    async (q: string) => {
      const question = q.trim().slice(0, MAX);
      if (!question || busy) return;
      const next: Msg[] = [...msgs, { role: "user", content: question }];
      setMsgs(next);
      setInput("");
      setBusy(true);
      setNote("");
      try {
        if (PREVIEW) throw new Error("preview");
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: next
              .filter((m) => !m.error)
              .slice(-HISTORY)
              .map(({ role, content }) => ({ role, content: content.slice(0, 1500) })),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setMsgs([...next, { role: "assistant", content: data.message ?? "Something went wrong. Please try again.", error: true }]);
        } else {
          setMsgs([...next, { role: "assistant", content: data.answer, sources: data.sources }]);
          if (data.mode === "offline") setNote("Answering directly from the portfolio text.");
        }
      } catch {
        const off = offlineAnswer(question);
        setMsgs([...next, { role: "assistant", content: off.answer, sources: off.sources }]);
        setNote(PREVIEW ? "Preview mode: answers come straight from the portfolio text, without the language model." : "Answering directly from the portfolio text.");
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs],
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      openerRef.current = document.activeElement;
      setOpen(true);
      const q = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (q) void ask(q);
      else setTimeout(() => inputRef.current?.focus(), 50);
    };
    window.addEventListener("fatma-ai:open", onOpen);
    return () => window.removeEventListener("fatma-ai:open", onOpen);
  }, [ask]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function close() {
    setOpen(false);
    (openerRef.current as HTMLElement | null)?.focus?.();
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="fai-title"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[min(86dvh,680px)] flex-col border-t border-ink bg-paper shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[420px] sm:border"
        >
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <h2 id="fai-title" className="font-serif text-2xl leading-none">Fatma AI</h2>
              <p className="mt-1.5 text-[13px] text-mute">An AI assistant, not Fatma. It answers only from this portfolio.</p>
            </div>
            <button type="button" onClick={close} className="-mr-2 px-2 py-1 text-2xl leading-none text-mute hover:text-ink" aria-label="Close assistant">
              ×
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-5 py-4" aria-live="polite">
            {msgs.length === 0 && (
              <div>
                <p className="text-[15px] text-body">Ask about Fatma&apos;s experience, projects, research, skills or relocation plans. Try one of these:</p>
                <ul className="mt-4 grid gap-2">
                  {suggested.map((q) => (
                    <li key={q}>
                      <button type="button" onClick={() => ask(q)} className="w-full border border-line px-3 py-2.5 text-left text-sm transition-colors hover:border-wine hover:text-wine">
                        {q}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <ol className="grid gap-4">
              {msgs.map((m, i) => (
                <li key={i} className={m.role === "user" ? "ml-8 bg-soft px-3.5 py-2.5 text-[15px]" : "text-[15px] leading-relaxed text-body"}>
                  <span className="sr-only">{m.role === "user" ? "You: " : "Fatma AI: "}</span>
                  <p className="whitespace-pre-line">{m.content}</p>
                  {m.sources && m.sources.length > 0 && (
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
                      {m.sources.map((s) => (
                        <Link key={s.url + s.title} href={s.url} onClick={() => window.innerWidth < 640 && close()} className="text-wine underline">
                          {s.title}
                        </Link>
                      ))}
                    </p>
                  )}
                </li>
              ))}
              {busy && <li className="text-sm text-mute">Looking through the portfolio…</li>}
            </ol>
          </div>

          <form
            className="border-t border-line px-4 py-3"
            onSubmit={(e) => {
              e.preventDefault();
              void ask(input);
            }}
          >
            {note && <p className="mb-2 text-[12px] text-mute">{note}</p>}
            <label htmlFor="fai-input" className="sr-only">Your question</label>
            <div className="flex gap-2">
              <textarea
                id="fai-input"
                ref={inputRef}
                rows={1}
                maxLength={MAX}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void ask(input);
                  }
                }}
                placeholder="Ask a question"
                className="min-h-11 flex-1 resize-none border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-ink"
              />
              <button type="submit" disabled={busy || !input.trim()} className="min-h-11 bg-ink px-4 text-sm font-medium text-paper disabled:opacity-40">
                Send
              </button>
            </div>
            <p className="mt-2 text-[11.5px] text-mute">AI answers can be incomplete. Visa status, salary and availability are not covered; contact Fatma directly.</p>
          </form>
        </div>
      )}
    </>
  );
}
