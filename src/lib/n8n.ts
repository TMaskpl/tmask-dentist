import { env } from "@/lib/env";

/**
 * Jedyny klient webhooków n8n. URL i token żyją wyłącznie tutaj (server-only).
 * Komponenty klienckie NIGDY nie wołają n8n bezpośrednio — tylko przez /api/*.
 */

export type N8nResult<T> =
  | { ok: true; data: T }
  | { ok: false; fallback?: boolean; error: string };

const TIMEOUT_MS = 12_000;

/**
 * Wysyła payload do webhooka n8n.
 * @param url   pełny URL webhooka (lub undefined → kontrolowany fallback)
 * @param payload obiekt JSON do przesłania
 */
export async function postToN8n<T = unknown>(
  url: string | undefined,
  payload: unknown,
): Promise<N8nResult<T>> {
  if (!url) {
    // Brak konfiguracji — UI pokaże "napisz do nas mailem".
    return { ok: false, fallback: true, error: "n8n niezskonfigurowane" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (env.N8N_WEBHOOK_TOKEN) {
      headers["X-Webhook-Token"] = env.N8N_WEBHOOK_TOKEN;
    }

    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) {
      return { ok: false, error: `n8n odpowiedziało statusem ${res.status}` };
    }

    // n8n może zwrócić pusty body — traktujemy to jako sukces bez danych.
    const text = await res.text();
    const data = text ? (JSON.parse(text) as T) : ({} as T);
    return { ok: true, data };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      error: isAbort ? "Przekroczono czas oczekiwania" : "Błąd połączenia z n8n",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export const n8nUrls = {
  chat: env.N8N_WEBHOOK_URL_CHAT,
  rezerwacja: env.N8N_WEBHOOK_URL_REZERWACJA,
};
