// Rozmówki: angielski|polski
window.PHRASES = [
['Gdy nie rozumiesz',`
Sorry, I don't understand.|Przepraszam, nie rozumiem.
Could you speak more slowly, please?|Czy mogłaby pani mówić wolniej?
Could you repeat that, please?|Może pani powtórzyć?
I am learning English.|Uczę się angielskiego.
What does this word mean?|Co znaczy to słowo?
How do you say this in English?|Jak to się mówi po angielsku?
Could you write it down?|Może pani to zapisać?
Do you speak Polish?|Mówi pan po polsku?`],
['Uprzejmości',`
Good morning!|Dzień dobry! (rano)
Good afternoon!|Dzień dobry! (po południu)
Good evening!|Dobry wieczór!
Good night!|Dobranoc!
Please.|Proszę.
Thank you very much.|Bardzo dziękuję.
You're welcome.|Proszę bardzo. (odpowiedź na podziękowanie)
Excuse me.|Przepraszam. (zwrócenie uwagi)
I'm sorry.|Przykro mi. / Przepraszam.
No problem.|Nie ma problemu.`],
['Poznawanie ludzi',`
My name is Anna.|Mam na imię Anna.
Nice to meet you.|Miło cię poznać.
Where are you from?|Skąd jesteś?
I'm from Poland.|Jestem z Polski.
How long are you staying?|Jak długo zostajesz?
I have a son and a daughter.|Mam syna i córkę.
I'm retired.|Jestem na emeryturze.
What do you do?|Czym się zajmujesz?
Do you like it here?|Podoba ci się tutaj?`],
['W sklepie i restauracji',`
How much is this?|Ile to kosztuje?
I'm just looking, thank you.|Tylko się rozglądam, dziękuję.
Do you have this in a bigger size?|Macie to w większym rozmiarze?
Can I pay by card?|Mogę zapłacić kartą?
I'd like a table for two.|Poproszę stolik dla dwojga.
Could I see the menu, please?|Mogę prosić o menu?
I'd like the soup, please.|Poproszę zupę.
Could we have the check, please?|Poprosimy o rachunek.
Keep the change.|Reszty nie trzeba.`],
['Podróż i miasto',`
Where is the station?|Gdzie jest dworzec?
One ticket to New York, please.|Poproszę jeden bilet do Nowego Jorku.
What time does the train leave?|O której odjeżdża pociąg?
Which platform?|Który peron?
Is this seat free?|Czy to miejsce jest wolne?
I'm lost.|Zgubiłam się.
Can you show me on the map?|Może pani pokazać na mapie?
How far is it?|Jak to daleko?`],
['Zdrowie i pomoc',`
I don't feel well.|Źle się czuję.
I have a pain in my back.|Boli mnie w plecach.
I need a doctor.|Potrzebuję lekarza.
I'm allergic to penicillin.|Jestem uczulona na penicylinę.
Please call an ambulance.|Proszę wezwać karetkę.
Help!|Pomocy!
Where is the nearest pharmacy?|Gdzie jest najbliższa apteka?`],
['Rozmowa z rodziną i wnukami',`
How was your day?|Jak minął ci dzień?
What did you do today?|Co dzisiaj robiłeś?
I miss you.|Tęsknię za tobą.
I'm proud of you.|Jestem z ciebie dumna.
Have a nice trip!|Miłej podróży!
Call me when you arrive.|Zadzwoń, jak dojedziesz.
Send me a photo.|Wyślij mi zdjęcie.
Happy birthday!|Wszystkiego najlepszego!`]
];

window.TOPICS = `
Przedstaw się nowej osobie|My name is… / I'm from… / I live in…
Opowiedz o swojej rodzinie|I have… / My son is… / My daughter works…
Opisz swój zwykły dzień|In the morning I… / Then I… / In the evening I…
Co robiłaś wczoraj?|Yesterday I went… / I bought… / We had…
Opisz swój dom|There is… / I have a… / The kitchen is…
Zamów coś w kawiarni|I'd like… / Could I have…? / How much is…?
Co lubisz robić w wolnym czasie?|I like… / My hobby is… / On the weekend I…
Opisz pogodę|It is… today. / Tomorrow it will…
Opowiedz o swoich planach na lato|I am going to… / We will… / If the weather is nice…
Opisz swoją okolicę|There is a… near my house. / It is quiet.
Umów się na spotkanie|Are you free on…? / Let's meet at… / See you…
Poproś o wskazówki|Excuse me, where is…? / Go straight… / Turn left…
`;

window.SIMS = [
{id:'nachbar',title:'Sąsiadka zagaduje',turns:[
 ['Hello! Are you new here?',[['Yes, I came yesterday.',1,'Przeszłość: came'],['Yes, I am coming yesterday.',0,'Wczoraj to czas przeszły, nie -ing.'],['Yes, I come yesterday.',0,'Wczoraj: came (przeszłość).']]],
 ['How do you like it so far?',[['I like it very much.',1,'like + it'],['I am like it very much.',0,'Nie mówimy "I am like". Wystarczy I like.'],['It likes me very much.',0,'To znaczy, że to ty się podobasz.']]],
 ['Let me know if you need anything.',[['That is kind of you, thank you.',1,'Naturalna odpowiedź'],['No, I don\'t need you.',0,'Brzmi niegrzecznie.'],['You are welcome.',0,'You are welcome mówimy po podziękowaniu, nie tutaj.']]]]},
{id:'kawiarnia',title:'Zamawiamy kawę',turns:[
 ['Hi, what can I get you?',[['I\'d like a coffee, please.',1,'would like jest grzeczne'],['I want coffee.',0,'Zrozumiałe, ale ostre. Lepiej I\'d like.'],['Give me a coffee.',0,'Zbyt rozkazujące.']]],
 ['Would you like milk with that?',[['Yes, please.',1,'Yes, please przy propozycji'],['Yes, thank.',0,'Poprawnie: Yes, thank you / Yes, please.'],['No, I am.',0,'Odpowiedź nie pasuje do pytania.']]],
 ['That\'s three dollars fifty.',[['Here you are.',1,'Tak się podaje pieniądze'],['I give you.',0,'Powiedz: Here you are.'],['It is cheap day.',0,'Nie pasuje.']]]]},
{id:'droga',title:'Pytam o drogę',turns:[
 ['Can I help you?',[['Yes, where is the bank, please?',1,'Where is…?'],['Yes, where the bank is?',0,'W pytaniu: where is the bank.'],['Yes, I am bank.',0,'To znaczy, że ty jesteś bankiem.']]],
 ['Go straight and turn left.',[['Is it far from here?',1,'far from here'],['It is far to here?',0,'Poprawnie: far from here.'],['Where I go?',0,'Poprawnie: Where do I go?']]],
 ['No, about five minutes on foot.',[['Thank you very much!',1,'Grzeczne podziękowanie'],['Thank you for nothing.',0,'To brzmi ironicznie.'],['Welcome!',0,'Welcome mówi gospodarz.']]]]},
{id:'lekarz',title:'W aptece',turns:[
 ['Hello. How can I help?',[['I have a headache. Do you have anything for it?',1,'have a headache'],['I have headache.',0,'Brakuje a: a headache.'],['My head is hurting me in it.',0,'Prościej: I have a headache.']]],
 ['Do you have any allergies?',[['No, I don\'t.',1,'No, I don\'t.'],['No, I am not.',0,'Do you have → I don\'t.'],['No, I have not allergies.',0,'Poprawnie: I don\'t have any.']]],
 ['Take one tablet twice a day.',[['OK, thank you.',1,'Proste i grzeczne'],['I take twice tablet.',0,'Szyk zdania jest błędny.'],['It is OK day.',0,'Nie pasuje.']]]]}
];

window.IRREGULAR = [
['be','być','was / were','been'],['have','mieć','had','had'],['do','robić','did','done'],['go','iść, jechać','went','gone'],
['come','przychodzić','came','come'],['see','widzieć','saw','seen'],['take','brać','took','taken'],['make','robić','made','made'],
['get','dostawać','got','gotten / got'],['give','dawać','gave','given'],['know','wiedzieć','knew','known'],['think','myśleć','thought','thought'],
['say','mówić','said','said'],['tell','mówić komuś','told','told'],['eat','jeść','ate','eaten'],['drink','pić','drank','drunk'],
['buy','kupować','bought','bought'],['bring','przynosić','brought','brought'],['find','znajdować','found','found'],['lose','gubić','lost','lost'],
['leave','wychodzić','left','left'],['meet','spotykać','met','met'],['write','pisać','wrote','written'],['read','czytać','read','read'],
['speak','mówić','spoke','spoken'],['sit','siedzieć','sat','sat'],['stand','stać','stood','stood'],['sleep','spać','slept','slept'],
['drive','prowadzić','drove','driven'],['fly','latać','flew','flown'],['swim','pływać','swam','swum'],['sing','śpiewać','sang','sung'],
['pay','płacić','paid','paid'],['send','wysyłać','sent','sent'],['spend','spędzać, wydawać','spent','spent'],['wear','nosić (ubranie)','wore','worn'],
['forget','zapominać','forgot','forgotten'],['understand','rozumieć','understood','understood'],['begin','zaczynać','began','begun'],['hear','słyszeć','heard','heard']
];
