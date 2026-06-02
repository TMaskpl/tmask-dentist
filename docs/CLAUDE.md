# CLAUDE.md — Project Context for Claude Code

> Ten plik jest pierwszym, który Claude Code czyta przy starcie projektu.
> Zawiera wszystkie najważniejsze informacje do skutecznej pracy nad kodem.
> **Jeśli czegoś tu nie ma — zapytaj zanim zaczniesz pisać kod.**

---

## 1. Project Snapshot

- **Project name:** <NAZWA_PROJEKTU>
- **One-liner:** <Jednozdaniowy opis: co to robi i dla kogo>
- **Status:** <demo / MVP / prezentacja klientowi>
- **Owner / kontakt:** <imię, rola>
- **Repository:** <url>
- **Hosting:** Vercel (preview deploy per PR + production)
- **Domena demo:** <projekt>.vercel.app  (+ ewentualnie custom domain klienta)

## 2. Business Context (CRITICAL — czytaj zawsze)

### Po co istnieje ten projekt?
<2–4 zdania. To zwykle landing/strona demo dla klienta z chatbotem AI, który pomaga
w rezerwacji, odpowiada na pytania o usługi, ceny, dostępność. Cel: pokazać klientowi
działający produkt na Vercel w krótkim czasie i niskim kosztem.>

### Kto jest użytkownikiem?
- **Klient końcowy (gość strony):** wchodzi na stronę, chce szybko znaleźć informację
  o usłudze / dokonać rezerwacji / porozmawiać z chatbotem.
- **Klient-zleceniodawca (właściciel biznesu):** ocenia demo, chce zobaczyć efekt „wow”
  i prostotę obsługi; nie interesuje go stack techniczny.

### Co JEST w zakresie (in scope)
- Statyczna/serwerowo renderowana strona prezentacyjna (landing, usługi, kontakt).
- Widget chatbota podpięty pod workflow w **n8n** (rezerwacje, FAQ, info o usługach).
- Formularz kontaktowy/rezerwacyjny przekazywany do n8n (mail, kalendarz, CRM).
- Deploy na Vercel z preview per branch.

### Co NIE JEST w zakresie (out of scope, non-goals)
- Własny backend z bazą danych i logowaniem użytkowników (chyba że PRD mówi inaczej).
- Panel administracyjny — zarządzanie treścią/rezerwacjami żyje w n8n / zewnętrznych narzędziach.
- Skomplikowane integracje płatności w MVP.
- ...

### Kryteria sukcesu / KPI
- Demo działa na Vercel pod publicznym URL-em.
- Chatbot odpowiada sensownie na 5–10 typowych pytań klienta.
- Rezerwacja/kontakt trafia do n8n i wyzwala ustaloną akcję (mail/kalendarz).
- ...

---

## 3. Tech Stack (lock-in)

> Te decyzje są podjęte. Nie sugeruj alternatyw bez wyraźnej prośby.

- **Framework:** Next.js <wersja, domyślnie 15.x> (App Router), React <19.x>
- **Język:** TypeScript (strict)
- **Styling:** Tailwind CSS <4.x> + (opcjonalnie) shadcn/ui dla komponentów
- **Komponenty UI / ikony:** shadcn/ui, lucide-react
- **Hosting / runtime:** Vercel (Edge/Node runtime per route handler)
- **Chatbot / automatyzacja:** **n8n** (self-hosted lub n8n.cloud) — webhook + AI workflow
- **Widget czatu:** `@n8n/chat` (embed) **lub** własny komponent React + Route Handler proxy
- **Formularze:** react-hook-form + zod (walidacja)
- **Zarządzanie treścią:** pliki MD/MDX lub stały content w repo (brak CMS w MVP)
- **Analityka:** Vercel Analytics (opcjonalnie)
- **Testy:** Vitest + React Testing Library (unit), Playwright (e2e, jeśli stosujemy)
- **Linting / format:** ESLint (next/core-web-vitals), Prettier, `tsc --noEmit`
- **CI/CD:** Vercel (auto z GitHub) + opcjonalnie GitHub Actions na lint/test
- **Sekrety:** Vercel Environment Variables (zmienne `NEXT_PUBLIC_*` tylko gdy świadomie publiczne)

## 4. Architecture & Conventions

### Struktura katalogów (docelowa)
```
project_root/
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts            # (przy Tailwind 4 może być w CSS @theme)
├── components.json               # shadcn/ui
├── .env.local                    # NIE commitować
├── .env.example
├── CLAUDE.md                     # ten plik
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md             # tu: kontrakty danych + payloady n8n
│   └── DECISIONS/                # ADR-y
├── public/                       # statyczne assety (obrazy, og-image)
├── src/
│   ├── app/                      # App Router
│   │   ├── layout.tsx            # root layout, metadata, fonty
│   │   ├── page.tsx              # landing
│   │   ├── globals.css
│   │   ├── (marketing)/          # grupy tras: usługi, o nas, kontakt
│   │   │   ├── uslugi/page.tsx
│   │   │   └── kontakt/page.tsx
│   │   └── api/                  # Route Handlers (BFF do n8n)
│   │       ├── chat/route.ts     # proxy do webhooka czatu n8n
│   │       └── rezerwacja/route.ts
│   ├── components/
│   │   ├── ui/                   # shadcn/ui (generowane)
│   │   ├── sections/             # Hero, Services, Pricing, CTA, Footer
│   │   └── chat/                 # widget czatu (jeśli własny)
│   ├── lib/
│   │   ├── n8n.ts                # klient/fetch do webhooków n8n
│   │   ├── env.ts                # walidacja zmiennych środowiskowych (zod)
│   │   └── validation/           # schematy zod (formularze, payloady)
│   ├── content/                  # treść MD/MDX, dane usług (jeśli statyczne)
│   └── types/                    # współdzielone typy TS
└── tests/
```

### Konwencje kodu
- **Server Components domyślnie.** `"use client"` tylko gdy potrzebny stan/interaktywność (czat, formularze).
- **Sekrety i wywołania n8n NIGDY z klienta.** Webhook URL i klucze żyją w Route Handlerach (`src/app/api/...`), nie w komponentach klienckich.
- **Integracja z n8n → wyłącznie przez `src/lib/n8n.ts`** (jedno miejsce: URL, timeouty, retry, mapowanie błędów).
- **Walidacja inputu zawsze przez `zod`** — po stronie serwera (Route Handler) niezależnie od walidacji w UI.
- **Treść marketingowa → `src/content/`** lub propsy sekcji, nie hardkodowana w wielu miejscach.
- **Naming:** komponenty `PascalCase`, pliki tras zgodnie z App Router (`page.tsx`, `route.ts`, `layout.tsx`), funkcje/zmienne `camelCase`, trasy URL `kebab-case` po polsku (`/uslugi`, `/kontakt`).
- **Stylowanie:** Tailwind utility-first; powtarzalne wzorce → komponent, nie kopiuj klas.
- **Dostępność:** semantyczny HTML, `alt`, focus states, kontrast — to bywa oceniane na demo.

### Wzorce integracji z n8n (kluczowe w tym projekcie)
- **Czat:** klient → `POST /api/chat` (Route Handler) → webhook n8n (Chat Trigger / Webhook node) → LLM → odpowiedź. Route Handler ukrywa URL i dodaje rate limit + walidację.
- **Rezerwacja / kontakt:** formularz → `POST /api/rezerwacja` → webhook n8n → akcje (mail, Google Calendar, Sheets, CRM).
- **Sesja czatu:** przekazuj `sessionId` (np. z `crypto.randomUUID()`, trzymany w stanie klienta) aby n8n utrzymał kontekst rozmowy.
- **Streaming (opcjonalnie):** jeśli n8n zwraca strumień, Route Handler może przekazać `ReadableStream`; w MVP wystarczy zwykłe `await`.
- **Błędy n8n:** Route Handler mapuje na czytelny komunikat dla użytkownika; nie wyciekaj treści błędu webhooka do UI.

### Decyzje architektoniczne
Zapisuj w `docs/DECISIONS/NNNN-tytul.md` (format ADR). Jeśli podejmujesz nieoczywisty wybór (np. własny widget vs `@n8n/chat`, streaming vs nie) — zapytaj usera, czy zapisać ADR.

---

## 5. Data Model / Kontrakty danych (high-level)

> W tych projektach zwykle **nie ma własnej bazy danych**. „Model danych" to kontrakty
> payloadów między Next.js a n8n. Szczegóły w `docs/DATA_MODEL.md`. Tu tylko mapa.

Najważniejsze kontrakty:
- **ChatRequest / ChatResponse** — co wysyłamy do `/api/chat` i co dostajemy z n8n.
- **RezerwacjaRequest** — pola formularza rezerwacji walidowane przez zod.
- **Usługa (Service)** — kształt danych usługi prezentowanej na stronie (jeśli statyczne).

Niezmienniki:
- Każde żądanie do n8n waliduje payload po stronie serwera zanim wyśle dalej.
- `sessionId` jest stały w obrębie jednej rozmowy czatu.

---

## 6. How to Run / Develop

### Pierwsze uruchomienie
```bash
cp .env.example .env.local      # uzupełnij N8N_WEBHOOK_URL itd.
npm install                     # lub pnpm install
npm run dev                     # http://localhost:3000
```

### Codzienne komendy
```bash
npm run dev          # serwer deweloperski (Turbopack)
npm run build        # produkcyjny build (sprawdza też typy/ESLint)
npm run start        # uruchomienie buildu lokalnie
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit  (jeśli zdefiniowany)
npm run test         # Vitest (jeśli stosujemy)
```

### Deploy na Vercel
- Połącz repo z Vercel — każdy push na branch = **preview deploy**, merge do `main` = **production**.
- Zmienne środowiskowe ustaw w Vercel (Settings → Environment Variables), osobno dla Preview i Production.
- `N8N_WEBHOOK_URL` i sekrety — **bez** prefiksu `NEXT_PUBLIC_`, żeby nie trafiły do bundla klienta.

### Konwencja: jak Claude Code uruchamia rzeczy
- Uruchamiaj lokalnie przez `npm run ...` (host), nie ma Dockera w tym stacku.
- Przed dużą zmianą sprawdź, czy `npm run build` i lint przechodzą.
- Po zmianie zależności w UI sprawdź, czy build na Vercel by przeszedł (typy + ESLint blokują deploy).
- Nie commituj `.env.local`, `.next/`, `node_modules/`.

---

## 7. Working Agreement z Claude Code

> Te zasady są ważniejsze niż domyślne nawyki agenta.

1. **Plan first, code second.** Przy nowym ticket/feature najpierw krótki plan (5–10 punktów). Czekaj na akceptację.
2. **Małe kroki.** Jeden commit = jedna logiczna zmiana. Nie scalaj refaktoru z feature'em.
3. **Server-first.** Domyślnie Server Components; `"use client"` tylko gdy konieczne. Nie zamieniaj całych stron w komponenty klienckie.
4. **Sekrety nigdy w kliencie.** Wywołania n8n i klucze wyłącznie w Route Handlerach / kodzie serwerowym.
5. **Nie wprowadzaj nowych zależności** bez zgody. Jeśli widzisz potrzebę — zaproponuj i czekaj.
6. **Nie zmieniaj stacku.** Brak innego frameworka, brak własnej bazy/ORM/auth bez akceptacji (to mają robić n8n/zewnętrzne usługi).
7. **Jeśli coś jest niejasne — zapytaj.** Lepsze 3 pytania niż 3 błędne pliki.
8. **Bezpieczeństwo:** walidacja inputu (zod) po stronie serwera, rate limiting na `/api/*`, nie ufaj danym z klienta, `dangerouslySetInnerHTML` tylko po sanitizacji.
9. **Performance defaults:** obrazy przez `next/image`, statyczny render gdzie się da, minimalny JS na kliencie, lazy-load widgetu czatu.
10. **Po skończonej pracy** zaktualizuj `CHANGELOG.md` i odpowiedni dokument w `docs/` jeśli zmieniło się zachowanie.

## 8. Definition of Done (per ticket)

- [ ] Kod robi to, co opisuje ticket
- [ ] `npm run build` przechodzi (typy + ESLint zielone)
- [ ] `npm run lint` bez błędów
- [ ] Testy zielone (jeśli dotyczy)
- [ ] Strona działa na preview deploy Vercel
- [ ] Brak `console.log` zostawionych „na produkcji", brak zakomentowanego kodu
- [ ] Sekrety nie trafiły do bundla klienta (sprawdź brak `NEXT_PUBLIC_` przy wrażliwych)
- [ ] Responsywność (mobile/desktop) i podstawowa dostępność sprawdzone

---

## 9. Glosariusz domenowy

> Słowa, które w tym projekcie mają konkretne znaczenie. Używaj ich konsekwentnie w kodzie i UI.

- **Workflow (n8n)** — automatyzacja w n8n wyzwalana webhookiem (czat, rezerwacja).
- **Webhook node** — wejście n8n, do którego strzela nasz Route Handler.
- **Sesja czatu** — ciąg wiadomości powiązanych jednym `sessionId`.
- **<Termin domenowy klienta>** — ...

---

## 10. Linki i materiały

- PRD: `docs/PRD.md`
- Architektura: `docs/ARCHITECTURE.md`
- Kontrakty danych: `docs/DATA_MODEL.md`
- Decyzje (ADR): `docs/DECISIONS/`
- Workflow n8n: <link do instancji / eksport JSON>
- Figma / mockupy: <link>
- Brand / kolory klienta: <link>
