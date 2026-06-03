# DentAria — Historia Projektu: Od Zera do Gotowej Strony

> Kompletny zapis budowania strony kliniki dentystycznej z chatbotem AI i systemem rezerwacji, krok po kroku.

---

## 1. Punkt Startowy — Cel i Założenia

Projekt `tmask-dentist` (DentAria) powstał jako **demo strony dla kliniki dentystycznej** z dwoma kluczowymi funkcjami AI:

- **Chatbot** — asystent odpowiadający na pytania pacjentów w czasie rzeczywistym
- **Formularz rezerwacji** — zapis wizyt z weryfikacją dostępności terminu

Cel był konkretny: stworzyć profesjonalną, nowoczesną stronę, która realnie działa — nie tylko wygląda dobrze, ale komunikuje się z backendem n8n i przechowuje dane.

### Infrastruktura wyjściowa

Przed projektem działało już środowisko:
- Serwer domowy Proxmox z kontenerem Docker
- n8n (self-hosted) pod domeną `dev-ai.tmask.pl`
- Dostęp do modeli AI przez OpenRouter (bezpłatny model nvidia/nemotron)
- Konto Vercel (hosting Next.js)

---

## 2. Faza 1 — Fundament Frontendu

### Co zostało zbudowane

Pierwsza faza to stworzenie pełnego frontendu strony od zera w **Next.js 15 + TypeScript + Tailwind 4**.

**Strony:**
- `/` — strona główna z sekcjami: Hero, Stats, ServicesPreview, Trust, Story, Values, Team, FAQ, CtaBanner
- `/uslugi` — pełna lista usług ze szczegółami
- `/o-nas` — o klinice, zespół, wartości
- `/rezerwacje` — strona z formularzem rezerwacji

**Stack techniczny wybrany w tej fazie:**

| Technologia | Powód wyboru |
|------------|-------------|
| Next.js 15 App Router | SSG dla SEO + Server Components + standaryzacja |
| TypeScript strict | Bezpieczeństwo typów, lepsza refaktoryzacja |
| Tailwind CSS 4 | Szybkie stylowanie, tokeny designu w `@theme` |
| shadcn/ui | Gotowe, dostępne komponenty (Button, Input, Select…) |
| react-hook-form + Zod | Walidacja formularzy — schemat po stronie klienta i serwera |
| lucide-react | Ikony SVG — spójna biblioteka |

### Design System — Playful Yellow

Przyjęto **żółty motyw** (playful, ciepły, przyjazny) zamiast klasycznego klinicznego błękitu:

```
Kolor główny:    #FFC83D (sunny / żółty)
Tło:             krem/biały
Czcionki:        Fredoka (display/nagłówki) + Nunito (body)
Promień:         rounded-3xl (miękkie, przyjazne kształty)
```

Decyzja o tym designie: kolor żółty kojarzy się z optymizmem i słońcem — pacjent przed wizytą dentystyczną potrzebuje spokoju, nie sterylnej bieli.

### Treść — plik CSV jako źródło usług

Zamiast hardkodowania usług w kodzie, stworzono plik `uslugi.csv` jako **single source of truth**. Zawiera kolumny: `nazwa, grupa, opis, popularnosc, cena, czas`.

Plik jest załadowany zarówno do aplikacji (`src/content/uslugi.ts`) jak i do **n8n Data Tables** (tabela `uslugi`), dzięki czemu chatbot AI ma dostęp do aktualnego cennika.

**Ukrycie cen:** zdecydowano o usunięciu widocznych cen ze strony frontendowej (pozostają tylko w n8n dla AI). Powód: elastyczność wyceny indywidualnej + uniknięcie "sticker shock" przed wizytą.

---

## 3. Faza 2 — Chat AI z n8n

### Architektura chatu

```
ChatWidget (React)
  → POST /api/chat (Next.js Route Handler)
    → n8n Webhook /webhook/dentaria-chat
      → AI Agent (OpenRouter / nvidia/nemotron)
        → Odpowiedź → ChatWidget
```

### Workflow n8n — DentAria Chat (Secured)

Workflow z węzłami:

1. **Webhook** — odbiera POST z `{ message, sessionId }`
2. **IF Token** — sprawdza nagłówek `X-Webhook-Token` (bezpieczeństwo)
3. **IF Token OK** — jeśli zły token → 401 Unauthorized
4. **AI Agent** — model OpenRouter z system promptem o klinice DentAria
5. **Memory Buffer** — pamięć konwersacji per `sessionId`
6. **Respond to Webhook** — zwraca `{ reply, sessionId }`

### Bezpieczeństwo

Token weryfikowany w n8n — aplikacja Next.js wysyła go **wyłącznie po stronie serwera** (env var `N8N_WEBHOOK_TOKEN`). Przeglądarka nigdy nie widzi tokenu.

### Walidacja po stronie serwera

```typescript
// sessionId musi być UUID v4 — ochrona przed injection
sessionId: z.string().uuid()
message: z.string().min(1).max(2000)
```

### ChatWidget — UX

- Pływający przycisk w prawym dolnym rogu
- Okienko chatu z historią wiadomości
- Animacja ładowania (trzy kropki)
- Sesja zachowana w stanie React (bez localStorage)

---

## 4. Faza 3 — Formularz Rezerwacji z Weryfikacją Terminu

To najtrudniejsza technicznie faza. Wymagała:
1. Rozbudowy formularza o pole **Godzina**
2. Stworzenia Data Table `rezerwacje` w n8n
3. Logiki weryfikacji kolizji terminów
4. Obsługi odpowiedzi biznesowych (wolny/zajęty) w UI

### Data Table `rezerwacje` (n8n)

| Kolumna | Typ | Opis |
|---------|-----|------|
| imie | string | Imię i nazwisko pacjenta |
| email | string | Adres email |
| telefon | string | Numer telefonu (wymagany) |
| usluga | string | Wybrana usługa |
| termin | string | Data w formacie YYYY-MM-DD |
| godzina | string | Godzina w formacie HH:MM |
| wiadomosc | string | Dodatkowe informacje |
| status | string | Status rezerwacji |

### Workflow n8n — DentAria Rezerwacje

```
Webhook → IF Token → Pobierz Rezerwacje (GET /api/v1/data-tables/rows)
                       → Code Node (filtruj kolizje w JS)
                         → IF "Termin Zajęty"
                           ├─ TAK → { ok: false, message: "Niestety..." }
                           └─ NIE → Zapisz Rezerwację (POST)
                                      → { ok: true, message: "Dziękujemy..." }
```

### Problem z n8n REST API — i rozwiązanie

**Problem:** n8n Data Tables API oferuje filtrowanie przez `?filter={"termin":{"eq":"..."}}`, ale w praktyce zwraca **wszystkie wiersze** bez względu na filtr.

**Rozwiązanie:** Pobierz wszystkie wiersze, filtruj w JavaScript Code Node:

```javascript
const rows = $input.all()[0].json.data || [];
const body = $("Webhook").item.json.body;
const today = new Date().toISOString().split("T")[0];
const conflict = rows.filter(r =>
  r.termin === body.termin &&
  r.godzina === body.godzina &&
  r.termin >= today  // tylko przyszłe terminy
);
return [{ json: { taken: conflict.length > 0 } }];
```

### UI — Obsługa stanów formularza

```
Status formularza:
  "idle"     → zwykły formularz
  "success"  → zielony ekran "Dziękujemy!" + przycisk "Nowa rezerwacja"
  "fallback" → żółty banner + kontakt email/telefon (gdy n8n niedostępne)
  "taken"    → czerwony banner z komunikatem od n8n ("termin zajęty")
```

Formularz przy `"taken"` **pozostaje widoczny** — użytkownik może zmienić datę/godzinę i wysłać ponownie bez przeładowania strony.

---

## 5. Faza 4 — Bezpieczeństwo i Rate Limiting

### Honeypot

Ukryte pole `_hp` w formularzu — boty je wypełniają, ludzie nie. Jeśli wypełnione → serwer zwraca `{ ok: true }` bez faktycznego zapisu.

### Rate Limiting

In-memory rate limiter (bez Redis, dla demo):

| Endpoint | Limit | Okno |
|----------|-------|------|
| `/api/chat` | 20 req | 60 sekund |
| `/api/rezerwacja` | 5 req | 60 sekund |

### Walidacja po stronie serwera

Każde żądanie przechodzi przez `safeParse()` Zod **po stronie serwera** (Route Handler), niezależnie od walidacji frontendowej.

---

## 6. Faza 5 — Infrastruktura i Deployment

### Docker — Lokalne Środowisko

Multi-stage Dockerfile z `output: "standalone"` w Next.js:

```
Stage 1: deps     → npm ci --omit=dev
Stage 2: builder  → npm run build
Stage 3: runner   → standalone + static
```

### Vercel — Produkcja

Auto-deploy z gałęzi `main` na GitHub. Zmienne środowiskowe ustawiane w Vercel Dashboard (nigdy w repozytorium).

---

## 7. Faza 6 — Testy i Dokumentacja

### Testy Funkcjonalne (28/28 PASS)

| Moduł | Liczba testów | Wynik |
|-------|--------------|-------|
| Strony HTTP | 9 | ✅ PASS |
| `/api/chat` | 6 | ✅ PASS |
| `/api/rezerwacja` | 8 | ✅ PASS |
| Bezpieczeństwo webhooków n8n | 5 | ✅ PASS |

---

## 8. Osiągnięcia — Co Udało Się Zbudować

| Cel | Status |
|-----|--------|
| Profesjonalna strona kliniki (4 podstrony) | ✅ |
| Design system (żółty motyw, playful) | ✅ |
| Chatbot AI z pamięcią sesji | ✅ |
| Formularz rezerwacji z walidacją | ✅ |
| Weryfikacja zajętości terminu w czasie rzeczywistym | ✅ |
| Zabezpieczenia (token, rate limit, honeypot, Zod) | ✅ |
| Deployment na Vercel | ✅ |
| Lokalny Docker | ✅ |
| Baza danych rezerwacji (n8n Data Tables) | ✅ |
| Testy funkcjonalne | ✅ |
| Dokumentacja | ✅ |

---

## 9. Plusy, Zalety i Możliwości

### Zalety Architektury

**n8n jako backend bez pisania kodu:**
Cała logika biznesowa (AI, rezerwacje, baza danych) żyje w n8n. Zmiana systemu promptu AI, dodanie nowej usługi, zmiana warunków rezerwacji — wszystko bez redeploy frontendu.

**Next.js jako "proxy bezpieczeństwa":**
Frontend nigdy nie rozmawia bezpośrednio z n8n. Route Handlery (`/api/*`) ukrywają URL webhooków i token autoryzacyjny przed przeglądarką.

**Zod po obu stronach:**
Ten sam schemat waliduje formularz w przeglądarce i payload po stronie serwera — brak duplikacji logiki.

**Tailwind 4 + Design Tokens:**
Kolory, fonty i spacing jako tokeny w `@theme` — zmiana całego motywu = edycja kilku linii CSS.

**Zero kosztów operacyjnych (demo):**
Model nvidia/nemotron-3-nano przez OpenRouter w bezpłatnym tierze. n8n self-hosted na własnym Proxmox.

### Możliwości Rozbudowy

| Funkcja | Jak dodać |
|---------|-----------|
| Powiadomienia email po rezerwacji | Gmail node w workflow n8n |
| Synchronizacja z Google Calendar | Google Calendar node w n8n |
| Panel admina | Endpoint n8n + Next.js admin route |
| SMS potwierdzenie | Twilio node w n8n |
| System płatności | Stripe + webhook → n8n |
| Wielojęzyczność | next-intl + tłumaczenia content/ |
| Blog/artykuły | Next.js MDX + `/blog` route |
| Logowanie pacjentów | NextAuth + baza danych |
| Mapa dojazdu | Google Maps API embed |
| Oceny i opinie | Dodatkowa sekcja + Data Table |
| Powiadomienia push | Web Push API |

---

## 10. Stack Końcowy — Podsumowanie

```
FRONTEND
├── Next.js 15 (App Router, SSG + SSR)
├── React 19 / TypeScript strict
├── Tailwind CSS 4 (custom tokens)
├── shadcn/ui + lucide-react
└── react-hook-form + Zod

BACKEND (serverless)
├── Next.js Route Handlers (/api/chat, /api/rezerwacja)
├── In-memory rate limiter
└── Zod validation

AUTOMATION / AI
├── n8n (self-hosted)
├── AI Agent (OpenRouter → nvidia/nemotron-3-nano-30b-a3b:free)
├── n8n Data Tables (uslugi, rezerwacje)
└── n8n Webhooks (secured tokenem)

INFRASTRUKTURA
├── Vercel (produkcja, auto-deploy z GitHub main)
├── Docker (lokalne środowisko, standalone build)
├── Proxmox (serwer domowy — n8n + Docker)
└── GitHub (repo: TMaskpl/tmask-dentist)
```

---

*Data: 2026-06-03 | Projekt: tmask-dentist | Status: Aktywny*
