"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { ToothMark } from "@/components/decor/Decor";

interface Msg {
  role: "user" | "bot";
  text: string;
}

const GREETING: Msg = {
  role: "bot",
  text: "Cześć! Jestem asystentem DentArii. Zapytaj mnie o usługi, ceny albo umów wizytę. W czym pomóc?",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // sessionId stały w obrębie sesji (jedna rozmowa).
  // Fallback dla HTTP (brak secure context — crypto.randomUUID niedostępne).
  useEffect(() => {
    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
          });
    setSessionId(id);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: text }),
      });
      const data: { reply?: string } = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text:
            data.reply ??
            "Coś poszło nie tak. Napisz do nas na kontakt@dentaria.pl.",
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text: "Nie udało się połączyć. Napisz do nas na kontakt@dentaria.pl lub zadzwoń: +48 123 456 789.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Panel */}
      <div
        className={cn(
          "fixed bottom-24 right-4 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border-2 border-ink/10 bg-cream shadow-2xl transition-all duration-300 sm:right-6",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0",
        )}
        role="dialog"
        aria-label="Czat z asystentem DentAria"
        aria-hidden={!open}
      >
        {/* Header */}
        <div className="flex items-center gap-3 bg-sunny px-4 py-3.5 text-ink">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-sunny">
            <ToothMark className="size-5" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-base font-bold">Asystent DentAria</p>
            <p className="text-[11px] font-semibold text-ink/70">
              zwykle odpowiada od razu
            </p>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex h-80 flex-col gap-3 overflow-y-auto px-4 py-4"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                m.role === "user"
                  ? "self-end bg-ink text-cream"
                  : "self-start border border-border bg-white text-ink",
              )}
            >
              {m.text}
            </div>
          ))}
          {loading && (
            <div className="self-start rounded-2xl border border-border bg-white px-3.5 py-2.5 text-sm text-ink-soft">
              <span className="inline-flex gap-1">
                <span className="size-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:-0.3s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:-0.15s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-ink-soft" />
              </span>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={send}
          className="flex items-center gap-2 border-t border-border bg-white p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Napisz wiadomość…"
            aria-label="Treść wiadomości"
            maxLength={2000}
            className="h-11 flex-1 rounded-full border-2 border-border bg-cream px-4 text-sm text-ink placeholder:text-ink-soft/60 focus:border-sunny-dark focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Wyślij"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sunny text-ink transition-colors hover:bg-sunny-dark disabled:opacity-40"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>

      {/* Floating bubble */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Zamknij czat" : "Otwórz czat"}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 flex size-15 items-center justify-center rounded-full bg-sunny text-ink shadow-[0_5px_0_0_var(--color-sunny-dark)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none sm:right-6"
        style={{ width: "3.5rem", height: "3.5rem" }}
      >
        {open ? (
          <X className="size-6" />
        ) : (
          <MessageCircle className="size-6" />
        )}
      </button>
    </>
  );
}
