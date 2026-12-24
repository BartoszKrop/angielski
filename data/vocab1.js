// Słówka poziomami: vocab1 = A0, vocab2 = A1, vocab3 = A2, vocab4 = B1. Kolejność w talii = kolejność nauki.
// Format linii: angielski~formy nieregularne|polski|przykład z [luką]|tłumaczenie przykładu|wymowa po polsku
window.VOCAB = window.VOCAB || [];
const addDeck = (id, name, icon, text) => VOCAB.push({id, name, icon, text});

addDeck('a0','Pierwsze słowa','A0',`
hello|cześć, dzień dobry|[Hello], my name is Anna.|Dzień dobry, mam na imię Anna.|heloł
hi|cześć (swobodnie)|[Hi]! How are you?|Cześć! Jak się masz?|haj
goodbye|do widzenia|[Goodbye], see you tomorrow.|Do widzenia, do zobaczenia jutro.|gudbaj
bye|pa, cześć (na pożegnanie)|[Bye], see you soon!|Pa, do zobaczenia wkrótce!|baj
good morning|dzień dobry (rano)|[Good morning], Tom!|Dzień dobry, Tom!|gud mornyn
good evening|dobry wieczór|[Good evening], everyone.|Dobry wieczór wszystkim.|gud iwnyn
good night|dobranoc|[Good night], sleep well.|Dobranoc, śpij dobrze.|gud najt
please|proszę|Water, [please].|Wodę, proszę.|pliz
thank you|dziękuję|[Thank you] very much.|Dziękuję bardzo.|thenk ju
thanks|dzięki|[Thanks] for your help.|Dzięki za pomoc.|thenks
you're welcome|proszę bardzo (odpowiedź na „dziękuję”)|Thank you! [You're welcome].|Dziękuję! Proszę bardzo.|jor łelkam
sorry|przepraszam, przykro mi|I am [sorry].|Przepraszam.|sori
excuse me|przepraszam (zwrócenie uwagi)|[Excuse me], where is the restroom?|Przepraszam, gdzie jest toaleta?|ekskjuz mi
yes|tak|[Yes], I can.|Tak, mogę.|jes
no|nie|[No], thank you.|Nie, dziękuję.|noł
OK|dobrze, w porządku|It is [OK].|W porządku.|ołkej
welcome|witaj, witamy|[Welcome] to my home.|Witaj w moim domu.|łelkam
How are you?|Jak się masz?|[How are you] today?|Jak się dziś masz?|hau ar ju
I'm fine|mam się dobrze|[I'm fine], thank you.|Mam się dobrze, dziękuję.|ajm fajn
my name is|mam na imię|Hello, [my name is] Maria.|Cześć, mam na imię Maria.|maj nejm yz
nice to meet you|miło cię poznać|[Nice to meet you], Anna.|Miło cię poznać, Anna.|najs tu mit ju
I don't understand|nie rozumiem|Sorry, [I don't understand].|Przepraszam, nie rozumiem.|aj dont anderstend
Pardon?|słucham? (proszę powtórzyć)|[Pardon]? Can you repeat?|Słucham? Możesz powtórzyć?|pardn
slowly|powoli|Please speak [slowly].|Proszę mówić powoli.|slołli
again|jeszcze raz|Say it [again], please.|Powiedz to jeszcze raz, proszę.|agen
I know|wiem|Yes, [I know].|Tak, wiem.|aj noł
I don't know|nie wiem|[I don't know] this word.|Nie znam tego słowa.|aj dont noł
help|pomoc, pomagać|I need [help].|Potrzebuję pomocy.|help
Mr.|pan (przed nazwiskiem)|Good morning, [Mr.] Brown.|Dzień dobry, panie Brown.|mister
Mrs.|pani (przed nazwiskiem)|This is [Mrs.] Smith.|To jest pani Smith.|mysyz
restroom|toaleta|Where is the [restroom]?|Gdzie jest toaleta?|restrum
water|woda|A glass of [water], please.|Szklanka wody, proszę.|łoter
`);

addDeck('liczby','Liczby i dni tygodnia','A0',`
zero|zero|My phone number has a [zero].|W moim numerze telefonu jest zero.|ziroł
one|jeden|I have [one] daughter.|Mam jedną córkę.|łan
two|dwa|We have [two] cats.|Mamy dwa koty.|tu
three|trzy|There are [three] chairs.|Są trzy krzesła.|thri
four|cztery|I have [four] grandchildren.|Mam czworo wnuków.|for
five|pięć|It is [five] o'clock.|Jest piąta.|fajw
six|sześć|I get up at [six].|Wstaję o szóstej.|syks
seven|siedem|We eat at [seven].|Jemy o siódmej.|sewn
eight|osiem|The store opens at [eight].|Sklep otwiera się o ósmej.|ejt
nine|dziewięć|The bus comes at [nine].|Autobus przyjeżdża o dziewiątej.|najn
ten|dziesięć|I have [ten] minutes.|Mam dziesięć minut.|ten
eleven|jedenaście|He is [eleven] years old.|On ma jedenaście lat.|ilewn
twelve|dwanaście|There are [twelve] eggs in the box.|W pudełku jest dwanaście jajek.|tłelw
thirteen|trzynaście|The girl is [thirteen].|Dziewczynka ma trzynaście lat.|thertin
fourteen|czternaście|Two weeks is [fourteen] days.|Dwa tygodnie to czternaście dni.|fortin
fifteen|piętnaście|It costs [fifteen] dollars.|To kosztuje piętnaście dolarów.|fyftin
sixteen|szesnaście|My room is number [sixteen].|Mój pokój ma numer szesnaście.|sykstin
seventeen|siedemnaście|He is [seventeen] years old.|On ma siedemnaście lat.|sewntin
eighteen|osiemnaście|My daughter is [eighteen].|Moja córka ma osiemnaście lat.|ejtin
nineteen|dziewiętnaście|I have [nineteen] books.|Mam dziewiętnaście książek.|najntin
twenty|dwadzieścia|I have [twenty] dollars.|Mam dwadzieścia dolarów.|tłenti
thirty|trzydzieści|She is [thirty] years old.|Ona ma trzydzieści lat.|therti
forty|czterdzieści|My husband is [forty].|Mój mąż ma czterdzieści lat.|forti
fifty|pięćdziesiąt|My mother is [fifty] now.|Moja mama ma teraz pięćdziesiąt lat.|fifti
sixty|sześćdziesiąt|One hour is [sixty] minutes.|Godzina to sześćdziesiąt minut.|syksti
seventy|siedemdziesiąt|My father is [seventy].|Mój tata ma siedemdziesiąt lat.|sewnti
eighty|osiemdziesiąt|It costs [eighty] dollars.|To kosztuje osiemdziesiąt dolarów.|ejti
ninety|dziewięćdziesiąt|My grandmother is [ninety].|Moja babcia ma dziewięćdziesiąt lat.|najnti
hundred|sto|One [hundred] percent.|Sto procent.|handred
thousand|tysiąc|It costs a [thousand] dollars.|To kosztuje tysiąc dolarów.|thauzend
Monday|poniedziałek|I work on [Monday].|W poniedziałek pracuję.|mandej
Tuesday|wtorek|See you on [Tuesday].|Do zobaczenia we wtorek.|tuzdej
Wednesday|środa|[Wednesday] is market day.|Środa to dzień targowy.|łenzdej
Thursday|czwartek|The doctor's office is open on [Thursday].|Gabinet lekarski jest otwarty w czwartek.|thersdej
Friday|piątek|We eat fish on [Friday].|W piątek jemy rybę.|frajdej
Saturday|sobota|We rest on [Saturday].|W sobotę odpoczywamy.|saterdej
Sunday|niedziela|We visit family on [Sunday].|W niedzielę odwiedzamy rodzinę.|sandej
`);

addDeck('ja','O mnie i innych ludziach','A0',`
I|ja|[I] am from Poland.|Jestem z Polski.|aj
you|ty, wy, pan, pani|How are [you]?|Jak się masz?|ju
he|on|[He] is my husband.|On jest moim mężem.|hi
she|ona|[She] is my sister.|Ona jest moją siostrą.|szi
we|my|[We] live in Warsaw.|Mieszkamy w Warszawie.|łi
they|oni, one|[They] are my friends.|Oni są moimi przyjaciółmi.|dhej
my|mój, moja|This is [my] son.|To jest mój syn.|maj
your|twój, wasz, pański|What is [your] name?|Jak masz na imię?|jor
his|jego|This is [his] car.|To jest jego samochód.|hyz
her|jej, ją|What is [her] name?|Jak ona ma na imię?|her
our|nasz, nasza|This is [our] house.|To jest nasz dom.|auer
their|ich|[Their] son is five.|Ich syn ma pięć lat.|dher
name|imię|My [name] is Ewa.|Mam na imię Ewa.|nejm
friend~friends|przyjaciel, przyjaciółka|She is my best [friend].|Ona jest moją najlepszą przyjaciółką.|frend
neighbor|sąsiad, sąsiadka|My [neighbor] is nice.|Mój sąsiad jest miły.|nejbor
man~men|mężczyzna|That [man] is my uncle.|Ten mężczyzna to mój wujek.|men
woman~women|kobieta|That [woman] is my aunt.|Ta kobieta to moja ciocia.|łumen
people|ludzie|There are many [people] here.|Jest tu dużo ludzi.|pipl
boy|chłopiec|The [boy] plays outside.|Chłopiec bawi się na dworze.|boj
girl|dziewczynka|The [girl] reads a book.|Dziewczynka czyta książkę.|gerl
old|stary|My car is [old].|Mój samochód jest stary.|ołld
young|młody|My son is [young].|Mój syn jest młody.|jang
Poland|Polska|I am from [Poland].|Jestem z Polski.|połlend
Polish|polski, Polak, Polka|I speak [Polish].|Mówię po polsku.|połlysz
English|angielski|I learn [English] every day.|Codziennie uczę się angielskiego.|ynglysz
from|z, od|I am [from] Poland.|Jestem z Polski.|from
country~countries|kraj|My [country] is beautiful.|Mój kraj jest piękny.|kantri
`);

addDeck('rodzina','Rodzina','A0',`
family|rodzina|I love my [family].|Kocham swoją rodzinę.|femili
mother~mothers|matka, mama|My [mother] is kind.|Moja mama jest miła.|madher
father~fathers|ojciec, tata|My [father] is tall.|Mój tata jest wysoki.|fadher
parents|rodzice|My [parents] live here.|Moi rodzice tu mieszkają.|perents
sister~sisters|siostra|I have one [sister].|Mam jedną siostrę.|syster
brother~brothers|brat|My [brother] is a doctor.|Mój brat jest lekarzem.|bradher
son~sons|syn|My [son] lives in London.|Mój syn mieszka w Londynie.|san
daughter~daughters|córka|My [daughter] is a teacher.|Moja córka jest nauczycielką.|doter
child~children|dziecko|Every [child] needs love.|Każde dziecko potrzebuje miłości.|czajld
baby|niemowlę|The [baby] is asleep.|Niemowlę śpi.|bejbi
husband|mąż|My [husband] cooks well.|Mój mąż dobrze gotuje.|hazbend
wife~wives|żona|His [wife] is Anna.|Jego żona to Anna.|łajf
married|zamężna, żonaty|I am [married].|Jestem mężatką.|meryd
single|stanu wolnego, bez pary|My brother is [single].|Mój brat jest stanu wolnego.|syngl
grandmother|babcia|I am a [grandmother].|Jestem babcią.|grendmadher
grandfather|dziadek|My [grandfather] was a farmer.|Mój dziadek był rolnikiem.|grendfadher
grandson|wnuk|My [grandson] is five.|Mój wnuk ma pięć lat.|grendsan
granddaughter|wnuczka|My [granddaughter] sings.|Moja wnuczka śpiewa.|grenddoter
aunt|ciocia|My [aunt] lives in Poland.|Moja ciocia mieszka w Polsce.|ant
uncle|wujek|My [uncle] is funny.|Mój wujek jest zabawny.|ankl
`);

addDeck('cz1','Najważniejsze czasowniki','A0',`
be~am/is/are, was/were, been|być|I want to [be] happy.|Chcę być szczęśliwa.|bi
have~has, had, had|mieć|I [have] two sons.|Mam dwóch synów.|hew
want|chcieć|I [want] some tea.|Chcę trochę herbaty.|łont
like|lubić|I [like] flowers.|Lubię kwiaty.|lajk
need|potrzebować|I [need] help.|Potrzebuję pomocy.|nid
love|kochać|I [love] my family.|Kocham swoją rodzinę.|law
go~went, gone|iść, jechać|I [go] to the store every day.|Codziennie chodzę do sklepu.|goł
come~came, come|przychodzić|Please [come] in.|Proszę wejść.|kam
live|mieszkać, żyć|Where do you [live]?|Gdzie mieszkasz?|lyw
work|pracować, praca|I [work] in a store.|Pracuję w sklepie.|łerk
do~does, did, done|robić|What do you [do]?|Czym się zajmujesz?|du
speak~spoke, spoken|mówić|I [speak] a little English.|Mówię trochę po angielsku.|spik
understand~understood, understood|rozumieć|I [understand] you.|Rozumiem cię.|anderstend
know~knew, known|znać, wiedzieć|I [know] him well.|Dobrze go znam.|noł
can|móc, umieć|I [can] swim.|Umiem pływać.|ken
think~thought, thought|myśleć|I [think] it is good.|Myślę, że to dobre.|thynk
say~said, said|powiedzieć|What did you [say]?|Co powiedziałeś?|sej
learn|uczyć się|I [learn] new words every day.|Codziennie uczę się nowych słów.|lern
read~read, read|czytać|I [read] the news.|Czytam wiadomości.|rid
write~wrote, written|pisać|I [write] letters to my son.|Piszę listy do syna.|rajt
see~saw, seen|widzieć|I [see] a bird.|Widzę ptaka.|si
look|patrzeć, wyglądać|[Look] at this!|Spójrz na to!|luk
listen|słuchać|I [listen] to music.|Słucham muzyki.|lysn
ask|pytać, prosić|Can I [ask] a question?|Mogę zadać pytanie?|ask
buy~bought, bought|kupować|I [buy] bread every day.|Codziennie kupuję chleb.|baj
wait|czekać|Please [wait] here.|Proszę tu poczekać.|łejt
`);
