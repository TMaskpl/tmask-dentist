import { NextResponse } from "next/server";

import { rezerwacjaSchema } from "@/lib/validation/rezerwacja";
import { postToN8n, n8nUrls } from "@/lib/n8n";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import type { RezerwacjaAck } from "@/types";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!rateLimit(`rezerwacja:${ip}`, 5, 60_000).ok) {
    return NextResponse.json(
      { ok: false, error: "Zbyt wiele zgłoszeń. Spróbuj ponownie za chwilę." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Nieprawidłowe żądanie." },
      { status: 400 },
    );
  }

  const parsed = rezerwacjaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Sprawdź poprawność formularza." },
      { status: 400 },
    );
  }

  // Honeypot: jeśli pole _hp wypełnione → udajemy sukces, nic nie wysyłamy.
  if (parsed.data._hp) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const { _hp, ...payload } = parsed.data;
  void _hp;
  const result = await postToN8n<RezerwacjaAck>(n8nUrls.rezerwacja, payload);

  if (!result.ok) {
    // Brak n8n lub błąd → kontrolowany fallback dla UI ("napisz do nas mailem").
    return NextResponse.json(
      { ok: false, fallback: result.fallback ?? false },
      { status: 200 },
    );
  }

  // n8n zwróciło 200 ale z ok:false — np. "termin zajęty". Przekazujemy message do UI.
  if (result.data?.ok === false) {
    return NextResponse.json(
      { ok: false, message: result.data.message },
      { status: 200 },
    );
  }

  return NextResponse.json(
    { ok: true, ref: result.data?.ref },
    { status: 200 },
  );
}
