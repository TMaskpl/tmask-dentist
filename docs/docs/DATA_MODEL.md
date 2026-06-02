# Data Model / Kontrakty danych — <Nazwa projektu>

> W tych projektach zwykle **nie ma własnej bazy danych**. „Model danych" = kontrakty
> payloadów między Next.js (Route Handlers) a n8n oraz kształt statycznej treści strony.
> To jedno źródło prawdy — Route Handler, schemat zod i węzeł Webhook w n8n muszą się zgadzać.

## 1. Przepływ danych (ASCII)

```
Klient ──(ChatRequest)──▶ /api/chat ──(forward)──▶ n8n ──(ChatResponse)──▶ klient
Klient ──(RezerwacjaRequest)──▶ /api/rezerwacja ──▶ n8n ──(Ack)──▶ klient
Strona ◀── content/uslugi.ts (statyczna treść usług)
```

## 2. Kontrakty payloadów (Next.js ↔ n8n)

### ChatRequest  (klient → /api/chat → n8n)
| Pole | Typ | Wymagane | Opis |
|---|---|---|---|
| sessionId | string (uuid) | tak | identyfikator rozmowy, stały w sesji |
| message | string (1–2000) | tak | wiadomość użytkownika |
| meta | object | nie | np. język, źródło (która podstrona) |

### ChatResponse  (n8n → /api/chat → klient)
| Pole | Typ | Opis |
|---|---|---|
| reply | string | odpowiedź chatbota |
| sessionId | string | echo identyfikatora sesji |
| actions | object[] | opcjonalne (np. „pokaż przycisk rezerwacji") |

### RezerwacjaRequest  (formularz → /api/rezerwacja → n8n)
| Pole | Typ | Constraints | Opis |
|---|---|---|---|
| imie | string | not null, 2–100 | imię i nazwisko |
| email | string | email | kontakt |
| telefon | string | opcjonalnie, regex | telefon |
| usluga | string | enum z listy usług | wybrana usługa |
| termin | string | ISO date/datetime | preferowany termin |
| wiadomosc | string | max 2000 | dodatkowe info |
| _hp | string | musi być puste | honeypot anty-spam |

### Ack  (n8n → /api/rezerwacja → klient)
| Pole | Typ | Opis |
|---|---|---|
| ok | boolean | czy n8n przyjął zgłoszenie |
| ref | string | opcjonalny numer/identyfikator zgłoszenia |

## 3. Schematy zod (przykład — `src/lib/validation/`)
```ts
import { z } from "zod";

export const chatRequestSchema = z.object({
  sessionId: z.string().uuid(),
  message: z.string().min(1).max(2000),
  meta: z.record(z.string()).optional(),
});

export const rezerwacjaSchema = z.object({
  imie: z.string().min(2).max(100),
  email: z.string().email(),
  telefon: z.string().min(6).max(20).optional(),
  usluga: z.string().min(1),
  termin: z.string(),                 // walidacja daty wg potrzeb
  wiadomosc: z.string().max(2000).optional(),
  _hp: z.string().max(0).optional(),  // honeypot: musi być puste
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type RezerwacjaRequest = z.infer<typeof rezerwacjaSchema>;
```

## 4. Statyczna treść strony (jeśli nie ma CMS)

### Usługa (Service) — `src/content/uslugi.ts`
| Pole | Typ | Opis |
|---|---|---|
| slug | string | identyfikator URL |
| nazwa | string | tytuł usługi |
| opis | string | krótki opis |
| cena | string | „od 200 zł" / „wycena indywidualna" |
| ikona | string | nazwa ikony lucide |

Inne treści (Hero, FAQ, opinie) trzymaj analogicznie w `src/content/` lub jako propsy sekcji.

## 5. Zmienne środowiskowe (kontrakt env)
> Pełna lista w `.env.example`. Waliduj na starcie przez `src/lib/env.ts` (zod).

| Zmienna | Gdzie | Publiczna? | Opis |
|---|---|---|---|
| N8N_WEBHOOK_URL_CHAT | serwer | nie | webhook workflow czatu |
| N8N_WEBHOOK_URL_REZERWACJA | serwer | nie | webhook workflow rezerwacji |
| N8N_WEBHOOK_TOKEN | serwer | nie | token dokładany w nagłówku do n8n |
| NEXT_PUBLIC_SITE_URL | klient | tak | bazowy URL strony (og, kanonical) |

## 6. Niezmienniki
- Każdy payload do n8n jest walidowany przez zod **po stronie serwera** zanim zostanie wysłany.
- `sessionId` jest stały w obrębie jednej rozmowy czatu (generowany raz na kliencie).
- Sekrety (`N8N_*`) nigdy nie mają prefiksu `NEXT_PUBLIC_`.
- Kontrakt payloadu zmienia się **jednocześnie** w zod-schemacie i w węźle Webhook n8n (inaczej cisza/błąd).
