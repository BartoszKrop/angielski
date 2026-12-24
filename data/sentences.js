// polski|angielski (warianty po ##)|wskazówka.  Id zestawu = id jednostki; zdania tylko ze słów poznanych do tej jednostki.
window.SENTENCES = [];
const addSet = (id, text) => SENTENCES.push({id, text});

addSet('u1',`
Dzień dobry.|Good morning.##Good afternoon.##Hello.|rano: Good...
Jak się masz?|How are you?|
Mam się dobrze, dziękuję.|I am fine, thank you.##I am fine, thanks.|
Mam na imię Anna.|My name is Anna.##I am Anna.|my name is
Miło cię poznać.|Nice to meet you.|
Nie rozumiem.|I don't understand.|
Proszę mówić powoli.|Please speak slowly.##Speak slowly, please.|slowly = powoli
Jeszcze raz, proszę.|Again, please.##One more time, please.|
Gdzie jest toaleta?|Where is the restroom?##Where is the bathroom?##Where is the toilet?|where is
Poproszę wodę.|Water, please.##A water, please.|
Dziękuję bardzo.|Thank you very much.##Thanks a lot.|
Przepraszam.|Excuse me.##Sorry.##I am sorry.|
Do widzenia.|Goodbye.##Bye.|
Nie, dziękuję.|No, thank you.##No, thanks.|
Dobranoc, Tom.|Good night, Tom.|
Nie wiem.|I don't know.|
`);
addSet('u2',`
Mam pięćdziesiąt lat.|I am fifty years old.##I am fifty.|I am ... years old
On ma trzynaście lat.|He is thirteen years old.##He is thirteen.|po angielsku: "jest"
Jest piąta.|It is five o'clock.##It is five.|it is
Do zobaczenia w poniedziałek.|See you on Monday.##See you Monday.|on + dzień
Do zobaczenia w piątek.|See you on Friday.##See you Friday.|on + dzień
Dzisiaj jest środa.|Today is Wednesday.##It is Wednesday today.##It is Wednesday.|
To kosztuje dwadzieścia dolarów.|It costs twenty dollars.##It is twenty dollars.|it costs
Mam dziesięć minut.|I have ten minutes.|I have
Mój numer to dwa, zero, pięć.|My number is two, zero, five.|
Dziękuję, do zobaczenia jutro.|Thank you, see you tomorrow.##Thanks, see you tomorrow.|
`);
addSet('u3',`
Jestem z Polski.|I am from Poland.|I am + from
Mieszkam w Krakowie.|I live in Krakow.|live in
On jest lekarzem.|He is a doctor.|a doctor
Ona jest miła.|She is nice.##She is kind.|
Jak ona ma na imię?|What is her name?|her = jej
Jesteśmy przyjaciółmi.|We are friends.|
On jest z Londynu.|He is from London.|from
Czy jesteś z Polski?|Are you from Poland?|Are you...?
To jest nasz przyjaciel Tom.|This is our friend Tom.|our
Mówię po polsku.|I speak Polish.|
Jak masz na imię?|What is your name?|what is
Nie jestem stara!|I am not old!|not
Oni są z Anglii.|They are from England.|they are
`);
addSet('u3b',`
Mam syna i córkę.|I have a son and a daughter.|have
To jest mój mąż.|This is my husband.|this is
Moja siostra ma dwoje dzieci.|My sister has two children.##My sister has two kids.|has
Jego żona jest z Polski.|His wife is from Poland.|his = jego
Moja mama ma siedemdziesiąt lat.|My mother is seventy years old.##My mother is seventy.##My mom is seventy.|
Kocham swoją rodzinę.|I love my family.|my
Mój brat jest żonaty.|My brother is married.|
Mój wujek jest wysoki.|My uncle is tall.|
Twoja córka jest miła.|Your daughter is nice.##Your daughter is kind.|
Czy masz siostrę?|Do you have a sister?##Have you got a sister?|Do you have...?
Ona ma dwóch braci.|She has two brothers.|has
Nie mam dzieci.|I don't have children.##I don't have any children.##I have no children.##I don't have kids.|don't have
Moi rodzice mieszkają w Polsce.|My parents live in Poland.|
`);
addSet('u7',`
Lubię herbatę.|I like tea.|
Nie lubię kawy.|I don't like coffee.|don't like
Chcę trochę wody.|I want some water.##I would like some water.|
Potrzebuję pomocy.|I need help.|
Pracuję w poniedziałek.|I work on Monday.##I work on Mondays.|
Moja córka pracuje w szkole.|My daughter works in a school.##My daughter works at a school.|she + s
Mój syn mieszka w Londynie.|My son lives in London.|he + s
Mówię trochę po angielsku.|I speak a little English.|a little
Uczę się angielskiego.|I learn English.##I am learning English.|
Rozumiem cię.|I understand you.|
Ona lubi kwiaty.|She likes flowers.|likes
Mój mąż czyta książkę.|My husband reads a book.##My husband is reading a book.|
Umiem czytać i pisać.|I can read and write.|can
Myślę, że on jest miły.|I think he is nice.##I think that he is nice.##I think he is kind.|I think
`);
addSet('u10',`
Co to jest?|What is this?##What is that?|
Kto to jest?|Who is that?##Who is this?|
Gdzie mieszkasz?|Where do you live?|where do you
Ile to kosztuje?|How much is it?##How much is this?##How much does it cost?|how much
Ile masz lat?|How old are you?|how old
Ile masz dzieci?|How many children do you have?##How many kids do you have?|how many
Dlaczego się uczysz angielskiego?|Why do you learn English?##Why are you learning English?|why
Kiedy pracujesz?|When do you work?|when
Herbata czy kawa?|Tea or coffee?|or
To jest dla ciebie.|This is for you.##It is for you.|for
Kawa bez mleka, proszę.|Coffee without milk, please.##A coffee without milk, please.|without
Jestem w domu.|I am at home.##I am home.|at home
Czy masz dzieci?|Do you have children?##Do you have any children?##Do you have kids?|Do you...?
Te klucze są moje.|These keys are mine.##These are my keys.|these
`);
addSet('u4',`
Mamy mały ogród.|We have a small garden.##We have a small yard.|
W pokoju jest łóżko.|There is a bed in the room.|there is
W domu są trzy pokoje.|There are three rooms in the house.##The house has three rooms.|there are
Kuchnia jest obok łazienki.|The kitchen is next to the bathroom.|next to
Czy jest tu prysznic?|Is there a shower here?##Is there a shower?|Is there...?
Kot jest pod łóżkiem.|The cat is under the bed.|under
Proszę zamknąć drzwi.|Please close the door.##Close the door, please.|close
Mój dom ma dwie sypialnie.|My house has two bedrooms.##There are two bedrooms in my house.|has
Jest duże okno w kuchni.|There is a big window in the kitchen.##There is a large window in the kitchen.|there is
Czy jest tu lodówka?|Is there a fridge here?##Is there a fridge?|Is there...?
Lustro jest w łazience.|The mirror is in the bathroom.|
W ogrodzie są dwa drzewa.|There are two trees in the garden.|there are
`);
addSet('u4b',`
Mamy dwa koty.|We have two cats.|we have
Na stole są dwie filiżanki.|There are two cups on the table.|there are
Gdzie jest mój telefon?|Where is my phone?|
Telefon jest na stole.|The phone is on the table.|on the table
Potrzebuję czystego ręcznika.|I need a clean towel.|
Nie ma mydła.|There is no soap.##There isn't any soap.|there is no
Czy to jest twoja torba?|Is this your bag?##Is that your bag?|Is this...?
To są moje okulary.|These are my glasses.|these are
Ten nóż jest nowy.|This knife is new.|this
Tamten samochód jest stary.|That car is old.|that
Tamte książki są moje.|Those books are mine.##Those are my books.|those
Klucz jest w torbie.|The key is in the bag.|in the bag
Gdzie są moje klucze?|Where are my keys?|where are
`);
addSet('u5',`
Poproszę kawę z mlekiem.|A coffee with milk, please.##Coffee with milk, please.##I would like a coffee with milk, please.##I would like a coffee with milk.|
Potrzebuję chleba i mleka.|I need bread and milk.|need
Nie jem mięsa.|I don't eat meat.|don't
Bez cukru, dziękuję.|No sugar, thank you.##No sugar, thanks.##Without sugar, thank you.|
Lubię jabłka i truskawki.|I like apples and strawberries.|
Uwielbiam czekoladę.|I love chocolate.|love
On nie lubi cebuli.|He doesn't like onions.|doesn't like
Czy lubisz ser?|Do you like cheese?|Do you like...?
Lubimy polskie jedzenie.|We like Polish food.|
Kupuję owoce i warzywa.|I buy fruit and vegetables.##I buy fruits and vegetables.|
Lubię gotować.|I like cooking.##I like to cook.|like + ing
Potrzebujemy sześć jajek.|We need six eggs.|
`);
addSet('u5b',`
Jestem głodna.|I am hungry.|
Mój mąż gotuje obiad.|My husband cooks dinner.##My husband is cooking dinner.##My husband makes dinner.|he + s
Poproszę rachunek.|The check, please.##Can I have the check, please?##Could I have the check, please?|the check
Zupa jest pyszna.|The soup is delicious.|
Jem śniadanie o siódmej.|I have breakfast at seven.##I eat breakfast at seven.|have breakfast
Chciałabym kawałek ciasta.|I would like a piece of cake.##I would like a slice of cake.|I would like
Czy mogę zobaczyć menu?|Can I see the menu?##Could I see the menu?##May I see the menu?|Can I...?
Co chciałabyś zjeść?|What would you like to eat?|would you like
Chce mi się pić.|I am thirsty.|I am ...
Chciałabym zupę i sałatkę.|I would like soup and a salad.##I would like the soup and a salad.##I would like the soup and the salad.|I would like
Czy chciałabyś trochę herbaty?|Would you like some tea?|Would you like...?
Kolacja jest gotowa.|Dinner is ready.|
Poproszę kieliszek wina.|A glass of wine, please.##Can I have a glass of wine, please?|a glass of
`);
addSet('u2b',`
Moje urodziny są w maju.|My birthday is in May.|in + miesiąc
W styczniu jest zimno.|It is cold in January.##In January it is cold.|
Mój ulubiony kolor to zielony.|My favorite color is green.##Green is my favorite color.|favorite
Mam dwie czerwone torby.|I have two red bags.|bags
Jakiego koloru jest twój samochód?|What color is your car?|what color
Drzwi są białe.|The door is white.|door = liczba pojedyncza
Mam troje dzieci.|I have three children.##I have three kids.|child, children
Kiedy są twoje urodziny?|When is your birthday?|
Te kwiaty są żółte.|These flowers are yellow.|
Wszystkiego najlepszego z okazji urodzin!|Happy birthday!|
Kot jest czarny, a pies jest brązowy.|The cat is black and the dog is brown.##The cat is black, but the dog is brown.|
Boże Narodzenie jest w grudniu.|Christmas is in December.|
`);
addSet('u6',`
Która jest godzina?|What time is it?|
Rano piję kawę.|In the morning I drink coffee.##I drink coffee in the morning.|in the morning
Jest wpół do siódmej.|It is half past six.##It is six thirty.|half past six
Jestem spóźniona.|I am late.|
W niedzielę mam czas.|I am free on Sunday.##On Sunday I am free.##I have time on Sunday.|on Sunday
Dzwonię do mamy co tydzień.|I call my mother every week.##I call my mom every week.|every week
Jest za kwadrans dziewiąta.|It is a quarter to nine.##It is quarter to nine.##It is eight forty-five.|a quarter to
Sklep otwiera się o ósmej.|The store opens at eight.|at + godzina
Wczoraj był poniedziałek.|Yesterday was Monday.|
W nocy jest cicho.|It is quiet at night.##At night it is quiet.|at night
Jestem teraz zajęta.|I am busy now.##I am busy right now.|
Do zobaczenia w przyszłym tygodniu.|See you next week.|next week
`);
addSet('u6b',`
Zawsze piję herbatę rano.|I always drink tea in the morning.##In the morning I always drink tea.|always przed czasownikiem
Nigdy nie jem mięsa.|I never eat meat.|never
Czasami gotuję wieczorem.|Sometimes I cook in the evening.##I sometimes cook in the evening.|
Pogoda jest dziś ładna.|The weather is nice today.##Today the weather is nice.|
Jest słonecznie i ciepło.|It is sunny and warm.|it is
W zimie jest zimno.|It is cold in winter.##It is cold in the winter.##In winter it is cold.##In the winter it is cold.|in winter
Weź parasol.|Take an umbrella.|
Latem jest gorąco.|It is hot in summer.##It is hot in the summer.##In summer it is hot.##In the summer it is hot.|in summer
Wiatr jest dziś silny.|The wind is strong today.##It is windy today.|
Lubię śnieg.|I like snow.##I like the snow.|
Często chodzimy do parku.|We often go to the park.##We often walk to the park.|often przed czasownikiem
Ona nigdy nie jest spóźniona.|She is never late.|never po is
Zwykle jemy obiad o drugiej.|We usually have lunch at two.##We usually eat lunch at two.##We usually have dinner at two.|usually
`);
addSet('u7b',`
Rano wstaję o szóstej.|In the morning I get up at six.##I get up at six in the morning.|get up
Kończę pracę o piątej.|I finish work at five.|
Zwykle śpię osiem godzin.|I usually sleep eight hours.##I usually sleep for eight hours.|
Nie pracuję w sobotę.|I don't work on Saturday.##I don't work on Saturdays.|don't
Mój syn nie mieszka w domu.|My son doesn't live at home.|doesn't
Czy on mówi po angielsku?|Does he speak English?|Does he...?
O której zaczynasz pracę?|What time do you start work?##When do you start work?##What time do you start working?|what time do you
Pomóż mi, proszę.|Help me, please.##Please help me.|
Ona nie je ryb.|She doesn't eat fish.|doesn't + eat
W sobotę sprzątam dom.|I clean the house on Saturday.##On Saturday I clean the house.##I clean the house on Saturdays.|
Znam go dobrze.|I know him well.|him = go, jego
Wieczorem oglądamy telewizję.|We watch TV in the evening.##In the evening we watch TV.##We watch television in the evening.|
Proszę usiąść.|Please sit down.##Sit down, please.##Please take a seat.|
Płacę kartą.|I pay with a card.##I pay by card.|
`);
addSet('u8',`
Ten dom jest bardzo duży.|This house is very big.##This house is very large.|very
Ta herbata jest za gorąca.|This tea is too hot.|too
Moja torba jest ciężka.|My bag is heavy.|
Dlaczego jesteś smutna?|Why are you sad?|why
Jestem dziś bardzo zmęczona.|I am very tired today.##Today I am very tired.|
Mamy nowy samochód.|We have a new car.|new car
To jest piękny ogród.|This is a beautiful garden.##It is a beautiful garden.|
Ten pokój jest większy niż mój.|This room is bigger than mine.##This room is bigger than my room.|bigger than
Mój syn jest wyższy ode mnie.|My son is taller than me.##My son is taller than I am.|taller than
To słowo jest trudne.|This word is difficult.##This word is hard.|
Szklanka jest pusta.|The glass is empty.|
To jest najlepsza zupa.|This is the best soup.##It is the best soup.|the best
Kawa jest tańsza niż wino.|Coffee is cheaper than wine.|cheaper than
`);
addSet('u9',`
Gdzie jest przystanek?|Where is the bus stop?|
Skręć w lewo na rogu.|Turn left at the corner.##Turn left on the corner.|turn
Idź prosto.|Go straight ahead.##Go straight.|
Bank jest obok poczty.|The bank is next to the post office.|next to
Apteka jest naprzeciwko kościoła.|The pharmacy is across from the church.##The pharmacy is opposite the church.|across from
Dworzec jest daleko stąd.|The station is far from here.|far from
Poproszę jeden bilet.|One ticket, please.##I would like one ticket, please.##A ticket, please.|
Który autobus jedzie do centrum?|Which bus goes to the center?##Which bus goes downtown?|which
Codziennie chodzę do sklepu.|I go to the store every day.##Every day I go to the store.|go to
Potrzebuję taksówki.|I need a taxi.##I need a cab.|
Chodźmy do parku.|Let's go to the park.|Let's
Nie skręcaj tutaj.|Don't turn here.|Don't
Samochód jest za domem.|The car is behind the house.|behind
Kiedy odjeżdża pociąg?|When does the train leave?##What time does the train leave?|
`);
addSet('u11',`
Chciałabym kupić ten płaszcz.|I would like to buy this coat.|would like
Czy mogę go przymierzyć?|Can I try it on?##Could I try it on?|try on
Jaki to rozmiar?|What size is it?##What size is this?|
Czy macie to w innym kolorze?|Do you have this in another color?##Do you have it in a different color?##Do you have this in a different color?##Do you have it in another color?|another = inny
Czy mogę zapłacić kartą?|Can I pay by card?##Can I pay with a card?##Could I pay by card?|by card
Poproszę paragon.|Can I have a receipt, please?##A receipt, please.##The receipt, please.##Could I have a receipt, please?|
Potrzebuję trochę cukru i dwa jajka.|I need some sugar and two eggs.|some
Nie mam pieniędzy.|I don't have any money.##I have no money.|any
Nie mam dużo czasu.|I don't have much time.##I don't have a lot of time.|much
Te spodnie są za długie.|These pants are too long.|these
Czy jest zniżka?|Is there a discount?|
Ta kurtka jest za droga.|This jacket is too expensive.|
Chcę zwrócić te buty.|I want to return these shoes.##I would like to return these shoes.|return
`);
addSet('u12',`
Boli mnie głowa.|I have a headache.##My head hurts.|
Boli mnie kolano.|My knee hurts.|hurts
Muszę iść do lekarza.|I have to see a doctor.##I need to see a doctor.##I must see a doctor.##I have to go to the doctor.##I need to go to the doctor.|have to
Powinnaś odpocząć.|You should rest.##You should get some rest.|should
Nie wolno tu parkować.|You can't park here.##You must not park here.|
Mam gorączkę i kaszel.|I have a fever and a cough.|a fever
Jestem uczulona na orzechy.|I am allergic to nuts.|allergic to
Mam wizytę o dziesiątej.|I have an appointment at ten.|appointment
Czuję się dziś lepiej.|I feel better today.##I am feeling better today.##Today I feel better.|
Ona musi brać lekarstwo.|She has to take medicine.##She has to take the medicine.##She must take medicine.##She needs to take medicine.|has to
Umyj ręce.|Wash your hands.|
Nie musisz czekać.|You don't have to wait.##You don't need to wait.|don't have to
`);
addSet('u13',`
Teraz robię obiad.|I am cooking dinner now.##I am making dinner now.##Now I am making dinner.##Now I am cooking dinner.|am + ing
Moja córka teraz pracuje.|My daughter is working now.##My daughter is working right now.|is + ing
Co robisz?|What are you doing?|
Mam dużo pracy.|I have a lot of work.##I have lots of work.|a lot of
Zwykle chodzę do pracy pieszo, ale dziś jadę autobusem.|I usually walk to work, but today I am taking the bus.##Usually I walk to work, but today I am taking the bus.|zwykle: walk, dziś: am taking
Pracuję w biurze.|I work in an office.|an office
Ona nie śpi, ona czyta.|She is not sleeping, she is reading.##She isn't sleeping, she is reading.|is + ing
Jutro mam egzamin.|I have an exam tomorrow.##Tomorrow I have an exam.|
Co robisz w weekend?|What do you do on the weekend?##What are you doing this weekend?##What do you do on weekends?|
Moje hobby to gotowanie.|My hobby is cooking.|
Dzieci bawią się w ogrodzie.|The children are playing in the garden.##The kids are playing in the garden.##Children are playing in the garden.|are + ing
Jestem na urlopie.|I am on vacation.|on vacation
`);
addSet('u14',`
Wczoraj byłam w sklepie.|Yesterday I was at the store.##I was at the store yesterday.##Yesterday I was in the store.##I was in the store yesterday.|was
W zeszłym tygodniu odwiedziłam córkę.|Last week I visited my daughter.##I visited my daughter last week.|visited
Byliśmy zmęczeni.|We were tired.|were
Czekaliśmy godzinę.|We waited for an hour.##We waited an hour.|waited
Czy wczoraj pracowałaś?|Did you work yesterday?|Did you...?
Nie pracowałam w piątek.|I didn't work on Friday.|didn't + work
Mój samolot odlatuje o dziewiątej.|My plane leaves at nine.##My flight leaves at nine.|
Mam rezerwację na nazwisko Kowalska.|I have a reservation under the name Kowalska.##I have a reservation under Kowalska.##I have a reservation in the name of Kowalska.|under the name
Chciałabym pokój z widokiem.|I would like a room with a view.|
O której jest śniadanie?|What time is breakfast?##When is breakfast?|
Czy śniadanie jest w cenie?|Is breakfast included?|
Gdzie jest moja walizka?|Where is my suitcase?|
Hotel był blisko plaży.|The hotel was near the beach.##The hotel was close to the beach.|was
`);
addSet('u15',`
Wczoraj poszłam do lekarza.|Yesterday I went to the doctor.##I went to the doctor yesterday.|went
Kupiłam nowe buty.|I bought new shoes.##I bought some new shoes.|bought
Zjedliśmy obiad o drugiej.|We had lunch at two.##We ate lunch at two.|had
Nie widziałam go wczoraj.|I didn't see him yesterday.|didn't + see
Gdzie pojechaliście na wakacje?|Where did you go on vacation?|did you go
Podróż trwała trzy godziny.|The trip took three hours.##The journey took three hours.|took
Zgubiłam paszport.|I lost my passport.|lost
Zrobiłam zdjęcie gór.|I took a photo of the mountains.##I took a picture of the mountains.|took
Włącz światło, proszę.|Turn on the light, please.##Please turn on the light.##Turn the light on, please.|turn on
Zapomniałam twojego imienia.|I forgot your name.|forgot
Nie mogę znaleźć okularów.|I can't find my glasses.|find
Spotkałam ją w parku.|I met her in the park.|met
Szukam kluczy.|I am looking for my keys.##I am looking for the keys.|looking for
Ona przyniosła ciasto.|She brought a cake.##She brought some cake.##She brought cake.|brought
`);
addSet('u16',`
Jestem dumna z córki.|I am proud of my daughter.|proud of
Boję się psów.|I am afraid of dogs.##I am scared of dogs.|afraid of
Ona jest podobna do swojej mamy.|She looks like her mother.##She looks like her mom.|looks like
Dlaczego jesteś zła?|Why are you angry?##Why are you mad?|
Nasza sąsiadka jest bardzo miła.|Our neighbor is very kind.##Our neighbor is very nice.|
To jest najlepszy hotel w mieście.|This is the best hotel in town.##This is the best hotel in the city.|the best
Mój wnuk jest wyższy od mojej córki.|My grandson is taller than my daughter.|taller than
Herbata nie jest wystarczająco gorąca.|The tea is not hot enough.##The tea isn't hot enough.|hot enough
Mamy wystarczająco dużo czasu.|We have enough time.|enough time
On jest za młody.|He is too young.|too
Ona ma długie włosy i niebieskie oczy.|She has long hair and blue eyes.|hair bez -s
Czuję się dziś samotna.|I feel lonely today.##I am feeling lonely today.##Today I feel lonely.|
Śmialiśmy się cały wieczór.|We laughed all evening.##We laughed the whole evening.|laughed
`);
addSet('u17',`
Moim zdaniem to dobry pomysł.|In my opinion, it is a good idea.##I think it is a good idea.##In my opinion, that is a good idea.|in my opinion
Nie zgadzam się z tobą.|I don't agree with you.##I disagree with you.|
Jutro odwiedzę córkę.|I am going to visit my daughter tomorrow.##Tomorrow I am going to visit my daughter.##Tomorrow I will visit my daughter.##I will visit my daughter tomorrow.|will / going to
W przyszłym roku pojedziemy do Anglii.|Next year we will go to England.##We will go to England next year.##Next year we are going to England.##We are going to England next year.##Next year we are going to go to England.|
Jutro będzie padać.|It will rain tomorrow.##It is going to rain tomorrow.##Tomorrow it will rain.|will
Chyba będzie padać.|I think it will rain.##It will probably rain.##I think it is going to rain.|
Nie będę późno.|I won't be late.|won't
Mam nadzieję, że wkrótce się spotkamy.|I hope we meet soon.##I hope we will meet soon.##I hope to see you soon.|
Wolę herbatę niż kawę.|I prefer tea to coffee.|prefer ... to
To zależy od pogody.|It depends on the weather.##That depends on the weather.|depends on
Tęsknię za rodziną.|I miss my family.|miss
Dziękuję, że mi pomogłaś.|Thank you for helping me.##Thanks for helping me.|for + ing
Możesz mi to wyjaśnić?|Can you explain this to me?##Can you explain it to me?##Could you explain this to me?##Could you explain it to me?|explain ... to me
`);
addSet('u18',`
Czy mogłabyś mówić wolniej?|Could you speak more slowly?##Could you speak slower?##Could you speak more slowly, please?|could
Mogę zadzwonić do ciebie jutro?|Can I call you tomorrow?|
Byłam w Londynie trzy razy.|I have been to London three times.|have been
Mieszkam tu od dziesięciu lat.|I have lived here for ten years.##I have been living here for ten years.|for
Pracuję tu od roku.|I have worked here for a year.##I have been working here for a year.|for
Uczę się angielskiego od września.|I have been learning English since September.##I have learned English since September.|since
Jeszcze nie skończyłam.|I haven't finished yet.##I am not finished yet.|yet
Zapomniałam hasła.|I forgot my password.##I forgot the password.##I have forgotten my password.|
Oddzwonię później.|I will call back later.##I will call you back later.|call back
Czy kiedyś jadłaś sushi?|Have you ever eaten sushi?##Have you ever had sushi?##Have you ever tried sushi?|ever
Wyślij mi wiadomość.|Send me a message.##Text me.|
Nie ma zasięgu.|There is no signal.##There isn't any signal.|
Czy już zadzwoniłaś do lekarza?|Have you called the doctor yet?##Did you call the doctor?##Have you already called the doctor?|yet
`);
addSet('u19',`
Jeśli będzie padać, zostanę w domu.|If it rains, I will stay home.##If it rains, I will stay at home.##I will stay home if it rains.##I will stay at home if it rains.|if + present, will
Gdybym miała więcej czasu, uczyłabym się codziennie.|If I had more time, I would study every day.##If I had more time, I would learn every day.|if + past, would
Gdybym była bogata, podróżowałabym.|If I were rich, I would travel.##If I was rich, I would travel.|if I were
Już zjadłam.|I have already eaten.##I already ate.|already
Chociaż jest późno, nie jestem zmęczona.|Although it is late, I am not tired.##Even though it is late, I am not tired.|although
Nie mogę przyjść, ponieważ jestem chora.|I can't come because I am sick.|because
Chcę poprawić swój angielski, żeby więcej podróżować.|I want to improve my English to travel more.##I want to improve my English so I can travel more.##I want to improve my English so that I can travel more.|to = żeby
Było późno, więc poszłam do domu.|It was late, so I went home.|so
Zadzwoń do mnie po kolacji.|Call me after dinner.|after
Nie wiem, czy mam czas.|I don't know if I have time.##I don't know whether I have time.|if
Zostaliśmy w domu z powodu pogody.|We stayed home because of the weather.##We stayed at home because of the weather.|because of
Oczywiście, mogę ci pomóc.|Of course I can help you.|of course
Przepraszam za spóźnienie.|Sorry I am late.##I am sorry I am late.##Sorry for being late.##I am sorry for being late.|
Umyj ręce przed obiadem.|Wash your hands before dinner.##Wash your hands before lunch.|before
`);
addSet('u20',`
Urodziłam się w małej wsi.|I was born in a small village.|was born
Kiedyś mieszkałam na wsi.|I used to live in a village.##I used to live in the country.|used to
Dorastałam w Krakowie.|I grew up in Krakow.|grew up
Gotowałam obiad, kiedy zadzwoniła.|I was cooking dinner when she called.##I was making dinner when she called.##I was cooking dinner when she phoned.|was + ing
Kiedyś chodziliśmy do szkoły pieszo.|We used to walk to school.|used to
Co robiłaś wczoraj o szóstej?|What were you doing yesterday at six?##What were you doing at six yesterday?|were + ing
Nagle zaczęło padać.|Suddenly it started to rain.##Suddenly it started raining.|suddenly
Przeprowadziliśmy się tu dziesięć lat temu.|We moved here ten years ago.|ago
Co się stało?|What happened?|
Kiedyś nie lubiłam kawy.|I didn't use to like coffee.|didn't use to
Mój syn został lekarzem.|My son became a doctor.|became
Mam dobre wspomnienia.|I have good memories.|
Oni spali, kiedy wróciłam do domu.|They were sleeping when I came home.##They were sleeping when I got home.##They were asleep when I came home.|were + ing
`);
addSet('u21',`
Muszę wypełnić ten formularz.|I have to fill out this form.##I need to fill out this form.##I must fill out this form.##I have to fill in this form.|fill out
Gdzie mam podpisać?|Where should I sign?##Where do I sign?##Where do I have to sign?|
Paczka została wysłana wczoraj.|The package was sent yesterday.|was sent
Paczka zostanie dostarczona jutro.|The package will be delivered tomorrow.##The package will be delivered tomorrow morning.|will be + forma trzecia
Ten dom został zbudowany w 1950 roku.|This house was built in 1950.|was built
Mój telefon jest zepsuty.|My phone is broken.|
Mówi się tu po angielsku.|English is spoken here.|is spoken
Chciałabym odwołać wizytę.|I would like to cancel my appointment.##I would like to cancel the appointment.|cancel
Czy mogę dostać zwrot pieniędzy?|Can I get a refund?##Can I have a refund?##Could I get a refund?|refund
Zapłaciłam rachunek.|I paid the bill.|
Czy ten pokój jest dostępny?|Is this room available?|available
Ten ser jest robiony w Polsce.|This cheese is made in Poland.|is made
`);
addSet('u22',`
Kobieta, która dzwoniła, to moja siostra.|The woman who called is my sister.##The woman that called is my sister.|who
To jest dom, w którym dorastałam.|This is the house where I grew up.##This is the house I grew up in.|where
Znamy się od lat.|We have known each other for years.|each other
Ufam ci.|I trust you.|
Dobrze dogaduję się z sąsiadami.|I get along with my neighbors.##I get along well with my neighbors.|get along with
To jest książka, którą lubię.|This is the book that I like.##This is the book I like.##This is a book that I like.|that
Chcę przeprosić.|I want to apologize.##I would like to apologize.|
Mamy dużo wspólnego.|We have a lot in common.|in common
Obiecuję, że zadzwonię.|I promise to call.##I promise that I will call.##I promise I will call.|
Mam przyjaciółkę, która mieszka w Londynie.|I have a friend who lives in London.##I have a friend that lives in London.|who
Pomagamy sobie nawzajem.|We help each other.|each other
Ona jest bardzo pewna siebie.|She is very confident.|
`);
addSet('u23',`
Powiedziała, że jest zmęczona.|She said that she was tired.##She said she was tired.|said that + was
Powiedział, że zadzwoni.|He said that he would call.##He said he would call.|would
Powiedziała mi, że mieszka w Krakowie.|She told me that she lived in Krakow.##She told me she lived in Krakow.##She told me that she lives in Krakow.|told me
Powinniśmy chronić przyrodę.|We should protect nature.|
Lubię spacerować po lesie.|I like walking in the forest.##I like to walk in the forest.|
Przeczytałam to w gazecie.|I read it in the newspaper.##I read it in a newspaper.|
Czy to prawda?|Is it true?##Is that true?|
Wczoraj była duża burza.|There was a big storm yesterday.##Yesterday there was a big storm.|there was
Powinnaś oszczędzać prąd.|You should save electricity.|
Powiedzieli, że mogą nam pomóc.|They said that they could help us.##They said they could help us.|could
Powietrze jest tu czyste.|The air is clean here.##The air here is clean.|
Według wiadomości jutro będzie padać.|According to the news, it will rain tomorrow.##According to the news, it is going to rain tomorrow.|according to
`);
addSet('u24',`
Lubię rozmawiać z ludźmi.|I enjoy talking to people.##I like talking to people.##I like to talk to people.##I enjoy talking with people.|enjoy + ing
Nie poddawaj się!|Don't give up!|
Co znaczy to słowo?|What does this word mean?|what does ... mean
Robię postępy.|I am making progress.|make progress
Postanowiłam uczyć się angielskiego.|I decided to learn English.##I have decided to learn English.|decide to
Cieszę się na spotkanie z tobą.|I look forward to seeing you.##I am looking forward to seeing you.##I am looking forward to meeting you.|look forward to + ing
Unikam jedzenia późno wieczorem.|I avoid eating late in the evening.##I avoid eating late at night.##I avoid eating late.|avoid + ing
Jestem przyzwyczajona do wczesnego wstawania.|I am used to getting up early.##I am used to waking up early.|used to + ing
Wydaje się, że masz rację.|It seems that you are right.##It seems you are right.##It seems like you are right.|it seems
Rozumiem twój punkt widzenia.|I understand your point of view.|
Z drugiej strony jest tanie.|On the other hand, it is cheap.|
Jak wymawiasz to słowo?|How do you pronounce this word?|
Bałam się robić błędy.|I was afraid of making mistakes.##I was afraid to make mistakes.##I was scared of making mistakes.|afraid of + ing
`);
