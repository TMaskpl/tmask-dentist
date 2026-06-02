# Ticket / Feature Brief

> Wklej ten szablon do Claude Code gdy zlecasz nowy feature.

## Tytuł
<krótko>

## Cel biznesowy
<Po co? Jaką wartość daje użytkownikowi / klientowi na demo?>

## User story
As a <rola>, I want <coś>, so that <wartość>.

## Acceptance criteria
- [ ] Given ..., when ..., then ...
- [ ] Given ..., when ..., then ...
- [ ] Given błędne dane formularza, when submit, then UI pokazuje błędy walidacji bez utraty wpisanych wartości.

## Zakres techniczny
- **Trasy / strony dotknięte:** src/app/<...>
- **Nowe/zmienione komponenty:** sections/<...>, ui/<...>, chat/<...>
- **Server czy Client Component:** (domyślnie Server; `"use client"` tylko gdy interakcja)
- **Route Handlers / API:** /api/<...> — czy dotyka n8n?
- **Integracja n8n:** który webhook? zmiana kontraktu payloadu? (zaktualizuj DATA_MODEL.md)
- **Walidacja (zod):** jakie schematy?
- **Treść/Content:** src/content/<...> nowe dane?
- **Zmienne środowiskowe:** nowe env? (dopisz do .env.example i Vercel)

## Out of scope
- ...

## Definition of Done
Patrz `CLAUDE.md` sekcja 8.

## Notatki / pytania do wyjaśnienia
- ...
