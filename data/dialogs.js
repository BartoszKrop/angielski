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
Sue|Thank you. Would you like some tea?|Dziękuję. Napijesz się herbaty?
You|Yes, please.|Tak, poproszę.
`);

addDlg('kawiarnia','W kawiarni','Kawiarnia',`
Waiter|Good afternoon. What would you like?|Dzień dobry. Co podać?
You|A cup of tea, please.|Poproszę filiżankę herbaty.
Waiter|With milk or lemon?|Z mlekiem czy z cytryną?
You|With lemon, please. And a piece of cake.|Z cytryną, poproszę. I kawałek ciasta.
Waiter|Which cake? We have apple cake and cheesecake.|Które ciasto? Mamy szarlotkę i sernik.
You|The apple cake, please.|Poproszę szarlotkę.
Waiter|Here you are. That's six dollars fifty.|Proszę bardzo. To sześć dolarów pięćdziesiąt.
You|Can I pay by card?|Mogę zapłacić kartą?
Waiter|Of course.|Oczywiście.
`);

addDlg('pogoda','Rozmowa o pogodzie','Na spacerze',`
Neighbor|Nice day, isn't it?|Piękny dzień, prawda?
You|Yes, it is. It's sunny and warm.|Tak. Jest słonecznie i ciepło.
Neighbor|But it will rain tomorrow, I think.|Ale jutro chyba będzie padać.
You|Oh no! I want to work in the garden.|O nie! Chcę pracować w ogrodzie.
Neighbor|Then do it today!|To zrób to dziś!
You|Good idea. See you later.|Dobry pomysł. Do zobaczenia.
`);

addDlg('droga','Pytam o drogę','W mieście',`
You|Excuse me, where is the post office?|Przepraszam, gdzie jest poczta?
Man|Go straight, then turn left at the corner.|Proszę iść prosto, potem skręcić w lewo na rogu.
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
You|I'm a medium. Can I try this one on?|Noszę rozmiar M. Mogę przymierzyć ten?
Assistant|Of course. The fitting room is over there.|Oczywiście. Przymierzalnia jest tam.
You|It's a little big. Do you have a smaller size?|Jest trochę za duży. Macie mniejszy rozmiar?
Assistant|Yes, here you are.|Tak, proszę.
You|Perfect. How much is it?|Idealny. Ile kosztuje?
Assistant|It's sixty dollars, but today there is a discount.|Sześćdziesiąt dolarów, ale dziś jest zniżka.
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

addDlg('numer','Numer telefonu','Na kursie',`
Teacher|Hello! What is your name?|Dzień dobry! Jak ma pani na imię?
You|My name is Anna.|Mam na imię Anna.
Teacher|What is your phone number, Anna?|Jaki jest pani numer telefonu?
You|It's five, five, five, two, zero, one, nine.|Pięć, pięć, pięć, dwa, zero, jeden, dziewięć.
Teacher|Sorry, again please?|Przepraszam, jeszcze raz?
You|Five, five, five, two, zero, one, nine.|Pięć, pięć, pięć, dwa, zero, jeden, dziewięć.
Teacher|Thank you. See you on Monday!|Dziękuję. Do zobaczenia w poniedziałek!
You|See you on Monday. Goodbye!|Do zobaczenia w poniedziałek. Do widzenia!
`);

addDlg('lubie','Co lubisz?','Przy kawie',`
Emma|Do you like coffee, Anna?|Lubisz kawę, Anno?
You|No, I don't. I like tea.|Nie. Lubię herbatę.
Emma|I love coffee! Do you work here?|Ja uwielbiam kawę! Pracujesz tutaj?
You|Yes, I work in a school. And you?|Tak, pracuję w szkole. A ty?
Emma|I work in a bank. You speak English well!|Ja pracuję w banku. Dobrze mówisz po angielsku!
You|Thank you! I learn every day.|Dziękuję! Uczę się codziennie.
Emma|That's great!|To świetnie!
`);

addDlg('pytania','Nowa sąsiadka','Przed domem',`
Sue|Hi! Who are you?|Cześć! Kim jesteś?
You|I'm Anna. I'm your new neighbor.|Jestem Anna. Jestem twoją nową sąsiadką.
Sue|Welcome! Where are you from?|Witaj! Skąd jesteś?
You|I'm from Poland. How old is your dog?|Jestem z Polski. Ile lat ma twój pies?
Sue|He is three. What do you do?|Ma trzy lata. Czym się zajmujesz?
You|I'm a teacher. And what is his name?|Jestem nauczycielką. A jak on się wabi?
Sue|His name is Max. This cake is for you!|Wabi się Max. To ciasto jest dla ciebie!
You|For me? Thank you very much!|Dla mnie? Bardzo dziękuję!
`);

addDlg('urodziny','Prezent urodzinowy','W domu',`
Tom|When is your birthday?|Kiedy masz urodziny?
You|It's in May. And yours?|W maju. A ty?
Tom|My birthday is today!|Ja mam urodziny dzisiaj!
You|Oh! Happy birthday!|O! Wszystkiego najlepszego!
Tom|Thank you. What is your favorite color?|Dziękuję. Jaki jest twój ulubiony kolor?
You|Green. I love green. And you?|Zielony. Uwielbiam zielony. A twój?
Tom|I like blue. I have three blue bags.|Lubię niebieski. Mam trzy niebieskie torby.
`);

addDlg('dzien','Mój zwykły dzień','W pracy',`
Emma|What time do you get up?|O której wstajesz?
You|I get up at six. I start work at eight.|Wstaję o szóstej. Zaczynam pracę o ósmej.
Emma|So early! Do you drive to work?|Tak wcześnie! Jeździsz do pracy samochodem?
You|No, I don't. I walk. It's not far.|Nie. Chodzę pieszo. To niedaleko.
Emma|And what do you do in the evening?|A co robisz wieczorem?
You|I cook dinner and watch TV with my husband.|Gotuję kolację i oglądam telewizję z mężem.
Emma|Does he help you?|Pomaga ci?
You|Yes, he does. He washes the dishes!|Tak. Zmywa naczynia!
`);

addDlg('mieszkanie','Nowe mieszkanie','Rozmowa z Emmą',`
Emma|How is your new apartment?|Jakie jest twoje nowe mieszkanie?
You|It's small, but very nice.|Jest małe, ale bardzo ładne.
Emma|Is it bigger than the old one?|Jest większe niż stare?
You|No, it's smaller. But it's cheaper!|Nie, jest mniejsze. Ale jest tańsze!
Emma|Is the street quiet?|Czy ulica jest cicha?
You|Yes, it's very quiet. The old street was too loud.|Tak, jest bardzo cicha. Stara ulica była za głośna.
Emma|I'm happy for you!|Cieszę się!
`);

addDlg('praca','Co teraz robisz?','Przez telefon',`
Emma|Hi, Anna! Are you busy?|Cześć, Anno! Jesteś zajęta?
You|A little. I'm writing an email to my boss.|Trochę. Piszę e-mail do szefa.
Emma|Are you working today? It's Saturday!|Pracujesz dzisiaj? Jest sobota!
You|I know. We have a big meeting on Monday.|Wiem. W poniedziałek mamy duże spotkanie.
Emma|And what is your husband doing?|A co robi twój mąż?
You|He's watching a movie. He's on vacation!|Ogląda film. Ma urlop!
Emma|You should rest too. Let's have coffee tomorrow.|Ty też powinnaś odpocząć. Chodźmy jutro na kawę.
You|Good idea. See you tomorrow!|Dobry pomysł. Do zobaczenia jutro!
`);

addDlg('uczucia','Co się stało?','Przy kawie',`
Emma|You look sad. Are you OK?|Wyglądasz na smutną. Wszystko w porządku?
You|I'm a little worried. My daughter has an exam today.|Trochę się martwię. Córka ma dziś egzamin.
Emma|Don't worry. She is very smart.|Nie martw się. Jest bardzo mądra.
You|I know, but she was so nervous this morning.|Wiem, ale rano była taka zdenerwowana.
Emma|That's normal. Did she call you?|To normalne. Dzwoniła do ciebie?
You|Not yet. Oh, wait. It's her!|Jeszcze nie. O, poczekaj. To ona!
Emma|And?|I co?
You|She passed! I'm so proud of her!|Zdała! Jestem z niej taka dumna!
`);

addDlg('skad','Skąd jesteś?','Na kursie',`
Tom|Hi! My name is Tom. And you?|Cześć! Mam na imię Tom. A ty?
You|Hi, Tom. I'm Anna. Nice to meet you.|Cześć, Tom. Jestem Anna. Miło cię poznać.
Tom|Are you from Poland?|Jesteś z Polski?
You|Yes, I am. I'm from Krakow. And you?|Tak. Jestem z Krakowa. A ty?
Tom|I'm English. I'm from London. And who is she?|Jestem Anglikiem. Jestem z Londynu. A kim jest ona?
You|She is my friend. Her name is Ewa.|To moja przyjaciółka. Ma na imię Ewa.
Tom|Hello, Ewa! Nice to meet you!|Cześć, Ewa! Miło cię poznać!
`);

addDlg('okulary','Gdzie są moje okulary?','W domu',`
You|Where are my glasses?|Gdzie są moje okulary?
Marek|Are these your glasses?|Czy to są twoje okulary?
You|No, those are your glasses!|Nie, tamte są twoje!
Marek|Is this your bag?|Czy to jest twoja torba?
You|Yes, it is. But there is only a phone and a key in it.|Tak. Ale jest w niej tylko telefon i klucz.
Marek|Look under the book.|Spójrz pod książkę.
You|Here they are! Thank you!|Tu są! Dziękuję!
`);

addDlg('lista','Co mamy kupić?','W kuchni',`
Marek|I'm going to the store. What do we need?|Idę do sklepu. Czego potrzebujemy?
You|We need bread, butter and eggs.|Potrzebujemy chleba, masła i jajek.
Marek|Do you want some fruit?|Chcesz jakieś owoce?
You|Yes, please. I love strawberries.|Tak, poproszę. Uwielbiam truskawki.
Marek|And vegetables?|A warzywa?
You|Tomatoes and carrots. But no onions! I don't like onions.|Pomidory i marchewki. Ale bez cebuli! Nie lubię cebuli.
Marek|OK. And chocolate?|Dobrze. A czekolada?
You|Of course!|Oczywiście!
`);

addDlg('godzina','Która jest godzina?','Na przystanku',`
Woman|Excuse me, what time is it?|Przepraszam, która jest godzina?
You|It's half past eight.|Jest wpół do dziewiątej.
Woman|Oh no, I'm late! When is the next bus?|O nie, jestem spóźniona! Kiedy jest następny autobus?
You|In ten minutes, at eight forty.|Za dziesięć minut, o ósmej czterdzieści.
Woman|Thank you. I have a doctor's appointment at nine.|Dziękuję. O dziewiątej mam wizytę u lekarza.
You|Don't worry. You have time.|Proszę się nie martwić. Ma pani czas.
`);

addDlg('wspomnienia','Stare zdjęcia','Przy albumie',`
Emma|Who is this little girl in the photo?|Kim jest ta mała dziewczynka na zdjęciu?
You|That's me! I was five. We were visiting my grandparents.|To ja! Miałam pięć lat. Byliśmy z wizytą u dziadków.
Emma|Did they live in a village?|Mieszkali na wsi?
You|Yes, they used to have a small farm with horses.|Tak, mieli kiedyś małe gospodarstwo z końmi.
Emma|And what were you doing here? You look dirty!|A co tu robiłaś? Jesteś cała brudna!
You|I was playing in the garden when suddenly it started to rain.|Bawiłam się w ogrodzie, kiedy nagle zaczęło padać.
Emma|What a lovely memory!|Jakie cudowne wspomnienie!
You|Yes. Life used to be so simple.|Tak. Życie było kiedyś takie proste.
`);

addDlg('paczka','Gdzie jest moja paczka?','Przez telefon',`
Agent|Customer service, good morning. How can I help you?|Obsługa klienta, dzień dobry. W czym mogę pomóc?
You|Good morning. My package was sent a week ago, but it hasn't arrived.|Dzień dobry. Moja paczka została wysłana tydzień temu, ale nie dotarła.
Agent|I'm sorry about that. What is your order number?|Przykro mi. Jaki jest numer zamówienia?
You|It's four, seven, one, nine.|Cztery, siedem, jeden, dziewięć.
Agent|I see. It was delivered to the wrong address.|Rozumiem. Została dostarczona pod zły adres.
You|Can I get a refund?|Czy mogę dostać zwrot pieniędzy?
Agent|Of course, or we can send a new one today.|Oczywiście, albo możemy dziś wysłać nową.
You|A new one, please. When will it be delivered?|Poproszę nową. Kiedy zostanie dostarczona?
Agent|On Thursday, before noon.|W czwartek, przed południem.
`);

addDlg('przyjaciolka','O przyjaźni','Na spacerze',`
Emma|Who was the woman who called you?|Kim była ta kobieta, która do ciebie dzwoniła?
You|That was Ewa. We have known each other for thirty years.|To była Ewa. Znamy się od trzydziestu lat.
Emma|Wow! What is she like?|Wow! Jaka ona jest?
You|She's generous and very talkative. She's the person that I trust the most.|Jest hojna i bardzo gadatliwa. To osoba, której ufam najbardziej.
Emma|Do you ever argue?|Kłócicie się czasem?
You|Sometimes, but we always apologize.|Czasami, ale zawsze się przepraszamy.
Emma|You're lucky to have a friend like that.|Masz szczęście, że masz taką przyjaciółkę.
You|I know. We support each other.|Wiem. Wspieramy się nawzajem.
`);

addDlg('wiadomosci','Słyszałaś wiadomości?','Przy śniadaniu',`
Marek|Did you hear the news? There was a big storm last night.|Słyszałaś wiadomości? W nocy była wielka burza.
You|Yes, Ewa said that many trees fell down.|Tak, Ewa mówiła, że przewróciło się dużo drzew.
Marek|According to the newspaper, there is no electricity in five villages.|Według gazety w pięciu wsiach nie ma prądu.
You|That's terrible. Is the river safe?|To okropne. Czy rzeka jest bezpieczna?
Marek|They said that there was no flood.|Powiedzieli, że nie było powodzi.
You|Good. I told Ewa that she could stay with us.|To dobrze. Powiedziałam Ewie, że może u nas zostać.
Marek|Great idea. What did she say?|Świetny pomysł. Co powiedziała?
You|She said that she would call us later.|Powiedziała, że później do nas zadzwoni.
`);

addDlg('nauka','Twój angielski jest świetny!','Na przyjęciu',`
Emma|Anna, your English is so much better!|Anno, mówisz po angielsku o wiele lepiej!
You|Thank you! It seems that practicing every day really works.|Dziękuję! Wygląda na to, że codzienne ćwiczenie naprawdę działa.
Emma|What was the most difficult thing?|Co było najtrudniejsze?
You|Speaking. I was afraid of making mistakes.|Mówienie. Bałam się robić błędy.
Emma|And now?|A teraz?
You|Now I enjoy talking to people. In fact, I'm looking forward to my next trip.|Teraz lubię rozmawiać z ludźmi. Tak naprawdę to już się cieszę na następną podróż.
Emma|Did you ever want to give up?|Chciałaś kiedyś zrezygnować?
You|Yes, but I kept learning. And now I can talk to you!|Tak, ale uczyłam się dalej. I teraz mogę z tobą rozmawiać!
`);
