# DentAria — Strona kliniki dentystycznej z AI

Demo strony dla kliniki dentystycznej zbudowane w **Next.js 15** z chatbotem AI i formularzem rezerwacji podpiętym do **n8n**.

🌐 **Produkcja:** [dentaria.vercel.app](https://dentaria.vercel.app)

---

## Co robi ta aplikacja !

- **Strona prezentacyjna** — 4 podstrony: główna, usługi, o nas, rezerwacje
- **Chatbot AI** — asystent odpowiadający na pytania pacjentów (OpenRouter / nvidia/nemotron)
- **Formularz rezerwacji** — zapis wizyt z weryfikacją zajętości terminu w czasie rzeczywistym
- **Bezpieczeństwo** — token autoryzacyjny, rate limiting, honeypot, walidacja Zod po obu stronach

## Stack

| Warstwa | Technologia |
|---------|------------|
| Frontend | Next.js 15 (App Router), React 19, TypeScript strict |
| Style | Tailwind CSS 4, shadcn/ui, lucide-react |
| Formularze | react-hook-form + Zod |
| Hosting | Vercel (auto-deploy z `main`) |
| Automatyzacja | n8n (self-hosted) |
| AI | OpenRouter → nvidia/nemotron-3-nano-30b-a3b:free |

## Architektura

```
Przeglądarka
  ├─ GET /              → Next.js SSG (statyczny)
  ├─ POST /api/chat     → n8n Webhook → AI Agent → odpowiedź
  └─ POST /api/rezerwacja → n8n Webhook → sprawdź termin → zapisz/odrzuć
```

Webhooki n8n są wywoływane **wyłącznie po stronie serwera** — przeglądarka nigdy nie widzi URL ani tokenu.

## Uruchomienie lokalne

### Wymagania
- Node.js 20+
- Działająca instancja n8n (opcjonalna — bez niej działa fallback)

### Instalacja

```bash
git clone https://github.com/TMaskpl/tmask-dentist
cd tmask-dentist
npm install
cp .env.example .env.local   # uzupełnij wartości
npm run dev
```

### Zmienne środowiskowe

```env
N8N_WEBHOOK_URL_CHAT=https://twoje-n8n.pl/webhook/dentaria-chat
N8N_WEBHOOK_URL_REZERWACJA=https://twoje-n8n.pl/webhook/dentaria-rezerwacja
N8N_WEBHOOK_TOKEN=twoj-sekretny-token
NEXT_PUBLIC_SITE_URL=https://dentaria.vercel.app
```

> Bez zmiennych n8n aplikacja działa poprawnie — chatbot i formularz pokazują przyjazny komunikat fallback z danymi kontaktowymi.

### Docker

```bash
docker build -t tmask-dentist .
docker run -p 3000:3000 --env-file .env.local tmask-dentist
```

## Struktura projektu

```
src/
├── app/
│   ├── (marketing)/         # podstrony: /uslugi, /o-nas, /rezerwacje
│   ├── api/
│   │   ├── chat/route.ts    # POST → n8n chat webhook
│   │   └── rezerwacja/route.ts  # POST → n8n rezerwacja webhook
│   ├── globals.css          # Tailwind 4 + tokeny designu
│   └── layout.tsx
├── components/
│   ├── chat/                # ChatWidget (pływający chatbot)
│   ├── sections/            # Hero, Stats, ReservationForm...
│   └── ui/                  # shadcn/ui komponenty
├── content/                 # treść strony (usługi, FAQ, zespół...)
├── lib/
│   ├── env.ts               # walidacja zmiennych środowiskowych
│   ├── n8n.ts               # klient webhooków n8n
│   ├── rate-limit.ts        # in-memory rate limiter
│   └── validation/          # schematy Zod
└── types/index.ts
```

## Funkcje bezpieczeństwa

| Mechanizm | Gdzie | Co chroni |
|-----------|-------|-----------|
| Token nagłówka `X-Webhook-Token` | `lib/n8n.ts` + n8n IF node | Webhooki n8n przed nieautoryzowanym dostępem |
| Rate limiting | `lib/rate-limit.ts` | 5 req/min dla rezerwacji, 20/min dla chatu |
| Honeypot `_hp` | `ReservationForm.tsx` + `route.ts` | Automatyczne boty wypełniające formularze |
| Zod safeParse | Każdy Route Handler | Walidacja payloadu po stronie serwera |
| `NEXT_PUBLIC_` nigdy dla sekretów | `lib/env.ts` | Sekrety nie trafiają do bundla klienta |

## Dokumentacja

Szczegółowa dokumentacja w folderze [`docs/docs/`](docs/docs/):

- [Historia projektu](docs/docs/Historia-Projektu.md) — jak powstawał krok po kroku
- [Architektura](docs/docs/ARCHITECTURE.md) — szczegóły techniczne
- [Data Model](docs/docs/DATA_MODEL.md) — kontrakty payloadów
- [Design System](docs/docs/DESIGN_SYSTEM.md) — kolory, typografia, tokeny
- [Frontend Guide](docs/docs/FRONTEND_GUIDE.md) — wytyczne dla frontendu
- [ADR — własny widget czatu](docs/docs/DECISIONS/0001-wlasny-widget-czatu.md)

## n8n Workflow

| Workflow | Ścieżka | Funkcja |
|----------|---------|---------|
| DentAria — Chat (Secured) | `/webhook/dentaria-chat` | AI Agent z pamięcią sesji |
| DentAria — Rezerwacje | `/webhook/dentaria-rezerwacja` | Zapis + weryfikacja terminu |

## Testy

Przeprowadzono 28 ręcznych testów funkcjonalnych (28/28 PASS):
- Strony HTTP (statusy, nagłówki)
- `/api/chat` — walidacja, rate limit, UUID sessionId
- `/api/rezerwacja` — wolny/zajęty termin, honeypot, rate limit
- Bezpieczeństwo webhooków n8n (token, brak tokenu → 401)

---

*Zbudowane z Claude Code + n8n*
