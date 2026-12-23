// polski|angielski (warianty po ##)|wskazówka
window.SENTENCES = [];
const addSet = (id, name, level, text) => SENTENCES.push({id, name, level, text});

addSet('z0','Pierwsze zdania',1,`
Dzień dobry.|Good morning.##Good afternoon.##Hello.|rano: Good...
Jak się masz?|How are you?|
Mam się dobrze, dziękuję.|I am fine, thank you.##I'm fine, thank you.|
Mam na imię Anna.|My name is Anna.##I am Anna.|my name is
Miło cię poznać.|Nice to meet you.|
Jestem z Polski.|I am from Poland.|I am + from
Mieszkam w Krakowie.|I live in Krakow.|live in
Mam syna i córkę.|I have a son and a daughter.|have
Nie rozumiem.|I don't understand.##I do not understand.|
Proszę mówić powoli.|Please speak slowly.|
Jeszcze raz, proszę.|Again, please.##One more time, please.|
Gdzie jest toaleta?|Where is the restroom?##Where is the bathroom?##Where is the toilet?|where is
Ile to kosztuje?|How much is it?##How much is this?|how much
Poproszę wodę.|Water, please.##A water, please.|
Dziękuję bardzo.|Thank you very much.|
Przepraszam.|Excuse me.##Sorry.|
Do widzenia.|Goodbye.##Bye.|
To jest mój mąż.|This is my husband.|this is
On jest lekarzem.|He is a doctor.|a doctor
Ona jest miła.|She is nice.|
Mamy dwa koty.|We have two cats.|we have
Jest zimno.|It is cold.##It's cold.|it is
Lubię herbatę.|I like tea.|
Nie lubię kawy.|I don't like coffee.##I do not like coffee.|don't like
Mam pięćdziesiąt lat.|I am fifty years old.##I'm fifty years old.|I am ... years old
Jestem głodna.|I am hungry.##I'm hungry.|
`);

addSet('a1','Codzienne sprawy (A1)',1,`
Rano wstaję o szóstej.|In the morning I get up at six.##I get up at six in the morning.|get up
Jem śniadanie o siódmej.|I have breakfast at seven.##I eat breakfast at seven.|have breakfast
Codziennie chodzę do sklepu.|I go to the store every day.##Every day I go to the store.|go to
Potrzebuję chleba i mleka.|I need bread and milk.|need
Mój mąż gotuje obiad.|My husband cooks dinner.|he/she + s
Moja córka pracuje w szkole.|My daughter works in a school.##My daughter works at a school.|works
Mamy mały ogród.|We have a small garden.|
W domu jest kuchnia i dwa pokoje.|There is a kitchen and two rooms in the house.##There are two rooms and a kitchen in the house.##In the house there is a kitchen and two rooms.|there is
W pokoju jest łóżko.|There is a bed in the room.|
Na stole są dwie filiżanki.|There are two cups on the table.|there are
Zawsze piję herbatę rano.|I always drink tea in the morning.|always przed czasownikiem
Czasami spaceruję w parku.|Sometimes I walk in the park.|
Nigdy nie jem mięsa.|I never eat meat.|
W niedzielę odwiedzamy rodzinę.|On Sunday we visit our family.##We visit our family on Sunday.##On Sundays we visit our family.##We visit our family on Sundays.|on Sunday
Autobus odjeżdża o ósmej.|The bus leaves at eight.##The bus goes at eight.|at + godzina
Mieszkam w mieszkaniu w centrum.|I live in an apartment downtown.##I live in an apartment in the center.|downtown
Lubię czytać książki.|I like reading books.##I like to read books.|like + ing
Moja siostra mieszka w Londynie.|My sister lives in London.|lives
Nie pracuję w sobotę.|I don't work on Saturday.##I don't work on Saturdays.|don't
Mój syn nie mieszka w domu.|My son doesn't live at home.##My son does not live at home.|doesn't
Czy masz dzieci?|Do you have children?|Do you...?
Czy on mówi po angielsku?|Does he speak English?|Does he...?
Gdzie mieszkasz?|Where do you live?|where do you
O której jesz obiad?|What time do you have dinner?##When do you have dinner?##What time do you have lunch?##What time do you eat dinner?##What time do you eat lunch?|what time
Co lubisz robić?|What do you like to do?##What do you like doing?|
`);

addSet('a1b','Opisy, miasto, pytania (A1)',1,`
Ten dom jest bardzo duży.|This house is very big.|very
Ta herbata jest za gorąca.|This tea is too hot.|too
Moja torba jest ciężka.|My bag is heavy.|
Czy ten sklep jest otwarty?|Is this store open?|Is ... ?
Bank jest obok poczty.|The bank is next to the post office.|next to
Apteka jest naprzeciwko kościoła.|The pharmacy is opposite the church.##The pharmacy is across from the church.|opposite
Skręć w lewo na rogu.|Turn left at the corner.|turn
Idź prosto.|Go straight.##Go straight ahead.##Go straight on.|
Dworzec jest daleko stąd.|The station is far from here.|far from
Przystanek jest blisko.|The bus stop is near here.##The bus stop is close.##The bus stop is nearby.##The bus stop is near.|
Poproszę jeden bilet.|One ticket, please.##I would like one ticket, please.|
Gdzie jest przystanek?|Where is the bus stop?|
Kiedy odjeżdża pociąg?|When does the train leave?|
Ile kosztuje bilet?|How much is the ticket?|
Który autobus jedzie do centrum?|Which bus goes to the center?##Which bus goes downtown?|which
Kto to jest?|Who is that?##Who is this?|
Dlaczego jesteś smutna?|Why are you sad?|why
Ile masz lat?|How old are you?|how old
Ile masz dzieci?|How many children do you have?|how many
Mam trochę czasu.|I have some time.|some
Nie mam pieniędzy.|I don't have any money.##I have no money.|any
Pogoda jest dziś ładna.|The weather is nice today.|
Jest słonecznie i ciepło.|It is sunny and warm.##It's sunny and warm.|
Jutro będzie padać.|It will rain tomorrow.##It is going to rain tomorrow.|will
`);

addSet('a2','Zakupy, zdrowie, praca (A2)',2,`
Chciałabym kupić ten płaszcz.|I would like to buy this coat.##I'd like to buy this coat.|would like
Czy mogę go przymierzyć?|Can I try it on?|try on
Jaki to rozmiar?|What size is it?|
Czy macie to w innym kolorze?|Do you have this in another color?##Do you have it in a different color?|
Zapłacę kartą.|I will pay by card.##I will pay with a card.##I'll pay with a card.|by card
Poproszę paragon.|Can I have a receipt, please?##A receipt, please.|
Potrzebuję trochę mąki i dwa jajka.|I need some flour and two eggs.|some
Nie mam dużo czasu.|I don't have much time.|much
Mam dużo pracy.|I have a lot of work.##I have lots of work.|a lot of
Boli mnie głowa.|I have a headache.##My head hurts.|
Muszę iść do lekarza.|I have to see a doctor.##I need to see a doctor.##I must see a doctor.##I have to go to the doctor.|have to
Powinnaś odpocząć.|You should rest.|should
Nie wolno tu parkować.|You can't park here.##You must not park here.|
Teraz robię obiad.|I am cooking dinner now.##I'm cooking dinner now.|am + ing
Moja córka teraz pracuje.|My daughter is working now.|is + ing
Co robisz?|What are you doing?|
Zazwyczaj chodzę do pracy pieszo, ale dziś jadę autobusem.|Usually I walk to work, but today I am taking the bus.##I usually walk to work, but today I'm taking the bus.|simple vs ing
Jestem na emeryturze od dwóch lat.|I have been retired for two years.##I've been retired for two years.|for two years
Pracuję tu od roku.|I have worked here for a year.##I've worked here for a year.|for
Wiem, jak się nazywa ta ulica.|I know what this street is called.|
Mogę zadzwonić do ciebie jutro?|Can I call you tomorrow?|
Czy mogłabyś mówić wolniej?|Could you speak more slowly?##Could you speak slower?|could
Czy mogę prosić o szklankę wody?|Could I have a glass of water, please?##Can I have a glass of water, please?|
Proszę poczekać chwilę.|Please wait a moment.##Please wait a minute.|
`);

addSet('a2b','Przeszłość i podróże (A2)',2,`
Wczoraj byłam w sklepie.|Yesterday I was at the store.##I was at the store yesterday.|was
Wczoraj poszłam do lekarza.|Yesterday I went to the doctor.##I went to the doctor yesterday.|went
W zeszłym tygodniu odwiedziłam córkę.|Last week I visited my daughter.##I visited my daughter last week.|visited
Kupiłam nowe buty.|I bought new shoes.|bought
Zjedliśmy obiad o drugiej.|We had lunch at two.##We ate lunch at two.|had
Nie widziałam go wczoraj.|I didn't see him yesterday.##I did not see him yesterday.|didn't + see
Czy byłeś w Londynie?|Were you in London?##Did you go to London?##Have you been to London?|Did you...?
Gdzie pojechaliście na wakacje?|Where did you go on vacation?|
Podróż trwała trzy godziny.|The trip took three hours.##The journey took three hours.|took
Pociąg się spóźnił.|The train was late.|
Zgubiłam paszport.|I lost my passport.|lost
Mój samolot odlatuje o dziewiątej.|My plane leaves at nine.|
Mam rezerwację na nazwisko Kowalska.|I have a reservation under the name Kowalska.##I have a reservation in the name of Kowalska.|
Chciałabym pokój z widokiem.|I would like a room with a view.##I'd like a room with a view.|
O której jest śniadanie?|What time is breakfast?##When is breakfast?|
Czy śniadanie jest w cenie?|Is breakfast included?|
Ten pokój jest większy niż mój.|This room is bigger than mine.|bigger than
To jest najlepszy hotel w mieście.|This is the best hotel in town.##This is the best hotel in the city.##This is the best hotel in the town.|the best
Mój wnuk jest wyższy od mojej córki.|My grandson is taller than my daughter.|taller than
Ta zupa jest smaczniejsza niż tamta.|This soup is tastier than that one.##This soup is better than that one.|
Podróże są droższe niż kiedyś.|Travel is more expensive than it used to be.##Traveling is more expensive than it used to be.##Traveling is more expensive than before.|more + długie przymiotniki
Zrobiłam zdjęcie gór.|I took a photo of the mountains.##I took a picture of the mountains.|took
`);

addSet('b1','Opinie, plany, warunki (B1)',3,`
Moim zdaniem to dobry pomysł.|In my opinion, it is a good idea.##I think it is a good idea.|in my opinion
Nie zgadzam się z tobą.|I don't agree with you.##I disagree with you.|
Jutro pojadę do córki.|I am going to visit my daughter tomorrow.##Tomorrow I am going to visit my daughter.##Tomorrow I will visit my daughter.##I will visit my daughter tomorrow.|will / going to
W przyszłym roku pojedziemy do Anglii.|Next year we will go to England.##We will go to England next year.##Next year we are going to England.##Next year we are going to go to England.|
Chyba będzie padać.|I think it will rain.##It will probably rain.|
Jeśli będzie padać, zostanę w domu.|If it rains, I will stay home.##If it rains, I will stay at home.|if + present, will
Gdybym miała więcej czasu, uczyłabym się codziennie.|If I had more time, I would study every day.##If I had more time, I'd study every day.|if + past, would
Byłam już w Londynie trzy razy.|I have been to London three times.##I've been to London three times.|have been
Czy kiedyś jadłaś angielskie śniadanie?|Have you ever eaten an English breakfast?##Have you ever had an English breakfast?|ever
Jeszcze nie skończyłam.|I haven't finished yet.##I am not finished yet.|yet
Już zjadłam.|I have already eaten.##I already ate.|already
Mieszkam tu od dziesięciu lat.|I have lived here for ten years.##I've lived here for ten years.|for
Uczę się angielskiego od września.|I have been learning English since September.##I've been learning English since September.|since
Chociaż jest późno, nie jestem zmęczona.|Although it is late, I am not tired.##Although it's late, I'm not tired.|although
Nie mogę przyjść, ponieważ jestem chora.|I can't come because I am sick.##I cannot come because I'm sick.|because
Chcę poprawić swój angielski, żeby rozmawiać z wnukami.|I want to improve my English so that I can talk to my grandchildren.##I want to improve my English so I can talk to my grandchildren.##I want to improve my English to talk to my grandchildren.|so that
Zawsze marzyłam o podróży do Szkocji.|I have always dreamed of traveling to Scotland.##I've always dreamed of traveling to Scotland.|dream of + ing
Ten dom został zbudowany sto lat temu.|This house was built a hundred years ago.##This house was built one hundred years ago.|was built
Powiedziała, że przyjedzie jutro.|She said that she would come tomorrow.##She said she'd come tomorrow.|
Nie wiem, czy mam czas.|I don't know if I have time.##I do not know whether I have time.|if
Mam nadzieję, że wkrótce się spotkamy.|I hope we meet soon.##I hope we will meet soon.|
Dziękuję, że mi pomogłaś.|Thank you for helping me.|for + ing
Przepraszam za spóźnienie.|Sorry I am late.##I am sorry I am late.##Sorry for being late.##I am sorry for being late.|
Mogłabyś mi wyjaśnić, jak to działa?|Could you explain to me how it works?##Could you explain how this works?|
`);
