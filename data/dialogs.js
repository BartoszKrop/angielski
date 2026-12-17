// Linie: kto|angielski|polski   (kto = "You" to Twoja rola)
window.DIALOGS = [];
const addDlg = (id, title, where, text) => DIALOGS.push({id, title, where, text});

addDlg('powitanie','Dzień dobry','Na ulicy',`
Tom|Good morning!|Dzień dobry!
You|Good morning! How are you?|Dzień dobry! Jak się pan ma?
Tom|I'm fine, thank you. And you?|Dobrze, dziękuję. A pani?
You|I'm fine, thanks.|Dobrze, dzięki.
Tom|Have a nice day!|Miłego dnia!
You|Thank you. You too!|Dziękuję. Nawzajem!
`);

addDlg('poznajemy','Poznajemy się','Przy kawie',`
Emma|Hello! I'm Emma. What's your name?|Cześć! Jestem Emma. Jak masz na imię?
You|Hello, Emma. My name is Anna. Nice to meet you.|Cześć, Emmo. Mam na imię Anna. Miło cię poznać.
Emma|Nice to meet you too. Where are you from?|Mnie też miło. Skąd jesteś?
You|I'm from Poland. I live in Krakow.|Jestem z Polski. Mieszkam w Krakowie.
Emma|Oh, Krakow is beautiful! Do you have children?|O, Kraków jest piękny! Masz dzieci?
You|Yes, I have a son and a daughter.|Tak, mam syna i córkę.
Emma|That's nice. How old are they?|Miło. Ile mają lat?
You|My son is twenty-five and my daughter is twenty-two.|Mój syn ma dwadzieścia pięć lat, a córka dwadzieścia dwa.
`);

addDlg('dom','Pokazuję dom','U gości',`
Sue|Come in, please! This is my house.|Wejdź, proszę! To mój dom.
You|Thank you. It's very nice.|Dziękuję. Jest bardzo ładny.
Sue|This is the living room. There is a sofa and a television.|To jest salon. Jest tu kanapa i telewizor.
You|And where is the kitchen?|A gdzie jest kuchnia?
Sue|The kitchen is there, next to the garden.|Kuchnia jest tam, obok ogrodu.
You|You have a lovely garden!|Masz cudowny ogród!
Sue|Thank you. Would you like some tea?|Dziękuję. Chciałabyś herbaty?
You|Yes, please.|Tak, poproszę.
`);

addDlg('kawiarnia','W kawiarni','Kawiarnia',`
Waiter|Good afternoon. What would you like?|Dzień dobry. Co podać?
You|A cup of tea, please.|Poproszę filiżankę herbaty.
Waiter|With milk or lemon?|Z mlekiem czy z cytryną?
You|With lemon, please. And a piece of cake.|Z cytryną, poproszę. I kawałek ciasta.
Waiter|Which cake? We have apple cake and cheesecake.|Które ciasto? Mamy szarlotkę i sernik.
You|The apple cake, please.|Poproszę szarlotkę.
Waiter|Here you are. That's six pounds fifty.|Proszę bardzo. To sześć funtów pięćdziesiąt.
You|Can I pay by card?|Mogę zapłacić kartą?
Waiter|Of course.|Oczywiście.
`);

addDlg('pogoda','Rozmowa o pogodzie','Na spacerze',`
Neighbour|Lovely day, isn't it?|Piękny dzień, prawda?
You|Yes, it is. It's sunny and warm.|Tak. Jest słonecznie i ciepło.
Neighbour|But it will rain tomorrow, I think.|Ale jutro chyba będzie padać.
You|Oh no! I want to work in the garden.|O nie! Chcę pracować w ogrodzie.
Neighbour|Then do it today!|To zrób to dziś!
You|Good idea. See you later.|Dobry pomysł. Do zobaczenia.
`);

addDlg('droga','Pytam o drogę','W mieście',`
You|Excuse me, where is the post office?|Przepraszam, gdzie jest poczta?
Man|Go straight on, then turn left at the corner.|Proszę iść prosto, potem skręcić w lewo na rogu.
You|Is it far?|Czy to daleko?
Man|No, it's about five minutes on foot.|Nie, około pięciu minut pieszo.
You|Thank you very much.|Dziękuję bardzo.
Man|You're welcome. It's next to the bank.|Proszę bardzo. To obok banku.
You|Great. Thanks again!|Świetnie. Jeszcze raz dzięki!
`);

addDlg('sklep','W sklepie z ubraniami','Sklep',`
Assistant|Can I help you?|Mogę pomóc?
You|Yes, I'm looking for a warm coat.|Tak, szukam ciepłego płaszcza.
Assistant|What size are you?|Jaki ma pani rozmiar?
You|I'm size 40. Can I try this one on?|Mam czterdziestkę. Mogę przymierzyć ten?
Assistant|Of course. The changing room is over there.|Oczywiście. Przymierzalnia jest tam.
You|It's a little big. Do you have a smaller size?|Jest trochę za duży. Macie mniejszy rozmiar?
Assistant|Yes, here you are.|Tak, proszę.
You|Perfect. How much is it?|Idealny. Ile kosztuje?
Assistant|It's sixty pounds, but today there is a discount.|Sześćdziesiąt funtów, ale dziś jest zniżka.
`);

addDlg('lekarz','U lekarza','Przychodnia',`
Doctor|Good morning. What's the problem?|Dzień dobry. Co pani dolega?
You|I have a bad cough and a headache.|Mam silny kaszel i ból głowy.
Doctor|How long have you had it?|Jak długo to trwa?
You|For three days.|Od trzech dni.
Doctor|Do you have a fever?|Ma pani gorączkę?
You|Yes, a little.|Tak, lekką.
Doctor|Take this medicine twice a day and rest.|Proszę brać ten lek dwa razy dziennie i odpoczywać.
You|Thank you, doctor.|Dziękuję, panie doktorze.
`);

addDlg('hotel','W hotelu','Recepcja',`
Receptionist|Good evening. Can I help you?|Dobry wieczór. W czym mogę pomóc?
You|Yes, I have a reservation. My name is Kowalska.|Tak, mam rezerwację. Nazywam się Kowalska.
Receptionist|Yes, a single room for three nights.|Tak, pokój jednoosobowy na trzy noce.
You|That's right. Is breakfast included?|Zgadza się. Czy śniadanie jest w cenie?
Receptionist|Yes, from seven to ten.|Tak, od siódmej do dziesiątej.
You|And is there wifi in the room?|A czy w pokoju jest wifi?
Receptionist|Yes. The password is on the card. Here is your key.|Tak. Hasło jest na karcie. Oto klucz.
You|Thank you very much.|Bardzo dziękuję.
`);

addDlg('lotnisko','Na lotnisku','Lotnisko',`
Officer|Good morning. Your passport, please.|Dzień dobry. Proszę o paszport.
You|Here you are.|Proszę.
Officer|What is the purpose of your visit?|Jaki jest cel wizyty?
You|I'm visiting my daughter. She lives here.|Odwiedzam córkę. Mieszka tutaj.
Officer|How long will you stay?|Jak długo zostanie pani?
You|For two weeks.|Dwa tygodnie.
Officer|Thank you. Enjoy your stay.|Dziękuję. Miłego pobytu.
`);

addDlg('plany','Umawiamy się','Przez telefon',`
Emma|Are you free on Saturday?|Masz czas w sobotę?
You|Yes, I think so. Why?|Tak, chyba tak. A co?
Emma|Let's go to the market and then have lunch.|Chodźmy na targ, a potem na obiad.
You|That sounds great. What time?|Brzmi świetnie. O której?
Emma|At ten? I can pick you up.|O dziesiątej? Mogę po ciebie przyjechać.
You|Perfect. If it rains, we can go to a café.|Idealnie. Jeśli będzie padać, możemy iść do kawiarni.
Emma|Good plan. See you on Saturday!|Dobry plan. Do zobaczenia w sobotę!
`);

addDlg('telefon','Rozmowa przez telefon','Telefon',`
Receptionist|Good morning, Dr Brown's office.|Dzień dobry, gabinet doktora Browna.
You|Hello. I would like to make an appointment, please.|Dzień dobry. Chciałabym umówić wizytę.
Receptionist|Of course. Is Tuesday at ten o'clock OK?|Oczywiście. Czy wtorek o dziesiątej pasuje?
You|Sorry, could you speak more slowly?|Przepraszam, czy mogłaby pani mówić wolniej?
Receptionist|Tuesday. At ten o'clock.|Wtorek. O dziesiątej.
You|Yes, that's fine. Thank you.|Tak, pasuje. Dziękuję.
Receptionist|What's your name, please?|Jak się pani nazywa?
You|Anna Kowalska. K-O-W-A-L-S-K-A.|Anna Kowalska. K-O-W-A-L-S-K-A.
`);

addDlg('reklamacja','Reklamacja w sklepie','Sklep',`
You|Excuse me. I bought this kettle yesterday, but it doesn't work.|Przepraszam. Kupiłam wczoraj ten czajnik, ale nie działa.
Assistant|I'm sorry to hear that. Do you have the receipt?|Przykro mi. Ma pani paragon?
You|Yes, here it is.|Tak, proszę.
Assistant|Would you like a new one or your money back?|Woli pani nowy czy zwrot pieniędzy?
You|I would like a new one, please.|Poproszę nowy.
Assistant|No problem. Please wait a moment.|Nie ma problemu. Proszę chwilę poczekać.
You|Thank you for your help.|Dziękuję za pomoc.
`);
