import { NextResponse } from "next/server";

import { chatRequestSchema } from "@/lib/validation/chat";
import { postToN8n, n8nUrls } from "@/lib/n8n";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import type { ChatResponse } from "@/types";

export const runtime = "nodejs";

const FALLBACK_REPLY =
  "Czat jest chwilowo niedostępny. Napisz do nas na kontakt@dentaria.pl lub zadzwoń: +48 123 456 789 — chętnie pomożemy!";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!rateLimit(`chat:${ip}`, 20, 60_000).ok) {
    return NextResponse.json(
      { reply: "Zbyt wiele wiadomości. Spróbuj ponownie za chwilę." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { reply: "Nieprawidłowe żądanie." },
      { status: 400 },
    );
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { reply: "Nieprawidłowa wiadomość." },
      { status: 400 },
    );
  }

  const result = await postToN8n<ChatResponse>(n8nUrls.chat, parsed.data);

  if (!result.ok) {
    // Brak konfiguracji lub błąd n8n → przyjazny fallback (status 200, by UI pokazało tekst).
    return NextResponse.json(
      { reply: FALLBACK_REPLY, sessionId: parsed.data.sessionId },
      { status: 200 },
    );
  }

  const reply =
    typeof result.data?.reply === "string" && result.data.reply.length > 0
      ? result.data.reply
      : FALLBACK_REPLY;

  return NextResponse.json(
    { reply, sessionId: parsed.data.sessionId },
    { status: 200 },
  );
}
