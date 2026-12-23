// Format linii: angielski~formy nieregularne|polski|przykład z [luką]|tłumaczenie przykładu|wymowa po polsku
// (pola w kodzie nazywają się de/pl/ex/expl/pron; "de" oznacza tu słowo angielskie)
window.VOCAB = window.VOCAB || [];
const addDeck = (id, name, icon, text) => VOCAB.push({id, name, icon, text});

addDeck('a0','Pierwsze słowa','A0',`
hello|cześć, dzień dobry|[Hello], my name is Anna.|Dzień dobry, mam na imię Anna.|heloł
hi|cześć (swobodnie)|[Hi]! How are you?|Cześć! Jak się masz?|haj
goodbye|do widzenia|[Goodbye], see you tomorrow.|Do widzenia, do zobaczenia jutro.|gudbaj
good morning|dzień dobry (rano)|[Good morning], Tom!|Dzień dobry, Tom!|gud mornyn
good evening|dobry wieczór|[Good evening], everyone.|Dobry wieczór wszystkim.|gud iwnyn
good night|dobranoc|[Good night], sleep well.|Dobranoc, śpij dobrze.|gud najt
please|proszę|Water, [please].|Wodę, proszę.|pliz
thank you|dziękuję|[Thank you] very much.|Dziękuję bardzo.|thenk ju
thanks|dzięki|[Thanks] for your help.|Dzięki za pomoc.|thenks
sorry|przepraszam, przykro mi|I am [sorry].|Przepraszam.|sori
excuse me|przepraszam (zwrócenie uwagi)|[Excuse me], where is the restroom?|Przepraszam, gdzie jest toaleta?|ekskjuz mi
yes|tak|[Yes], I can.|Tak, mogę.|jes
no|nie|[No], thank you.|Nie, dziękuję.|noł
OK|dobrze, w porządku|It is [OK].|W porządku.|ołkej
welcome|witaj, proszę bardzo|[Welcome] to my home.|Witaj w moim domu.|łelkam
How are you?|Jak się masz?|[How are you] today?|Jak się dziś masz?|hau ar ju
I'm fine|mam się dobrze|[I'm fine], thank you.|Mam się dobrze, dziękuję.|ajm fajn
my name is|mam na imię|Hello, [my name is] Maria.|Cześć, mam na imię Maria.|maj nejm yz
nice to meet you|miło cię poznać|[Nice to meet you], Anna.|Miło cię poznać, Anna.|najs tu mit ju
I don't understand|nie rozumiem|Sorry, [I don't understand].|Przepraszam, nie rozumiem.|aj dont anderstend
Pardon?|słucham? (proszę powtórzyć)|[Pardon]? Can you repeat?|Słucham? Możesz powtórzyć?|pardn
slowly|powoli|Please speak [slowly].|Proszę mówić powoli.|slołli
again|jeszcze raz|Say it [again], please.|Powiedz to jeszcze raz, proszę.|egen
I know|wiem|Yes, [I know].|Tak, wiem.|aj noł
I don't know|nie wiem|[I don't know] this word.|Nie znam tego słowa.|aj dont noł
help|pomoc, pomagać|I need [help].|Potrzebuję pomocy.|help
Mr|pan (przed nazwiskiem)|Good morning, [Mr] Brown.|Dzień dobry, panie Brown.|mister
Mrs|pani (przed nazwiskiem)|This is [Mrs] Smith.|To jest pani Smith.|mysys
restroom|toaleta|Where is the [restroom]?|Gdzie jest toaleta?|restrum
water|woda|A glass of [water], please.|Szklanka wody, proszę.|łoter
`);

addDeck('liczby','Liczby, dni, miesiące, kolory','A0',`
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
fifteen|piętnaście|It costs [fifteen] dollars.|To kosztuje piętnaście dolarów.|fyftin
twenty|dwadzieścia|I have [twenty] dollars.|Mam dwadzieścia dolarów.|tłenti
thirty|trzydzieści|She is [thirty] years old.|Ona ma trzydzieści lat.|therti
fifty|pięćdziesiąt|My mother is [fifty] now.|Moja mama ma teraz pięćdziesiąt lat.|fifti
hundred|sto|One [hundred] percent.|Sto procent.|handred
thousand|tysiąc|It costs a [thousand] dollars.|To kosztuje tysiąc dolarów.|thauzend
Monday|poniedziałek|I work on [Monday].|W poniedziałek pracuję.|mandej
Tuesday|wtorek|See you on [Tuesday].|Do zobaczenia we wtorek.|tuzdej
Wednesday|środa|[Wednesday] is market day.|Środa to dzień targowy.|łenzdej
Thursday|czwartek|The doctor's office is open on [Thursday].|Gabinet lekarski jest otwarty w czwartek.|thersdej
Friday|piątek|We eat fish on [Friday].|W piątek jemy rybę.|frajdej
Saturday|sobota|We rest on [Saturday].|W sobotę odpoczywamy.|saturdej
Sunday|niedziela|We visit family on [Sunday].|W niedzielę odwiedzamy rodzinę.|sandej
January|styczeń|It is cold in [January].|W styczniu jest zimno.|dżenjueri
February|luty|[February] is short.|Luty jest krótki.|februeri
March|marzec|Spring starts in [March].|Wiosna zaczyna się w marcu.|marcz
April|kwiecień|[April] is rainy.|Kwiecień jest deszczowy.|ejpryl
May|maj|My birthday is in [May].|Moje urodziny są w maju.|mej
June|czerwiec|We often travel in [June].|W czerwcu często podróżujemy.|dżun
July|lipiec|[July] is hot.|Lipiec jest upalny.|dżulaj
August|sierpień|We go to the beach in [August].|W sierpniu jeździmy na plażę.|ogust
September|wrzesień|School starts in [September].|Szkoła zaczyna się we wrześniu.|september
October|październik|[October] is golden.|Październik jest złoty.|oktołber
November|listopad|[November] is gray.|Listopad jest szary.|nołwember
December|grudzień|Christmas is in [December].|Boże Narodzenie jest w grudniu.|dysember
red|czerwony|I like the [red] dress.|Lubię czerwoną sukienkę.|red
blue|niebieski|The sky is [blue].|Niebo jest niebieskie.|blu
green|zielony|The garden is [green].|Ogród jest zielony.|grin
yellow|żółty|I have a [yellow] bag.|Mam żółtą torbę.|jeloł
black|czarny|My coat is [black].|Mój płaszcz jest czarny.|blek
white|biały|The wall is [white].|Ściana jest biała.|łajt
brown|brązowy|The dog is [brown].|Pies jest brązowy.|braun
gray|szary|It is a [gray] day.|To szary dzień.|grej
orange|pomarańczowy|The sun is [orange].|Słońce jest pomarańczowe.|oryndż
pink|różowy|She likes [pink] flowers.|Ona lubi różowe kwiaty.|pynk
`);

addDeck('ja','Ja i moja rodzina','A0',`
I|ja|[I] am from Poland.|Jestem z Polski.|aj
you|ty, wy, pan, pani|How are [you]?|Jak się masz?|ju
he|on|[He] is my husband.|On jest moim mężem.|hi
she|ona|[She] is my sister.|Ona jest moją siostrą.|szi
we|my|[We] live in Warsaw.|Mieszkamy w Warszawie.|łi
they|oni, one|[They] are my friends.|Oni są moimi przyjaciółmi.|dhej
my|mój, moja|This is [my] son.|To jest mój syn.|maj
your|twój, wasz, pański|What is [your] name?|Jak masz na imię?|jor
name|imię|My [name] is Ewa.|Mam na imię Ewa.|nejm
family|rodzina|I love my [family].|Kocham swoją rodzinę.|femili
mother~mothers|matka, mama|My [mother] is kind.|Moja mama jest miła.|madher
father~fathers|ojciec, tata|My [father] is tall.|Mój tata jest wysoki.|fadher
parents|rodzice|My [parents] live here.|Moi rodzice tu mieszkają.|perents
sister~sisters|siostra|I have one [sister].|Mam jedną siostrę.|syster
brother~brothers|brat|My [brother] is a doctor.|Mój brat jest lekarzem.|bradher
son~sons|syn|My [son] lives in London.|Mój syn mieszka w Londynie.|san
daughter~daughters|córka|My [daughter] is a teacher.|Moja córka jest nauczycielką.|doter
husband|mąż|My [husband] cooks well.|Mój mąż dobrze gotuje.|hazbend
wife~wives|żona|His [wife] is Anna.|Jego żona to Anna.|łajf
grandmother|babcia|I am a [grandmother].|Jestem babcią.|grendmadher
grandfather|dziadek|My [grandfather] was a farmer.|Mój dziadek był rolnikiem.|grendfadher
grandson|wnuk|My [grandson] is five.|Mój wnuk ma pięć lat.|grendsan
granddaughter|wnuczka|My [granddaughter] sings.|Moja wnuczka śpiewa.|grenddoter
child~children|dziecko|Every [child] needs love.|Każde dziecko potrzebuje miłości.|czajld
friend~friends|przyjaciel, przyjaciółka|She is my best [friend].|Ona jest moją najlepszą przyjaciółką.|frend
neighbor|sąsiad, sąsiadka|My [neighbor] is nice.|Mój sąsiad jest miły.|nejbor
man~men|mężczyzna|That [man] is my uncle.|Ten mężczyzna to mój wujek.|men
woman~women|kobieta|That [woman] is my aunt.|Ta kobieta to moja ciocia.|łumen
boy|chłopiec|The [boy] plays outside.|Chłopiec bawi się na dworze.|boj
girl|dziewczynka|The [girl] reads a book.|Dziewczynka czyta książkę.|gerl
baby|niemowlę|The [baby] is asleep.|Niemowlę śpi.|bejbi
married|zamężna, żonaty|I am [married].|Jestem mężatką.|meryd
single|stanu wolnego, bez pary|My brother is [single].|Mój brat jest stanu wolnego.|syngl
old|stary|My car is [old].|Mój samochód jest stary.|ołld
young|młody|My son is [young].|Mój syn jest młody.|jang
Poland|Polska|I am from [Poland].|Jestem z Polski.|połlend
Polish|polski, Polak, Polka|I speak [Polish].|Mówię po polsku.|połlysz
English|angielski|I learn [English] every day.|Codziennie uczę się angielskiego.|ynglysz
from|z, od|I am [from] Poland.|Jestem z Polski.|from
country~countries|kraj|My [country] is beautiful.|Mój kraj jest piękny.|kantri
`);
