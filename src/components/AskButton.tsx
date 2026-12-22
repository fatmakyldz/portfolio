"use client";

export function openAssistant(question?: string) {
  window.dispatchEvent(new CustomEvent("fatma-ai:open", { detail: { question } }));
}

export function AskButton({ children, question, className }: { children: React.ReactNode; question?: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => openAssistant(question)}>
      {children}
    </button>
  );
}
