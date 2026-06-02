# Frontend Guide — stack, struktura i konwencje (stan faktyczny)

> Opis **wdrożonej** konfiguracji projektu DentAria oraz reguł rozwoju, żeby kolejne
> zmiany trzymały się ustalonego stacku. Uzupełnia `docs/CLAUDE.md` (intencja/reguły gry)
> i `docs/docs/ARCHITECTURE.md` (architektura n8n). Wygląd → `docs/docs/DESIGN_SYSTEM.md`.

---

## 1. Stack (zafiksowany)

| Element        | Wybór (wersja w `package.json`) |
|----------------|----------------------------------|
| Framework      | **Next.js 15** (App Router)      |
| Runtime UI     | **React 19**                     |
| Język          | **TypeScript** (`strict`)        |
| Styling        | **Tailwind CSS 4** (konfiguracja w CSS `@theme`, **bez** `tailwind.config.js`) |
| PostCSS        | `@tailwindcss/postcss` (`postcss.config.mjs`) |
| Komponenty UI  | **shadcn/ui** (Radix) w `src/components/ui/` + `tw-animate-css` |
| Ikony          | **lucide-react** (przez `src/components/Icon.tsx`) |
| Formularze     | **react-hook-form** + `@hookform/resolvers` + **zod** |
| Fonty          | `next/font/google` — **Fredoka** (display) + **Nunito** (body) |
| Automatyzacja  | **n8n** (webhooki) — tylko przez Route Handlery |
| Hosting        | **Vercel** (preview per branch, prod = `main`) |

**Nie zmieniaj stacku bez zgody.** Nie dodawaj nowych zależności bez akceptacji
(reguła z `docs/CLAUDE.md §7`). Świadomie **nie** używamy `@n8n/chat` — mamy własny widget
(ADR `0001`). Migracja z poprzedniego stacku JS/Next14/Tailwind3 opisana w ADR `0002`.

### Komendy

```bash
npm run dev        # serwer deweloperski
npm run build      # build produkcyjny (typy + ESLint blokują)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit (strict)
```

**Przed każdym pushem:** `npm run build` musi przejść (Vercel blokuje deploy przy błędach
typów/ESLint).

---

## 2. Struktura katalogów

```
src/
├── app/
│   ├── layout.tsx              # fonty, metadata, Navigation+Footer+ChatWidgetLoader
│   ├── page.tsx                # landing (composycja sekcji)
│   ├── globals.css             # @import tailwindcss + @theme (tokeny) + animacje
│   ├── (marketing)/            # grupa tras (bez segmentu URL)
│   │   ├── uslugi/page.tsx
│   │   ├── o-nas/page.tsx
│   │   └── rezerwacje/page.tsx
│   └── api/                    # Route Handlers = jedyne wejście do n8n (BFF)
│       ├── chat/route.ts
│       └── rezerwacja/route.ts
├── components/
│   ├── ui/                     # shadcn (button, input, textarea, label, select, accordion)
│   ├── sections/               # Hero, Stats, ServicesPreview, Trust, Faq, CtaBanner,
│   │                           #   PageHeader, Story, Team, Values, ReservationForm
│   ├── layout/                 # Navigation.tsx, Footer.tsx
│   ├── chat/                   # ChatWidget.tsx (client) + ChatWidgetLoader.tsx (lazy)
│   ├── decor/Decor.tsx         # inline SVG: bloby, strzałki, iskierki, buźki, plamki
│   └── Icon.tsx                # mapowanie nazwa (string z content) → ikona lucide
├── content/                    # treść strony, typowana (źródło prawdy treści)
│   ├── uslugi.ts  zespol.ts  wartosci.ts  statystyki.ts  faq.ts  kontakt.ts  nawigacja.ts
├── lib/
│   ├── n8n.ts                  # jedyny klient webhooków n8n (server-only)
│   ├── env.ts                  # walidacja zmiennych środowiskowych (zod), graceful
│   ├── rate-limit.ts           # rate-limit po IP (in-memory)
│   ├── utils.ts                # cn() (clsx + tailwind-merge)
│   └── validation/             # chat.ts, rezerwacja.ts (schematy zod)
└── types/index.ts              # współdzielone typy (KategoriaUslug, ChatRequest, ...)
```

Aliasy importów: **`@/*` → `./src/*`** (`tsconfig.json`).

---

## 3. Konwencje kodu

- **Server Components domyślnie.** `"use client"` tylko gdy potrzebny stan/interaktywność:
  obecnie `Navigation`, `ChatWidget`, formularz rezerwacji. Nie zamieniaj całych stron
  w komponenty klienckie (SEO/perf).
- **Treść → `src/content/*`** (typowana), nie hardkoduj jej w komponentach. Sekcje
  przyjmują dane z content lub jako propsy.
- **Nowa sekcja:** dodaj do `src/components/sections/`, wzoruj się na istniejących,
  trzymaj się `DESIGN_SYSTEM.md`. Composycję stron rób w `page.tsx`.
- **Komponenty UI** bierz z `components/ui/` (shadcn). Brakujący prymityw dodaj przez
  `npx shadcn@latest add <name>` i dostrój do palety (`components.json` już skonfigurowany).
- **Ikony:** używaj `Icon` (`components/Icon.tsx`) — w content trzymamy **nazwę** ikony
  (string lucide, np. `"ShieldCheck"`), nie komponent.
- **Naming:** komponenty `PascalCase`; trasy App Router (`page.tsx`/`route.ts`/`layout.tsx`);
  URL-e `kebab-case` po polsku (`/uslugi`, `/o-nas`, `/rezerwacje`); zmienne `camelCase`.
- Styl: Tailwind utility-first; powtarzalny wzorzec → komponent (nie kopiuj klas).
- Bez `console.log` i zakomentowanego kodu na produkcji.

---

## 4. Integracja n8n (krytyczne)

Pełna architektura: `docs/docs/ARCHITECTURE.md`, kontrakty: `docs/docs/DATA_MODEL.md`.
Reguły implementacyjne:

- **Przeglądarka NIGDY nie woła n8n.** Komponent kliencki → `POST /api/chat` lub
  `/api/rezerwacja` (Route Handler) → n8n. Route Handler = walidacja + bezpieczeństwo.
- **`src/lib/n8n.ts`** to jedyne miejsce z URL-em i tokenem webhooka (`postToN8n`).
  Timeout 12 s, nagłówek `X-Webhook-Token`. Zwraca `N8nResult<T>` (`{ok:true,data}` /
  `{ok:false, fallback?, error}`). **Brak URL → `fallback:true`** (UI: „napisz do nas mailem”),
  nie crashuje builda.
- **Walidacja zod po stronie serwera** dla każdego payloadu (`src/lib/validation/`),
  niezależnie od walidacji w UI. Formularz rezerwacji ma **honeypot `_hp`** (musi być puste).
- **Rate-limit** po IP w Route Handlerach (`src/lib/rate-limit.ts`, in-memory — na demo;
  przy skalowaniu rozważ Upstash/Vercel KV).
- **Czat:** `sessionId` = `crypto.randomUUID()` generowany raz na kliencie, stały w sesji;
  odpowiedzi renderowane jako **czysty tekst** (bez `dangerouslySetInnerHTML`).
  Widget jest **lazy** (`next/dynamic`, `ssr:false`) przez `ChatWidgetLoader`.

### Zmienne środowiskowe (`.env.example`)

| Zmienna | Publiczna? | Opis |
|---|---|---|
| `N8N_WEBHOOK_URL_CHAT` | nie | webhook workflow czatu |
| `N8N_WEBHOOK_URL_REZERWACJA` | nie | webhook workflow rezerwacji |
| `N8N_WEBHOOK_TOKEN` | nie | token w nagłówku `X-Webhook-Token` |
| `NEXT_PUBLIC_SITE_URL` | tak | bazowy URL (OG, kanonical) |

- **Sekrety nigdy z prefiksem `NEXT_PUBLIC_`** i nigdy w kodzie klienta. Ustawiaj je
  w Vercel Env (osobno Preview/Production), lokalnie w `.env.local` (gitignored).
- Bez skonfigurowanych webhooków aplikacja działa w **trybie graceful fallback**
  (czat i formularz pokazują komunikat zastępczy / ekran „Dziękujemy”).

---

## 5. Workflow rozwoju

1. **Branch per zmiana** (`feat/...`, `fix/...`) → push = **preview deploy** na Vercel.
   Merge do `main` = **production**. Nie pushuj dużych zmian wprost na `main`.
2. Jeden commit = jedna logiczna zmiana; nie łącz refaktoru z feature'em.
3. Nieoczywista decyzja techniczna → nowy ADR w `docs/docs/DECISIONS/NNNN-tytul.md`
   (wzór `0000-template.md`), numeracja rosnąca.
4. Nowy ticket/feature → wypełnij `docs/docs/TICKET_TEMPLATE.md`.
5. Po zmianie zachowania zaktualizuj odpowiedni dokument w `docs/`.

### Definition of Done
- [ ] Robi to, co opisuje ticket
- [ ] `npm run build` + `npm run lint` + `npm run typecheck` zielone
- [ ] Zgodne z `DESIGN_SYSTEM.md` (jeśli dotyczy UI) i regułami n8n (jeśli dotyczy API)
- [ ] Server-first; sekrety nie wyciekły do bundla (`grep N8N` w `.next/static` = pusto)
- [ ] Responsywność (mobile/desktop) i dostępność sprawdzone
- [ ] Brak `console.log`/martwego kodu

---

## 6. Powiązane dokumenty

- Reguły gry / brief agenta: `docs/CLAUDE.md`
- Wymagania produktowe: `docs/docs/PRD.md`
- Architektura (Next ↔ n8n): `docs/docs/ARCHITECTURE.md`
- Kontrakty danych / payloady: `docs/docs/DATA_MODEL.md`
- **System wizualny: `docs/docs/DESIGN_SYSTEM.md`**
- Decyzje: `docs/docs/DECISIONS/` (`0001` widget czatu, `0002` migracja stacku)
- ⚠️ `docs/design-proposal.md` — **nieaktualny** (stary kierunek teal)
