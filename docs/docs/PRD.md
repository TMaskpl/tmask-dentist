# PRD — <Nazwa projektu>

## 1. Problem
<Jaki problem klienta rozwiązujemy? Zwykle: klient nie ma obecności online / chce
pokazać ofertę i umożliwić szybki kontakt/rezerwację, a obsługa pytań pochłania czas.
Demo ma pokazać, że strona + chatbot AI załatwiają to automatycznie.>

## 2. Cel produktu (north star)
<Jedno zdanie. Np. „Gość strony w mniej niż minutę dowiaduje się o usłudze i rezerwuje
termin rozmawiając z chatbotem.">

## 3. Persony
### Persona A — Gość strony (potencjalny klient biznesu)
- Codzienność: szuka usługi, porównuje, chce szybkiej odpowiedzi.
- Cele: znaleźć info o usłudze/cenie, zarezerwować lub zostawić kontakt.
- Frustracje: brak odpowiedzi po godzinach, formularze bez reakcji, niejasna oferta.
- Czego potrzebuje: jasna oferta + chatbot, który od razu odpowiada i pomaga zarezerwować.

### Persona B — Zleceniodawca (właściciel biznesu, ocenia demo)
- Cele: zobaczyć efekt „wow", prostotę, że to realnie działa na Vercel.
- Frustracje: drogie, długie wdrożenia; rzeczy, które „działają tylko lokalnie".
- Czego potrzebuje: publiczny link, działający chatbot, zgłoszenia trafiające na maila/kalendarz.

## 4. User stories (priorytetyzowane)

> Format: As a <rola>, I want <coś>, so that <wartość>. Priorytet: P0/P1/P2.

### MVP (P0)
- US-01 — As a gość, I want zobaczyć ofertę usług na stronie, so that wiem co firma oferuje.
- US-02 — As a gość, I want porozmawiać z chatbotem o usługach/cenach, so that dostaję odpowiedź natychmiast.
- US-03 — As a gość, I want zarezerwować termin / zostawić kontakt, so that firma się ze mną skontaktuje.
- US-04 — As a właściciel, I want zgłoszenia trafiały na mail/kalendarz (przez n8n), so that nic nie ginie.

### Po MVP (P1)
- US-10 — As a gość, I want widget czatu po polsku i angielsku, so that ...
- US-11 — As a właściciel, I want podpiąć własną domenę, so that ...

### Backlog / nice-to-have (P2)
- US-50 — streaming odpowiedzi czatu, animacje, panel statystyk rozmów.

## 5. Wymagania funkcjonalne (per moduł)

### Moduł: Strona prezentacyjna
- FR-01: Sekcje Hero, Usługi, (Cennik), O nas, FAQ, Kontakt.
- FR-02: Responsywność mobile/desktop, podstawowe SEO (metadata, og-image).
- FR-03: CTA „Zarezerwuj" / „Napisz do nas" widoczne above the fold.

### Moduł: Chatbot (n8n)
- FR-10: Widget czatu dostępny na każdej podstronie.
- FR-11: Chatbot odpowiada na pytania o usługi, ceny, dostępność (wiedza w workflow n8n).
- FR-12: Chatbot potrafi poprowadzić do rezerwacji (zebrać dane / wskazać formularz).
- FR-13: Kontekst rozmowy utrzymany przez `sessionId`.

### Moduł: Rezerwacja / kontakt
- FR-20: Formularz z walidacją (zod), honeypot anty-spam.
- FR-21: Zgłoszenie idzie do n8n → mail/kalendarz/CRM.
- FR-22: Po wysłaniu użytkownik widzi potwierdzenie; przy błędzie czytelny komunikat.

## 6. Wymagania niefunkcjonalne
- **Performance:** Lighthouse ≥ 90 na mobile dla strony głównej; szybki TTFB (statyczny render).
- **Skala:** demo — kilkadziesiąt równoczesnych gości; n8n/LLM mają własne limity.
- **Bezpieczeństwo:** sekrety w Vercel Env, walidacja inputu, rate limit na /api, brak wycieku webhook URL.
- **Dostępność:** semantyczny HTML, kontrast, focus states (oceniane na demo).
- **Język:** polski (opcjonalnie + angielski).

## 7. Constraints (ograniczenia)
- Budżet/czas: demo ma powstać szybko i tanio.
- Hosting: Vercel (free/hobby lub plan klienta).
- Stack zafiksowany (patrz CLAUDE.md) — Next.js + n8n, bez własnego backendu/bazy w MVP.
- n8n: instancja <n8n.cloud / self-hosted> już istnieje / do postawienia.

## 8. Założenia i ryzyka
- **Założenie:** workflow n8n będzie gotowy/utrzymywany → **ryzyko:** webhook niedostępny → **mitygacja:** graceful fallback w UI („napisz do nas mailem").
- **Założenie:** treść/oferta od klienta → **ryzyko:** brak treści blokuje demo → **mitygacja:** placeholdery/lorem do czasu dostarczenia.
- **Ryzyko:** koszty/limity LLM przy publicznym czacie → **mitygacja:** rate limit + limit długości wiadomości.

## 9. Metryki sukcesu
- Demo opublikowane na Vercel pod działającym URL-em.
- Chatbot poprawnie obsługuje ustalony zestaw pytań testowych.
- Zgłoszenia z formularza/rezerwacji docierają do n8n i wyzwalają akcję.
- Klient akceptuje demo / przechodzi do kolejnego etapu.

## 10. Out of scope (jawnie wyłączone)
- Własny system logowania użytkowników i baza danych.
- Płatności online (chyba że dopisane).
- Pełny CMS / panel administracyjny (treść w repo lub po stronie klienta/n8n).
- Aplikacja mobilna.
