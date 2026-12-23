# Angielski od zera

Aplikacja do nauki angielskiego dla osoby zaczynającej od zera (poziom A0), prowadząca do A2/B1. Interfejs po polsku, duży tekst, zapis wymowy po polsku przy każdym słówku, jedna lekcja dziennie. Bez gier i rankingów.

Działa w przeglądarce, na telefonie można ją dodać do ekranu głównego (PWA). Postępy zapisują się na urządzeniu (localStorage), a w Ustawieniach można zapisać i wczytać ich kopię.

## Struktura

- `index.html` strona, `css/style.css` wygląd, `manifest.webmanifest` i `icons/` instalacja na ekranie głównym
- `sw.js` praca bez internetu; `V` to numer wersji, `FILES` to lista plików do zapisania
- `js/core.js` silnik (dane, zapis postępów, powtórki, mowa, porównywanie odpowiedzi), `js/app.js` ekrany, `js/profile.js` klucz zapisu (jedna osoba, bez logowania)
- `data/path.js` ścieżka: 19 jednostek, każda ma słówka, notatkę gramatyczną, zdania i zwykle dialog lub czytankę
- `data/vocab*.js` słówka, format linii: `angielski~formy|polski|Zdanie z [słowem].|tłumaczenie|wymowa po polsku`
- `data/obrazki.js` rysunki SVG na fiszkach (znacznik `@@OBRAZKI`), `js/ikony.js` ikony list
- `data/sentences.js` zdania do tłumaczenia, `data/dialogs.js` dialogi (rola użytkownika: `You`)
- `data/grammar.js` notatki z quizami, `data/readings.js` czytanki, `data/sounds.js` wymowa
- `data/practice.js` czasowniki nieregularne (oraz rozmówki i tematy, których apka na razie nie pokazuje), `data/slang.js` zwroty i przysłowia
- `tests/smoke.py` test, `ROADMAP.md` zadania, `CLAUDE.md` instrukcje dla Claude

W kodzie pole `en` to angielskie słowo, `pl` polskie, `pron` wymowa.

## Test

`python3 tests/smoke.py` (Playwright) przechodzi po wszystkich ekranach i szuka błędów.

## Publikacja

GitHub: Settings, Pages, Deploy from a branch, `main` / `(root)`.
Przy zmianie plików podbij `V` w `sw.js`. Gdy zmieniasz angielskie hasło słówka, dopisz stare i nowe id do `RENAMED` w `js/core.js`, żeby nie zginęły postępy.

## Ograniczenia

Treść nie była sprawdzana przez native speakera, wymowa po polsku jest przybliżona. Postępy nie synchronizują się między urządzeniami (jest zapis i wczytanie kopii w Ustawieniach).
