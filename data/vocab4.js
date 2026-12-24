// Słówka dopisane 2026-12-24. addWords(talia, po którym haśle wstawić, linie w formacie jak w vocab1.js)
window.ADDED = [];
const addWords = (deck, after, text) => ADDED.push({deck, after, text});

addWords('a0','thanks',`
you're welcome|proszę bardzo (odpowiedź na „dziękuję”)|Thank you! [You're welcome].|Dziękuję! Proszę bardzo.|jor łelkam
`);
addWords('a0','goodbye',`
bye|pa, cześć (na pożegnanie)|[Bye], see you soon!|Pa, do zobaczenia wkrótce!|baj
`);
addWords('liczby','twelve',`
thirteen|trzynaście|The girl is [thirteen].|Dziewczynka ma trzynaście lat.|thertin
fourteen|czternaście|Two weeks is [fourteen] days.|Dwa tygodnie to czternaście dni.|fortin
`);
addWords('liczby','fifteen',`
sixteen|szesnaście|My room is number [sixteen].|Mój pokój ma numer szesnaście.|sykstin
seventeen|siedemnaście|He is [seventeen] years old.|On ma siedemnaście lat.|sewntin
eighteen|osiemnaście|My daughter is [eighteen].|Moja córka ma osiemnaście lat.|ejtin
nineteen|dziewiętnaście|I have [nineteen] books.|Mam dziewiętnaście książek.|najntin
`);
addWords('liczby','thirty',`
forty|czterdzieści|My husband is [forty].|Mój mąż ma czterdzieści lat.|forti
`);
addWords('liczby','fifty',`
sixty|sześćdziesiąt|One hour is [sixty] minutes.|Godzina to sześćdziesiąt minut.|syksti
seventy|siedemdziesiąt|My father is [seventy].|Mój tata ma siedemdziesiąt lat.|sewnti
eighty|osiemdziesiąt|It costs [eighty] dollars.|To kosztuje osiemdziesiąt dolarów.|ejti
ninety|dziewięćdziesiąt|My grandmother is [ninety].|Moja babcia ma dziewięćdziesiąt lat.|najnti
`);
addWords('ja','your',`
his|jego|This is [his] car.|To jest jego samochód.|hyz
her|jej, ją|What is [her] name?|Jak ona ma na imię?|her
our|nasz, nasza|This is [our] house.|To jest nasz dom.|auer
their|ich|[Their] son is five.|Ich syn ma pięć lat.|dher
`);
addWords('ja','granddaughter',`
aunt|ciocia|My [aunt] lives in Poland.|Moja ciocia mieszka w Polsce.|ant
uncle|wujek|My [uncle] is funny.|Mój wujek jest zabawny.|ankl
`);
addWords('ja','woman',`
people|ludzie|There are many [people] here.|Jest tu dużo ludzi.|pipl
`);
addWords('dom','bathroom',`
toilet|toaleta, sedes|The [toilet] is upstairs.|Toaleta jest na piętrze.|tojlet
`);
addWords('dom','cup',`
glass|szklanka, kieliszek|A [glass] of milk, please.|Szklankę mleka, proszę.|glas
`);
addWords('dom','bed',`
desk|biurko|My computer is on the [desk].|Mój komputer jest na biurku.|desk
mirror|lustro|The [mirror] is in the bathroom.|Lustro jest w łazience.|myrer
stairs|schody|Be careful on the [stairs].|Uważaj na schodach.|sterz
`);
addWords('dom','dog',`
flower|kwiat|There are [flowers] in the garden.|W ogrodzie są kwiaty.|flauer
tree|drzewo|There is a big [tree] near the house.|Blisko domu jest duże drzewo.|tri
`);
addWords('jedz','salt',`
pepper|pieprz, papryka|Salt and [pepper], please.|Poproszę sól i pieprz.|peper
oil|olej, oliwa|I cook with [oil].|Gotuję na oleju.|ojl
`);
addWords('jedz','chicken',`
ham|szynka|I like bread with [ham].|Lubię chleb z szynką.|hem
sandwich|kanapka|I eat a [sandwich] at work.|W pracy jem kanapkę.|sendłycz
`);
addWords('jedz','onion',`
carrot|marchewka|I need two [carrots].|Potrzebuję dwóch marchewek.|keret
lemon|cytryna|Tea with [lemon], please.|Poproszę herbatę z cytryną.|lemen
strawberry~strawberries|truskawka|I love [strawberries].|Uwielbiam truskawki.|stroberi
`);
addWords('jedz','cake',`
ice cream|lody|We like [ice cream].|Lubimy lody.|ajs krim
chocolate|czekolada|This is good [chocolate].|To dobra czekolada.|czoklet
`);
addWords('jedz','menu',`
waiter|kelner|The [waiter] is very nice.|Kelner jest bardzo miły.|łejter
`);
addWords('kolory','December',`
birthday|urodziny|Happy [birthday]!|Wszystkiego najlepszego z okazji urodzin!|berthdej
holiday|święto|Christmas is my favorite [holiday].|Boże Narodzenie to moje ulubione święto.|holydej
color|kolor|What [color] is your bag?|Jakiego koloru jest twoja torba?|kaler
favorite|ulubiony|Blue is my [favorite] color.|Niebieski to mój ulubiony kolor.|fejwryt
`);
addWords('kolory','pink',`
purple|fioletowy|I have a [purple] scarf.|Mam fioletowy szalik.|perpl
`);
addWords('czas','hour',`
half past|wpół do (pół godziny po)|It is [half past] six.|Jest wpół do siódmej.|haf past
quarter|kwadrans, ćwierć|It is a [quarter] to nine.|Jest za kwadrans dziewiąta.|kłorter
`);
addWords('czas','late',`
soon|wkrótce, niedługo|See you [soon]!|Do zobaczenia wkrótce!|sun
every day|codziennie|I drink coffee [every day].|Codziennie piję kawę.|ewri dej
`);
addWords('czas','sun',`
sunny|słoneczny|It is [sunny] today.|Dziś jest słonecznie.|sani
umbrella|parasol|Take an [umbrella].|Weź parasol.|ambrela
`);
addWords('cz1','know',`
can|móc, umieć|I [can] swim.|Umiem pływać.|ken
`);
addWords('cz1b','clean',`
swim~swam, swum|pływać|We [swim] in the lake.|Pływamy w jeziorze.|słym
dance|tańczyć|They [dance] very well.|Oni bardzo dobrze tańczą.|dans
sing~sang, sung|śpiewać|She likes to [sing].|Ona lubi śpiewać.|syn
watch|oglądać|I [watch] TV in the evening.|Wieczorem oglądam telewizję.|łocz
`);
addWords('przym','difficult',`
ready|gotowy|Are you [ready]?|Jesteś gotowa?|redi
clean|czysty|The kitchen is [clean].|Kuchnia jest czysta.|klin
`);
addWords('przym','new',`
pretty|ładny|Your dress is [pretty].|Twoja sukienka jest ładna.|pryti
`);
addWords('miasto','park',`
restaurant|restauracja|The [restaurant] is open.|Restauracja jest otwarta.|restrant
library|biblioteka|I like the [library].|Lubię bibliotekę.|lajbreri
center|centrum|I live near the [center].|Mieszkam blisko centrum.|senter
`);
addWords('miasto','bus',`
bus stop|przystanek|The [bus stop] is near here.|Przystanek jest niedaleko.|bas stop
subway|metro|I take the [subway] to work.|Jeżdżę do pracy metrem.|sabłej
`);
addWords('pyt','that',`
these|te, ci (tutaj)|[These] are my keys.|To są moje klucze.|dhiz
those|tamte, tamci|[Those] shoes are nice.|Tamte buty są ładne.|dhołz
`);
addWords('pyt','under',`
between|między|The bank is [between] the park and the school.|Bank jest między parkiem a szkołą.|bytłin
`);
addWords('pyt','all',`
something|coś|I want to say [something].|Chcę coś powiedzieć.|samthyn
nothing|nic|There is [nothing] in the box.|W pudełku nic nie ma.|nathyn
everything|wszystko|[Everything] is OK.|Wszystko jest w porządku.|ewrithyn
someone|ktoś|[Someone] is at the door.|Ktoś jest przy drzwiach.|samłan
`);
addWords('zak','coat',`
jacket|kurtka, marynarka|This [jacket] is too small.|Ta kurtka jest za mała.|dżeket
sweater|sweter|I need a warm [sweater].|Potrzebuję ciepłego swetra.|słeter
skirt|spódnica|She wears a black [skirt].|Ona nosi czarną spódnicę.|skert
socks|skarpetki|These [socks] are warm.|Te skarpetki są ciepłe.|soks
scarf|szalik, chustka|I like your [scarf].|Podoba mi się twój szalik.|skarf
`);
addWords('zak','size',`
another|inny, jeszcze jeden|I would like [another] color.|Chciałabym inny kolor.|anadher
`);
addWords('zak','kilo',`
pound|funt (ok. pół kilo)|A [pound] of tomatoes, please.|Poproszę funt pomidorów.|paund
`);
addWords('zak','more',`
less|mniej|I want to spend [less] money.|Chcę wydawać mniej pieniędzy.|les
spend~spent, spent|wydawać, spędzać|I [spend] a lot on food.|Dużo wydaję na jedzenie.|spend
return|zwrócić, wracać|I want to [return] this coat.|Chcę zwrócić ten płaszcz.|rytern
`);
addWords('cialo','head',`
face|twarz|Wash your [face].|Umyj twarz.|fejs
`);
addWords('cialo','back',`
knee|kolano|My [knee] hurts.|Boli mnie kolano.|ni
finger|palec|I cut my [finger].|Skaleczyłam się w palec.|fynger
`);
addWords('cialo','medicine',`
prescription|recepta|I need a [prescription].|Potrzebuję recepty.|pryskrypszn
dentist|dentysta|I have to go to the [dentist].|Muszę iść do dentysty.|dentyst
`);
addWords('praca','job',`
company|firma|I work for a small [company].|Pracuję w małej firmie.|kampeni
`);
addWords('podroz','trip',`
last|ostatni, zeszły|We were there [last] year.|Byliśmy tam w zeszłym roku.|last
`);
addWords('podroz','plane',`
seat|miejsce siedzące|Is this [seat] free?|Czy to miejsce jest wolne?|sit
`);
addWords('cz2','call',`
talk|rozmawiać|We [talk] every evening.|Rozmawiamy co wieczór.|tok
show~showed, shown|pokazać|Can you [show] me on the map?|Możesz mi pokazać na mapie?|szoł
borrow|pożyczyć (od kogoś)|Can I [borrow] your pen?|Mogę pożyczyć twój długopis?|boroł
change|zmieniać|I want to [change] my ticket.|Chcę zmienić bilet.|czejndż
wear~wore, worn|nosić (ubranie)|I [wear] glasses.|Noszę okulary.|łer
`);
addWords('uczucia','bored',`
calm|spokojny|Please stay [calm].|Proszę zachować spokój.|kalm
`);
addWords('uczucia','friendly',`
patient|cierpliwy|Our teacher is very [patient].|Nasza nauczycielka jest bardzo cierpliwa.|pejszent
rich|bogaty|My uncle is [rich].|Mój wujek jest bogaty.|rycz
honest|uczciwy, szczery|She is an [honest] person.|Ona jest uczciwą osobą.|onest
shy|nieśmiały|The boy is a little [shy].|Chłopiec jest trochę nieśmiały.|szaj
`);
addWords('b1','future',`
goal|cel|My [goal] is to speak English.|Moim celem jest mówić po angielsku.|goł
decision|decyzja|It was a good [decision].|To była dobra decyzja.|dysyżn
advice|rada, porada|Can you give me some [advice]?|Możesz mi coś doradzić?|adwajs
`);
addWords('b1','improve',`
suggest|proponować, sugerować|I [suggest] a walk.|Proponuję spacer.|sadżest
depend on|zależeć od|It [depends on] the weather.|To zależy od pogody.|dypend on
`);
addWords('tel','app',`
account|konto|I have a new [account].|Mam nowe konto.|akaunt
search|szukać (w internecie)|I [search] for recipes online.|Szukam przepisów w internecie.|sercz
`);
addWords('lacz','although',`
because of|z powodu|We stayed home [because of] the rain.|Zostaliśmy w domu z powodu deszczu.|bykoz ow
for example|na przykład|I like fruit, [for example] apples.|Lubię owoce, na przykład jabłka.|for egzampl
instead|zamiast tego|No coffee? I will have tea [instead].|Nie ma kawy? Wezmę zamiast tego herbatę.|ynsted
`);
