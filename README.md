# Angielski od zera

Aplikacja do nauki angielskiego dla osoby zaczynającej od zera (poziom A0), prowadząca do A2/B1. Interfejs po polsku, duży tekst, zapis wymowy po polsku przy każdym słówku, jedna lekcja dziennie. Bez gier i rankingów.

Działa w przeglądarce, na telefonie można ją dodać do ekranu głównego (PWA). Postępy zapisują się na urządzeniu (localStorage), osobno dla każdego profilu.

## Struktura

- `data/path.js` ścieżka: 19 jednostek, każda ma słówka, notatkę gramatyczną, zdania, dialog i czytankę
- `data/vocab*.js` słówka, format linii: `angielski~formy|polski|Zdanie z [słowem].|tłumaczenie|wymowa po polsku`
- `data/sentences.js` zdania do tłumaczenia, `data/dialogs.js` dialogi (rola użytkownika: `You`)
- `data/grammar.js` notatki z quizami, `data/readings.js` czytanki i ciekawostki, `data/sounds.js` wymowa
- `data/practice.js` rozmówki, czasowniki nieregularne; `data/slang.js` zwroty i przysłowia
- `js/core.js` silnik (powtórki SM-2, mowa, porównywanie odpowiedzi), `js/app.js` ekrany

W kodzie pole `en` to angielskie słowo, `pl` polskie, `pron` wymowa.

## Test

`python3 tests/smoke.py` (Playwright) przechodzi po wszystkich ekranach i szuka błędów.

## Publikacja

GitHub: Settings, Pages, Deploy from a branch, `main` / `(root)`.
Przy zmianie plików podbij `V` w `sw.js`.

## Ograniczenia

Treść nie była sprawdzana przez native speakera, wymowa po polsku jest przybliżona. Postępy nie synchronizują się między urządzeniami (jest zapis i wczytanie kopii w Ustawieniach).
