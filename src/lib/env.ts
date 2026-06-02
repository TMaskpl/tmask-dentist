import { z } from "zod";

/**
 * Walidacja zmiennych środowiskowych (server-side).
 *
 * Wszystkie zmienne n8n są OPCJONALNE — brak konfiguracji nie może wywrócić
 * builda ani runtime'u. Gdy ich brak, klient n8n zwraca kontrolowany fallback,
 * a UI pokazuje przyjazny komunikat ("napisz do nas mailem").
 *
 * Sekrety NIE mają prefiksu NEXT_PUBLIC_ — nigdy nie trafiają do bundla klienta.
 */
const serverEnvSchema = z.object({
  N8N_WEBHOOK_URL_CHAT: z.string().url().optional(),
  N8N_WEBHOOK_URL_REZERWACJA: z.string().url().optional(),
  N8N_WEBHOOK_TOKEN: z.string().min(1).optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

const parsed = serverEnvSchema.safeParse({
  N8N_WEBHOOK_URL_CHAT: process.env.N8N_WEBHOOK_URL_CHAT,
  N8N_WEBHOOK_URL_REZERWACJA: process.env.N8N_WEBHOOK_URL_REZERWACJA,
  N8N_WEBHOOK_TOKEN: process.env.N8N_WEBHOOK_TOKEN,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

/**
 * Gdy wartość jest błędna (np. nie-URL), traktujemy ją jak brak — graceful.
 * Dzięki temu pomyłka w panelu Vercel nie blokuje deployu, tylko włącza fallback.
 */
export const env = parsed.success
  ? parsed.data
  : {
      N8N_WEBHOOK_URL_CHAT: undefined,
      N8N_WEBHOOK_URL_REZERWACJA: undefined,
      N8N_WEBHOOK_TOKEN: undefined,
      NEXT_PUBLIC_SITE_URL: undefined,
    };
