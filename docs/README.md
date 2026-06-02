# Project Bootstrap Template (Next.js + Vercel + n8n)

Szablon plików kontekstowych dla prostego projektu demo (strona prezentacyjna dla klienta)
uruchamianego z Claude Code + Superpowers. Stack: **Next.js (App Router) na Vercel + chatbot/automatyzacja w n8n**.

## Do czego ten szablon

Szybkie, ładne demo dla klienta na `*.vercel.app` z:
- stroną prezentacyjną (landing, usługi, kontakt),
- chatbotem AI podpiętym pod workflow w **n8n** (rezerwacje, FAQ, info o usługach),
- formularzem rezerwacji/kontaktu przekazywanym do n8n.

To **nie** jest szablon na duży system z własnym backendem i bazą — od tego masz szablon Django/HTMX.

## Co tu jest

```
.
├── CLAUDE.md                       ← główny brief dla agenta (czyta pierwszy)
├── .env.example                    ← szablon zmiennych środowiskowych (Vercel)
└── docs/
    ├── PRD.md                      ← wymagania produktowe
    ├── ARCHITECTURE.md             ← architektura techniczna (Next.js ↔ n8n)
    ├── DATA_MODEL.md               ← kontrakty danych / payloady n8n
    ├── TICKET_TEMPLATE.md          ← szablon ticketu/feature briefa
    └── DECISIONS/
        └── 0000-template.md        ← szablon ADR
```

## Jak używać

### 1. Kopiuj szablon do nowego repo
```bash
cp -r Szablon-Next.js/* nowy-projekt/
cp Szablon-Next.js/.env.example nowy-projekt/.env.example
cd nowy-projekt
git init
```

### 2. Wypełnij szablony **przed pierwszym promptem do Claude Code**
Kolejność:
1. `CLAUDE.md` — sekcje 1, 2, 3, 9 (snapshot, biznes, stack, glosariusz)
2. `docs/PRD.md` — problem, persony, sekcje strony, scenariusze czatu, out of scope
3. `docs/ARCHITECTURE.md` — domknij listę sekcji strony i integracji z n8n
4. `docs/DATA_MODEL.md` — kontrakty payloadów Next.js ↔ n8n

**Heurystyka:** jeśli nie potrafisz wypełnić sekcji, to znaczy że nie wiesz czego chcesz — dopytaj klienta/siebie najpierw.

### 3. Pierwszy prompt do Claude Code

```
Przeczytaj CLAUDE.md, docs/PRD.md, docs/ARCHITECTURE.md, docs/DATA_MODEL.md.
Zadaj mi wszystkie pytania, które masz po przeczytaniu, ZANIM zaczniesz pisać kod.
Następnie zaproponuj plan bootstrap'u projektu (create-next-app, struktura src/,
Route Handlery do n8n, sekcje landinga, widget czatu). Nie pisz kodu — czekam na akceptację planu.
```

### 4. Bootstrap projektu (typowe komendy)
```bash
npx create-next-app@latest . --ts --tailwind --app --src-dir --eslint
npx shadcn@latest init          # jeśli używamy shadcn/ui
# opcjonalnie widget czatu:
npm install @n8n/chat
```

### 5. Praca per feature
Dla każdego nowego ticketu kopiuj `docs/TICKET_TEMPLATE.md`, wypełnij, wklej do Claude Code.

### 6. Decyzje architektoniczne
Gdy podejmujesz nieoczywistą decyzję → nowy plik `docs/DECISIONS/NNNN-tytul.md` na bazie szablonu. Numeruj rosnąco.

## Dlaczego ten zestaw działa

- **CLAUDE.md** to pierwsza rzecz, którą Claude Code czyta — tu są **reguły gry** (server-first, sekrety tylko w Route Handlerach, czego unikamy). Bez tego agent improwizuje.
- **PRD oddziela „co" od „jak"** — gdy agent pyta „czy mam dodać sekcję X?", odpowiedź często jest już w PRD.
- **ARCHITECTURE** — pilnuje, że agent trzyma integracje z n8n w jednej warstwie (`lib/n8n.ts` + Route Handlers), zamiast strzelać do webhooków z komponentów klienckich.
- **DATA_MODEL** — jedno źródło prawdy o payloadach Next.js ↔ n8n. Bez tego agent wymyśla różne kształty requestów w różnych miejscach.
- **ADR-y** — historia decyzji („dlaczego własny widget zamiast `@n8n/chat`?").
- **TICKET_TEMPLATE** — wymusza zlecanie pracy w sposób jednoznaczny dla agenta.

## Wskazówki specyficzne dla tego setupu

### Next.js + Vercel
- Trzymaj `CLAUDE.md` w korzeniu repo — Claude Code automatycznie go znajdzie.
- Reguła „Server Components domyślnie, `use client` tylko gdy trzeba" w `CLAUDE.md` jest **kluczowa** — bez niej agent robi całe strony klienckie i zabija SEO/performance.
- Każdy PR dostaje preview URL na Vercel — używaj go do pokazywania postępów klientowi.
- Build na Vercel blokuje deploy przy błędach typów/ESLint — `npm run build` lokalnie zanim push.

### Integracja z n8n
- Reguła „wywołania n8n tylko przez Route Handler + `lib/n8n.ts`" ratuje przed wyciekiem webhook URL do przeglądarki.
- Ustal **kontrakt payloadu** w `docs/DATA_MODEL.md` i trzymaj go zgodnym z węzłem Webhook w n8n po obu stronach.
- Do szybkiego czatu rozważ gotowy widget `@n8n/chat`; gdy potrzebny pełny kontrol nad UI/brandingiem — własny komponent + `/api/chat`.
- Przekazuj `sessionId`, żeby n8n utrzymał kontekst rozmowy.

### Sekrety
- Sekrety (`N8N_WEBHOOK_URL`, klucze API) ustawiaj w **Vercel Environment Variables**, nie w repo.
- Prefiks `NEXT_PUBLIC_` = zmienna trafia do bundla klienta. Używaj go **tylko** dla rzeczy świadomie publicznych.
