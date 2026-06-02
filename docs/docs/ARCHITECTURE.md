# Architecture — <Nazwa projektu>

## 1. Diagram wysokopoziomowy (opis tekstowy)
```
[Browser]
   │  HTTPS
   ▼
[Next.js na Vercel]
   ├── Server Components / static pages   (landing, usługi, kontakt)
   ├── /api/chat        (Route Handler)  ──webhook──▶ [n8n: Chat workflow]  ──▶ [LLM API]
   └── /api/rezerwacja  (Route Handler)  ──webhook──▶ [n8n: Rezerwacja workflow]
                                                          ├──▶ Email (SMTP/Resend)
                                                          ├──▶ Google Calendar / Sheets
                                                          └──▶ CRM / Slack / inne
```
Kluczowa zasada: **przeglądarka nigdy nie woła n8n bezpośrednio.** Route Handler w Next.js jest
warstwą BFF — ukrywa webhook URL, waliduje input, dodaje rate limiting i mapuje błędy.

## 2. Komponenty

### Next.js (Vercel)
- **Strony prezentacyjne** — Server Components, statyczny render gdzie się da (szybkość, SEO).
- **Sekcje** — Hero, Usługi, Cennik, O nas, Opinie, FAQ, CTA, Kontakt (komponenty w `src/components/sections/`).
- **Widget czatu** — komponent kliencki (`"use client"`), lazy-loadowany; gotowy `@n8n/chat` lub własny.
- **Route Handlers** (`src/app/api/*`) — jedyne miejsce, które rozmawia z n8n.

### n8n (chatbot + automatyzacje)
- **Chat workflow:** Webhook/Chat Trigger → (Memory + LLM/agent) → odpowiedź. Trzyma kontekst po `sessionId`.
- **Rezerwacja workflow:** Webhook → walidacja → akcje (mail potwierdzający, wpis do kalendarza/arkusza, notyfikacja właściciela).
- Hosting: n8n.cloud lub self-hosted (VPS/Docker). URL webhooka w zmiennej środowiskowej Vercela.

### Integracje zewnętrzne (po stronie n8n, nie Next.js)
- **LLM:** OpenAI / Anthropic / inny — skonfigurowany w węźle AI w n8n.
- **Email / kalendarz / CRM:** węzły n8n. Next.js o nich nie wie — przekazuje tylko payload.

## 3. Warstwy w aplikacji Next.js

```
Server Component / Page        ← render treści, SEO, metadata
   │
Client Component (czat/form)   ← interaktywność, stan, fetch do /api/*
   │
Route Handler (/api/*)         ← walidacja (zod), rate limit, autoryzacja, wywołanie n8n
   │
lib/n8n.ts                     ← jedyny klient webhooków n8n (URL, timeout, retry, błędy)
```

Zasady:
- Komponent kliencki woła **własny** endpoint (`/api/chat`), nigdy webhook n8n wprost.
- Route Handler nie zawiera logiki biznesowej domeny — deleguje do n8n; robi walidację i bezpieczeństwo.
- `lib/n8n.ts` to jedyne miejsce z URL-em i sekretem webhooka.

## 4. Wzorce integracji (Next.js ↔ n8n)
- **Czat (synchroniczny):** `POST /api/chat {sessionId, message}` → n8n → `{reply}`. W MVP wystarczy.
- **Czat (streaming, opcjonalnie):** Route Handler przekazuje `ReadableStream` z odpowiedzi n8n do klienta (SSE). Decyzja przez ADR.
- **Formularz rezerwacji:** walidacja zod w UI + ponownie w Route Handlerze → `POST` do n8n → komunikat sukcesu/błędu.
- **Idempotencja/anty-spam:** honeypot w formularzu + rate limit po IP w Route Handlerze.
- **Sesja czatu:** `sessionId` generowany na kliencie (`crypto.randomUUID()`), wysyłany przy każdej wiadomości.

## 5. Bezpieczeństwo
- **Sekrety:** `N8N_WEBHOOK_URL` i klucze tylko w Vercel Env (bez `NEXT_PUBLIC_`). Nigdy w kodzie klienta.
- **Walidacja:** każdy payload do n8n walidowany przez zod po stronie serwera.
- **Rate limiting:** na `/api/chat` i `/api/rezerwacja` (np. limit po IP; Vercel KV / Upstash jeśli potrzebny trwały licznik).
- **CORS:** Route Handlery odpowiadają tylko własnemu originowi (domyślnie ok dla same-origin fetch).
- **Webhook n8n:** zabezpieczony nagłówkiem/tokenem, który dokłada Route Handler (`X-Webhook-Token`).
- **Sanityzacja:** treść z czatu renderowana jako tekst; HTML z LLM tylko po sanitizacji (np. `isomorphic-dompurify`).

## 6. Observability
- **Vercel:** logi funkcji (Route Handlers), Vercel Analytics / Speed Insights (opcjonalnie).
- **n8n:** historia wykonań workflow (executions) do debugowania.
- **Błędy:** Route Handler loguje błąd serwera, ale do UI zwraca ogólny komunikat.

## 7. Deployment
- **Vercel:** push na branch = preview deploy; merge do `main` = production.
- **Env vars:** ustawione osobno dla Preview i Production w panelu Vercel.
- **Build:** Vercel uruchamia `next build`; błędy typów/ESLint blokują deploy.
- **Domena:** `*.vercel.app` na demo; custom domain klienta podpinany w Vercel gdy zaakceptuje.
- **n8n:** wdrażane/utrzymywane osobno; po zmianie URL webhooka zaktualizuj env w Vercel.

## 8. Czego unikamy świadomie
- Wołania webhooków n8n bezpośrednio z przeglądarki (wyciek URL, brak walidacji).
- Własnej bazy danych / ORM / systemu logowania w MVP (od tego jest n8n + usługi zewnętrzne).
- Robienia całej strony komponentem klienckim („use client" na wszystkim) — psuje SEO i performance.
- Dodatkowych frameworków UI / state managerów, gdy wystarczy React + Tailwind.
- Trzymania sekretów w kodzie lub w zmiennych `NEXT_PUBLIC_`.
