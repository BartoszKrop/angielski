# Angielski od zera – plan rozwoju

Aplikacja dla jednej osoby: ok. 50 lat, Polka, zaczyna od zera, cel A2/B1. Ważne: porządek, spokój, duży tekst, bez gier, rankingów i logowania, bez ciekawostki na starcie. Amerykański angielski. To mniej pilny projekt niż Bergdeutsch.

Zapis wymowy (ustalony, nie zmieniać): prosty i logiczny do przeczytania po polsku. Końcowe -y jako „i” (hepi, fifti), „ou” jako „oł” (noł, slołli), „ex-” jako „eks-”, „a” zamiast szerokiego „e” (ask, klas, plan), ale „lengłydż”, „sori”, „tumoroł”.

## Polecenia z etykietą modelu

Użytkownik pisze np.:

> użyj roadmap.md i zrób wszystko co ma zrobić sonnet medium

Etykiety: `[sonnet medium]`, `[sonnet high]`, `[opus]`. Wykonawca:
1. Bierze wszystkie zadania `- [ ]` z podaną etykietą, po kolei z góry na dół. Innych etykiet i zadań bez etykiety nie rusza.
2. Nie pyta o zgodę i nie kończy po jednym zadaniu. Gdy czegoś nie da się zrobić, dopisuje przy zadaniu powód i idzie dalej.
3. Po każdym zadaniu: testy, zrzuty ekranu 390×844 (jasny i ciemny motyw, jeśli apka go ma) i obejrzenie ich, odhaczenie `[x]` z datą, osobny commit.
4. Na końcu podbija `V` w `sw.js`, publikuje na `main` sam i pisze krótko: co zrobione, co pominięte, co sprawdzić na telefonie.
5. Kolejność etykiet: medium, potem high, na końcu opus. Jeśli wcześniejsza etykieta ma niezrobione zadania, mówi o tym jednym zdaniem i robi to, o co poproszono.

Numery linii mogą się przesunąć, szukaj po nazwie funkcji lub znaczniku.

Test: `python3 tests/smoke.py`. Struktura plików: `README.md`.

## Zadania

### Sonnet medium

- [x] 2026-12-23 E1. `[sonnet medium]` Zadania tylko ze znanego materiału (`js/app.js`: `vCwicz` rodzaje `szyk` i `sluch`, `vTlumacz('mix')`, pomyłki w `luki`). Dziś początkująca osoba dostaje zdania z A2/B1, bo losują się ze wszystkich. Bierz zdania z zestawów jednostek do bieżącej włącznie (`nextUnit`), a błędne odpowiedzi w lukach z poznanych słówek (uzupełnij talią `a0`, gdy jest ich za mało). Gotowe, gdy: przy pustym postępie nie pojawia się nic spoza `z0`; dodaj test.
- [x] 2026-12-23 E2. `[sonnet medium]` Odstępy i przyciski: „Podpowiedź”, „Luki”, „Pary”, „Pisanie” zawijają się nierówno. Główny przycisk na całą szerokość, dodatkowe pod nim w równych kolumnach. Po sprawdzeniu ukryj „Sprawdź” i „Powiedz”.
- [x] 2026-12-23 E3. `[sonnet medium]` „← wróć” większe (min. 44 px wysokości) i na każdym ekranie poza dolnymi zakładkami, także w Tłumaczeniu zdań i w trakcie lekcji.
- [x] 2026-12-23 E4. `[sonnet medium]` Ochrona postępów: `navigator.storage.persist()` po starcie i łagodne przypomnienie o kopii raz na 2 tygodnie z jednym przyciskiem.
- [x] 2026-12-23 E5. `[sonnet medium]` Wyniki porównania zdań pokazują wszystko małymi literami („i like tea”). Zachowaj pisownię z wzorca i z odpowiedzi, porównuj po cichu bez wielkości liter.
- [x] 2026-12-23 E6. `[sonnet medium]` Porządki: `PLAN.md` to plan niemieckiego skopiowany przez pomyłkę, usuń go. „jak mówią Anglicy” zmień na „jak mówią Amerykanie”. Usuń nieużywane `FACTS` i style po nich. Uzupełnij `README.md`.
- [x] 2026-12-23 E7. `[sonnet medium]` Test rozszerz o 320 px i największy rozmiar tekstu: brak przewijania w bok i nachodzących na siebie zakładek.

### Sonnet high

- [x] 2026-12-23 E8. `[sonnet high]` Lekcja dnia prowadzi przez całą jednostkę. Dziś kolejny krok zależy od nowych słówek, więc po ostatnim słówku apka przeskakuje dalej i może pominąć dialog, czytankę lub gramatykę. Każda jednostka ma stałą listę części; następna zaczyna się po przejściu wszystkich. Na starcie i w ścieżce widać „część 3 z 7”. Nie kasuj dotychczasowych postępów.
- [x] 2026-12-23 E9. `[sonnet high]` Pierwsze uruchomienie: trzy krótkie ekrany (co to jest, sprawdzenie głosu „Słyszysz Hello?”, wybór rozmiaru tekstu na żywym przykładzie), potem od razu pierwsza lekcja. Do tego krótka instrukcja dodania do ekranu głównego, osobno dla iPhone’a i Androida.
- [x] 2026-12-23 E10. `[sonnet high]` Wymowa ma ponad 8 ekranów przewijania. Podziel na: Alfabet, Trudne dźwięki (po jednym na ekranie, z „dalej”), Podobne słowa.
- [x] 2026-12-23 E11. `[sonnet high]` Prostsze menu: zakładki Start, Ścieżka, Powtórki, Więcej. Ćwiczenia, słówka i reszta w „Więcej”, w grupach. Na ekranie jednostki kolejność z numerami i oznaczeniem, co zrobione, zamiast ośmiu równych kafelków.

### Opus

- [x] 2026-12-23 E12. `[opus]` Wygląd: ikony przy częściach jednostki, jedna wyraźna karta główna, reszta jako spokojne listy. Ścieżka jako widoczna droga z miejscem, w którym się jest.
- [x] 2026-12-23 E13. `[opus]` Obrazki do konkretnych słówek z pierwszych jednostek (dom, jedzenie, ubrania): proste, jednolite rysunki SVG na fiszce.
- [x] 2026-12-23 E14. `[opus]` Przegląd treści: naturalność zdań, zgodność tłumaczeń, wymowa słówek według zasad u góry. Lista poprawek w commicie.
- [x] 2026-12-24 E15. Przegląd nauki: nowa kolejność i podział (21 jednostek), osobne zdania do każdej jednostki tylko ze znanych słów, dopisane słówka, dialogi, czytanki, notatki i pytania, poprawki wymowy, tolerancja literówek, powtórka pomyłek na końcu ćwiczenia, rozmówki i „Co odpowiesz?”.
- [x] 2026-12-24 E16. Rozbudowa przed startem nauki: 30 jednostek (długie podzielone, 5 nowych na B1), wymowa w ścieżce i ekran „Jak czytać wymowę”, trening zaraz po nowych słówkach, słuchanie ze zrozumieniem, mówienie, powtórka poziomu, 14 nowych rysunków. Układ lekcji jest opisany przy `startLesson`.
