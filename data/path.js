// Ścieżka nauki od zera do B1. deck = słówka, gram/gram2 = notatki, dlg = dialog, read = czytanka.
// Zdania do tłumaczenia mają zestaw o tym samym id co jednostka (data/sentences.js).
// Id jednostek są stałe (zapisane w postępach), kolejność wyznacza ta lista.
window.PATH=[
{id:'u1',lvl:'A0',title:'Pierwsze słowa',info:'Powitania, "tak", "nie", "proszę". Od tego zaczynamy.',deck:'a0',gram:'byc',dlg:'powitanie'},
{id:'u2',lvl:'A0',title:'Liczby i dni tygodnia',info:'Liczenie, wiek, numer telefonu.',deck:'liczby',gram:'an',dlg:'numer'},
{id:'u3',lvl:'A0',title:'O mnie i rodzinie',info:'Jak się przedstawić i opowiedzieć o rodzinie.',deck:'ja',gram:'mam',gram2:'moj',dlg:'poznajemy',read:'r1'},
{id:'u7',lvl:'A0',title:'Najważniejsze czasowniki',info:'Chcę, lubię, potrzebuję, mieszkam, pracuję.',deck:'cz1',gram:'pres',dlg:'lubie'},
{id:'u10',lvl:'A1',title:'Pytania i małe słówka',info:'Kto, co, gdzie, kiedy. A także "i", "z", "na", "dla".',deck:'pyt',gram:'pyt',dlg:'pytania'},
{id:'u4',lvl:'A1',title:'Dom i rzeczy w domu',info:'Pokoje, meble, "jest / są".',deck:'dom',gram:'jest',dlg:'dom',read:'r2'},
{id:'u5',lvl:'A1',title:'Jedzenie i picie',info:'Zamawianie w kawiarni i w restauracji.',deck:'jedz',gram:'would',dlg:'kawiarnia',read:'r7'},
{id:'u2b',lvl:'A1',title:'Miesiące, kolory, urodziny',info:'Daty, kolory i liczba mnoga.',deck:'kolory',gram:'mnoga',dlg:'urodziny'},
{id:'u6',lvl:'A1',title:'Czas i pogoda',info:'Godziny, pory dnia, przyimki at / on / in.',deck:'czas',gram:'przyim',dlg:'pogoda',read:'r3'},
{id:'u7b',lvl:'A1',title:'Zwykły dzień: więcej czasowników',info:'Pytania i przeczenia: Do you…? I don\'t…',deck:'cz1b',gram:'doz',gram2:'mnie',dlg:'dzien'},
{id:'u8',lvl:'A1',title:'Opisujemy: przymiotniki',info:'Duży, mały, ładny, zimny, nowy.',deck:'przym',gram:'przym',dlg:'mieszkanie'},
{id:'u9',lvl:'A1',title:'W mieście i pytanie o drogę',info:'Miejsca w mieście, kierunki, polecenia.',deck:'miasto',gram:'rozk',dlg:'droga',read:'r4'},
{id:'u11',lvl:'A2',title:'Zakupy i pieniądze',info:'Ubrania, ceny, rozmiary, płacenie.',deck:'zak',gram:'policz',dlg:'sklep'},
{id:'u12',lvl:'A2',title:'Ciało i zdrowie',info:'U lekarza, w aptece. Muszę, mogę, powinnam.',deck:'cialo',gram:'musze',dlg:'lekarz',read:'r8'},
{id:'u13',lvl:'A2',title:'Praca, szkoła, hobby',info:'Co teraz robię: czas Present Continuous.',deck:'praca',gram:'cont',dlg:'praca'},
{id:'u14',lvl:'A2',title:'Podróże i hotel',info:'Rezerwacja, walizka, lot. Czas przeszły.',deck:'podroz',gram:'past',dlg:'hotel'},
{id:'u15',lvl:'A2',title:'Więcej czasowników',info:'Czasowniki nieregularne i złożone, np. turn on.',deck:'cz2',gram:'past2',dlg:'lotnisko',read:'r5'},
{id:'u16',lvl:'A2',title:'Uczucia i opisy ludzi',info:'Jak się czuję, jaka jest ta osoba.',deck:'uczucia',gram:'por',dlg:'uczucia',read:'r9'},
{id:'u17',lvl:'B1',title:'Opinie, plany, marzenia',info:'Przyszłość: will i going to.',deck:'b1',gram:'fut',dlg:'plany',read:'r6'},
{id:'u18',lvl:'B1',title:'Telefon i internet',info:'Rozmowa przez telefon, wiadomości, Present Perfect.',deck:'tel',gram:'perf',dlg:'telefon'},
{id:'u19',lvl:'B1',title:'Łączniki: żeby mówić płynniej',info:'However, although, if… Warunki.',deck:'lacz',gram:'cond',dlg:'reklamacja',read:'r10'}
];
