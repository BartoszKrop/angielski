// Dodatkowe notatki i więcej pytań do quizów (format jak w grammar.js)
GRAMMAR.push(
{id:'moj',title:'Mój, twój, jego: czyje to?',short:'my, your, his, her + \'s',
body:`<p>Te słowa stoją przed rzeczą i nigdy się nie zmieniają.</p>
<div class="ex"><mark>my</mark> son, <mark>my</mark> daughter, <mark>my</mark> children (mój, moja, moje)</div>
<div class="ex"><mark>your</mark> name (twój, pani, pana)</div>
<div class="ex"><mark>his</mark> wife (jego), <mark>her</mark> husband (jej)</div>
<div class="ex"><mark>our</mark> house (nasz), <mark>their</mark> car (ich)</div>
<p>Przy imieniu lub osobie dodaj <b>'s</b>. Kolejność jest odwrotna niż po polsku.</p>
<div class="ex"><mark>Anna's</mark> car (samochód Anny)</div>
<div class="ex">My <mark>sister's</mark> name is Ewa. (imię mojej siostry)</div>`,
quiz:[['Jej mąż: ___ husband','her',['her','his','she']],['Jego żona: ___ wife','his',['his','her','he']],['Nasz dom: ___ house','our',['our','we','their']],['Samochód Anny: ___ car','Anna\'s',['Anna\'s','Anna','of Anna']],['Jak masz na imię: What is ___ name?','your',['your','you','his']],['Ich syn: ___ son','their',['their','they','our']]]},

{id:'mnoga',title:'Liczba mnoga: jeden kot, dwa koty',short:'cats, boxes, children',
body:`<p>Zwykle wystarczy dodać <b>-s</b>.</p>
<div class="ex">one cat, two <mark>cats</mark></div>
<p>Po s, x, ch, sh dodaj <b>-es</b>. Spółgłoska + y zmienia się w <b>-ies</b>.</p>
<div class="ex">one box, two <mark>boxes</mark></div>
<div class="ex">one city, two <mark>cities</mark></div>
<p>Kilka słów trzeba zapamiętać.</p>
<div class="ex">one child, two <mark>children</mark></div>
<div class="ex">one man, two <mark>men</mark></div>
<div class="ex">one woman, two <mark>women</mark></div>
<div class="ex">one foot, two <mark>feet</mark></div>
<p>Przymiotnik się nie zmienia: <i>two red bags</i>.</p>`,
quiz:[['I have two ___.','cats',['cats','cat','cates']],['She has three ___.','children',['children','childs','childrens']],['There are two ___ in the room.','women',['women','womans','woman']],['Three ___, please.','boxes',['boxes','boxs','box']],['I have two ___ bags.','red',['red','reds','redes']],['London and Paris are big ___.','cities',['cities','citys','city']]]},

{id:'doz',title:'Pytania i przeczenia: do, does',short:'Do you…? I don\'t…',
body:`<p>Żeby o coś zapytać, zacznij od <b>Do</b>. Przy he, she, it: <b>Does</b>.</p>
<div class="ex"><mark>Do</mark> you like tea?</div>
<div class="ex"><mark>Does</mark> she work here?</div>
<p>Krótka odpowiedź:</p>
<div class="ex">Yes, I <mark>do</mark>. No, I <mark>don't</mark>.</div>
<div class="ex">Yes, she <mark>does</mark>. No, she <mark>doesn't</mark>.</div>
<p>Przeczenie: <b>don't</b> albo <b>doesn't</b> przed czasownikiem. Czasownik traci wtedy -s.</p>
<div class="ex">I <mark>don't</mark> eat meat.</div>
<div class="ex">He <mark>doesn't</mark> eat meat. (nie: doesn't eats)</div>
<p>Z "być" i "can" nie używamy do: <i>Are you tired? Can you swim?</i></p>`,
quiz:[['___ you speak English?','Do',['Do','Does','Are']],['___ he live here?','Does',['Does','Do','Is']],['She doesn\'t ___ coffee.','like',['like','likes','liking']],['I ___ work on Sunday.','don\'t',['don\'t','doesn\'t','am not']],['Do you like tea? Yes, I ___.','do',['do','like','am']],['___ you tired?','Are',['Are','Do','Does']],['Where ___ she work?','does',['does','do','is']]]},

{id:'mnie',title:'Mnie, jego, ją: me, him, her',short:'me, you, him, her, us, them',
body:`<p>Po czasowniku i po słowach takich jak for, with, to używamy innych form.</p>
<div class="ex">I → Help <mark>me</mark>! (mi, mnie)</div>
<div class="ex">he → I know <mark>him</mark>. (go, jego)</div>
<div class="ex">she → I love <mark>her</mark>. (ją)</div>
<div class="ex">we → Come with <mark>us</mark>. (nami)</div>
<div class="ex">they → I see <mark>them</mark>. (ich, je)</div>
<p><b>You</b> i <b>it</b> się nie zmieniają: <i>I love you. I like it.</i></p>`,
quiz:[['Pomóż mi: Help ___.','me',['me','I','my']],['Znam go: I know ___.','him',['him','he','his']],['This is Ewa. I like ___.','her',['her','she','hers']],['My parents are here. I see ___.','them',['them','they','their']],['Chodź z nami: Come with ___.','us',['us','we','our']],['To dla ciebie: This is for ___.','you',['you','your','yours']]]},

{id:'ten',title:'Ten, tamten: this, that, these, those',short:'this / these, that / those',
body:`<p>Liczy się, czy rzecz jest blisko i czy jest jedna.</p>
<div class="ex"><mark>this</mark> cup (ta filiżanka, tutaj)</div>
<div class="ex"><mark>these</mark> cups (te filiżanki, tutaj)</div>
<div class="ex"><mark>that</mark> car (tamten samochód)</div>
<div class="ex"><mark>those</mark> cars (tamte samochody)</div>
<p>W pytaniu "Co to jest?" mówimy <i>What is this?</i>, a o kilku rzeczach <i>What are these?</i></p>
<p>Odpowiadamy: <i>It is a key. They are keys.</i></p>`,
quiz:[['Ta torba (blisko): ___ bag','this',['this','these','those']],['Te klucze (blisko): ___ keys','these',['these','this','that']],['Tamten pies: ___ dog','that',['that','those','these']],['Tamte książki: ___ books','those',['those','that','this']],['What ___ these?','are',['are','is','do']],['Is ___ your phone?','this',['this','these','those']]]},

{id:'lubic',title:'Lubię: I like, I love, I don\'t like',short:'like + rzecz, like + -ing',
body:`<p>Po <b>like</b> i <b>love</b> stawiamy rzecz. O rzeczach ogólnie mówimy bez "the".</p>
<div class="ex">I <mark>like</mark> cheese. (lubię ser)</div>
<div class="ex">I <mark>love</mark> strawberries. (uwielbiam truskawki)</div>
<div class="ex">I <mark>don't like</mark> onions. (nie lubię cebuli)</div>
<p>Gdy lubimy coś robić, dodajemy <b>-ing</b> albo <b>to</b>.</p>
<div class="ex">I like <mark>reading</mark>. (lubię czytać)</div>
<div class="ex">I like <mark>to read</mark>. (to samo)</div>
<p>He, she, it: <i>she <b>likes</b>, he <b>loves</b></i>.</p>`,
quiz:[['I ___ apples.','like',['like','likes','am like']],['She ___ milk.','likes',['likes','like','liking']],['I ___ like fish.','don\'t',['don\'t','doesn\'t','not']],['I like ___ books.','reading',['reading','read','reads']],['He loves ___ tea.','— (nic)',['— (nic)','the','a']],['___ you like cheese?','Do',['Do','Are','Does']]]},

{id:'czesto',title:'Jak często: always, often, never',short:'miejsce słowa w zdaniu',
body:`<p>Od najczęściej do nigdy: <b>always, usually, often, sometimes, never</b>.</p>
<p>Stoją przed czasownikiem.</p>
<div class="ex">I <mark>always</mark> drink tea.</div>
<div class="ex">She <mark>often</mark> walks in the park.</div>
<p>Ale po <b>am, is, are</b>.</p>
<div class="ex">It is <mark>often</mark> cold in winter.</div>
<div class="ex">I am <mark>never</mark> late.</div>
<p><b>Never</b> samo zaprzecza, więc nie dodajemy "don't": <i>I never eat meat.</i></p>`,
quiz:[['Zawsze piję herbatę: I ___ tea.','always drink',['always drink','drink always','am always drink']],['Nigdy nie jestem spóźniona: I ___ late.','am never',['am never','never am','don\'t never']],['It ___ in winter.','often snows',['often snows','snows often is','is often snows']],['Nigdy nie piję piwa: I ___ beer.','never drink',['never drink','don\'t never drink','drink never']],['She ___ happy.','is always',['is always','always is','does always']],['Czasami pada: ___ it rains.','Sometimes',['Sometimes','Never','Always']]]},

{id:'pastcont',title:'Co się wtedy działo: I was cooking',short:'was / were + -ing',
body:`<p>Coś trwało w przeszłości, gdy stało się coś innego: <b>was / were + czasownik z -ing</b>.</p>
<div class="ex">I <mark>was cooking</mark> when she called. (gotowałam, kiedy zadzwoniła)</div>
<div class="ex">They <mark>were sleeping</mark> at ten. (spali o dziesiątej)</div>
<p>Długa czynność: was cooking. Krótkie zdarzenie w środku: called.</p>
<p>Łączymy przez <b>when</b> (kiedy) i <b>while</b> (podczas gdy).</p>
<div class="ex"><mark>While</mark> I was walking home, it started to rain.</div>`,
quiz:[['I ___ TV when he came home.','was watching',['was watching','watched','am watching']],['They ___ dinner at seven.','were having',['were having','was having','are have']],['She called while I ___.','was working',['was working','worked','work']],['What ___ you doing yesterday at six?','were',['were','was','did']],['I was sleeping when the phone ___.','rang',['rang','was ringing','rings']],['It ___ raining all day.','was',['was','were','did']]]},

{id:'usedto',title:'Kiedyś było inaczej: used to',short:'I used to live in…',
body:`<p>O tym, co kiedyś było zwyczajem albo trwało długo, a teraz już nie: <b>used to + czasownik</b>.</p>
<div class="ex">I <mark>used to</mark> live in a village. (kiedyś mieszkałam na wsi)</div>
<div class="ex">We <mark>used to</mark> play outside every day.</div>
<p>Przeczenie i pytanie z <b>did</b>, wtedy bez -d: <b>use to</b>.</p>
<div class="ex">I <mark>didn't use to</mark> like coffee.</div>
<div class="ex"><mark>Did</mark> you <mark>use to</mark> have a dog?</div>
<p>O jednym zdarzeniu mówimy zwykłym Past Simple: <i>I went there once.</i></p>`,
quiz:[['I ___ live in a village.','used to',['used to','use to','am used']],['She used to ___ long hair.','have',['have','had','having']],['Did you ___ have a pet?','use to',['use to','used to','using to']],['I didn\'t ___ like fish.','use to',['use to','used to','to use']],['Raz, wczoraj: Yesterday I ___ to the store.','went',['went','used to go','go']],['We used to ___ in the lake.','swim',['swim','swam','swimming']]]},

{id:'bierna',title:'Zostało zrobione: strona bierna',short:'is made, was sent',
body:`<p>Gdy ważne jest, co się stało, a nie kto to zrobił: <b>be + trzecia forma</b>.</p>
<div class="ex">English <mark>is spoken</mark> here. (mówi się tu po angielsku)</div>
<div class="ex">The package <mark>was sent</mark> yesterday. (paczka została wysłana)</div>
<div class="ex">It <mark>will be delivered</mark> tomorrow. (zostanie dostarczona)</div>
<p>Jeśli chcemy powiedzieć, kto to zrobił, dodajemy <b>by</b>.</p>
<div class="ex">The house was built <mark>by</mark> my grandfather.</div>`,
quiz:[['The package ___ sent yesterday.','was',['was','were','did']],['This cheese is ___ in Poland.','made',['made','make','making']],['The house was ___ in 1950.','built',['built','build','building']],['The letters ___ delivered every morning.','are',['are','is','do']],['The book was written ___ a teacher.','by',['by','from','of']],['It will ___ repaired tomorrow.','be',['be','is','been']]]},

{id:'ktory',title:'Który, która: who, which, that',short:'the woman who called',
body:`<p>Tak łączymy dwa zdania w jedno.</p>
<p><b>who</b>: o ludziach, <b>which</b>: o rzeczach, <b>that</b>: o jednym i drugim.</p>
<div class="ex">The woman <mark>who</mark> called is my sister. (kobieta, która dzwoniła)</div>
<div class="ex">I have a phone <mark>which</mark> is very old.</div>
<div class="ex">This is the book <mark>that</mark> I like.</div>
<p><b>where</b>: o miejscach.</p>
<div class="ex">This is the house <mark>where</mark> I grew up.</div>
<p>W takich zdaniach nie stawiamy przecinka przed who, which, that.</p>`,
quiz:[['The man ___ lives here is a doctor.','who',['who','which','where']],['I have a car ___ is very old.','which',['which','who','where']],['This is the town ___ I was born.','where',['where','which','who']],['She is the friend ___ I trust.','that',['that','which','where']],['The cake ___ you made is delicious.','that',['that','who','where']],['I know a woman ___ speaks five languages.','who',['who','which','she']]]},

{id:'mowa',title:'Co ktoś powiedział: she said that…',short:'said, told',
body:`<p>Gdy powtarzamy czyjeś słowa później, czasownik zwykle cofa się o krok w przeszłość.</p>
<div class="ex">"I <mark>am</mark> tired." She said that she <mark>was</mark> tired.</div>
<div class="ex">"I <mark>live</mark> here." He said that he <mark>lived</mark> here.</div>
<div class="ex">"I <mark>will</mark> call." She said that she <mark>would</mark> call.</div>
<div class="ex">"I <mark>can</mark> help." He said that he <mark>could</mark> help.</div>
<p><b>said</b> bez osoby, <b>told</b> z osobą: <i>She <b>said</b> that… She <b>told me</b> that…</i></p>
<p>Słowo that można opuścić.</p>`,
quiz:[['She said that she ___ tired.','was',['was','is','be']],['He said that he ___ call me.','would',['would','will','can']],['She ___ me that she was sick.','told',['told','said','say']],['He ___ that he liked the movie.','said',['said','told','tell']],['They said that they ___ help us.','could',['could','can','are']],['Ewa told me that she ___ in Krakow.','lived',['lived','live','living']]]},

{id:'inging',title:'To czy -ing: want to go, enjoy going',short:'dwa czasowniki obok siebie',
body:`<p>Po jednych czasownikach stoi <b>to</b>, po innych <b>-ing</b>.</p>
<p>Z <b>to</b>: want, need, decide, hope, promise, plan, learn.</p>
<div class="ex">I want <mark>to learn</mark> English.</div>
<div class="ex">We decided <mark>to stay</mark>.</div>
<p>Z <b>-ing</b>: enjoy, avoid, finish, keep, give up.</p>
<div class="ex">I enjoy <mark>cooking</mark>.</div>
<div class="ex">Keep <mark>practicing</mark>!</div>
<p>Po przyimkach też -ing.</p>
<div class="ex">Thank you for <mark>helping</mark> me.</div>
<div class="ex">I look forward to <mark>seeing</mark> you.</div>`,
quiz:[['I want ___ English.','to learn',['to learn','learning','learn']],['I enjoy ___ to music.','listening',['listening','to listen','listen']],['She decided ___ a new job.','to find',['to find','finding','find']],['Thank you for ___ me.','helping',['helping','to help','help']],['Don\'t give up ___!','trying',['trying','to try','try']],['I look forward to ___ you.','seeing',['seeing','see','saw']]]}
);
const MOREQ={
byc:[['They ___ my friends.','are',['are','is','am']],['It ___ cold today.','is',['is','are','am']],['Nie jestem zmęczona: I am ___ tired.','not',['not','no','don\'t']],['___ he a doctor?','Is',['Is','Are','Am']]],
an:[['It is ___ egg.','an',['an','a','— (nic)']],['I have ___ dog.','a',['a','an','— (nic)']],['I drink ___ water.','— (nic)',['— (nic)','a','an']],['___ sun is hot.','The',['The','A','An']]],
mam:[['He ___ two brothers.','has',['has','have','is']],['I ___ have a car.','don\'t',['don\'t','doesn\'t','am not']],['___ he have a sister?','Does',['Does','Do','Has']],['My parents ___ a small house.','have',['have','has','are']]],
jest:[['There ___ two cats on the sofa.','are',['are','is','have']],['There ___ a lamp on the table.','is',['is','are','has']],['___ there any chairs?','Are',['Are','Is','Do']],['There aren\'t ___ cups.','any',['any','a','no']]],
would:[['___ you like some tea?','Would',['Would','Do','Are']],['Can I ___ here?','sit',['sit','sitting','to sit']],['Could I ___ the menu, please?','see',['see','to see','seeing']],['I\'d ___ a glass of water, please.','like',['like','likes','want']]],
przyim:[['I drink tea ___ the morning.','in',['in','on','at']],['I am ___ home.','at',['at','on','in']],['It is cold ___ winter.','in',['in','on','at']],['I sleep ___ night.','at',['at','in','on']]],
pres:[['My son ___ in London.','lives',['lives','live','living']],['We ___ tea every day.','drink',['drink','drinks','drinking']],['She ___ to work by bus.','goes',['goes','go','gos']],['I ___ understand.','don\'t',['don\'t','doesn\'t','not']]],
przym:[['This bag is ___ than that one.','cheaper',['cheaper','cheap','cheapest']],['She is my ___ friend.','best',['best','goodest','better']],['Czerwony samochód: a ___','red car',['red car','car red','reds car']],['Today is ___ than yesterday.','worse',['worse','badder','worst']]],
rozk:[['Proszę usiąść: Please ___ down.','sit',['sit','sits','sitting']],['Nie spóźnij się: Don\'t ___ late.','be',['be','are','is']],['Otwórz okno: ___ the window.','Open',['Open','Opens','Opening']],['Nie otwieraj drzwi: ___ open the door.','Don\'t',['Don\'t','No','Not']]],
pyt:[['___ is that man? He is my uncle.','Who',['Who','What','Where']],['___ are you sad?','Why',['Why','Who','What']],['___ are you? I am fifty.','How old',['How old','How many','How much']],['Where ___ you work?','do',['do','are','does']]],
policz:[['How ___ sugar do you want?','much',['much','many','some']],['Do you have ___ eggs?','any',['any','much','a']],['I have ___ time today.','a lot of',['a lot of','many','a lot']],['There aren\'t ___ people here.','many',['many','much','some']]],
musze:[['She ___ to work today.','has',['has','have','must']],['___ you help me?','Can',['Can','Do','Are']],['Nie musisz czekać: You ___ wait.','don\'t have to',['don\'t have to','must not','shouldn\'t']],['You shouldn\'t ___ so much coffee.','drink',['drink','to drink','drinking']]],
cont:[['They ___ dinner now.','are having',['are having','have','is having']],['He ___ not working today.','is',['is','does','are']],['___ she sleeping?','Is',['Is','Does','Are']],['Look! It is ___.','raining',['raining','rain','rains']]],
past:[['I ___ tired yesterday.','was',['was','were','am']],['We ___ TV last night.','watched',['watched','watch','watching']],['Did she ___ you?','call',['call','called','calls']],['The hotel ___ very nice.','was',['was','were','did']]],
past2:[['He ___ home late.','came',['came','comed','come']],['We ___ a taxi.','took',['took','taked','taken']],['Did you ___ the keys?','find',['find','found','finded']],['I ___ my glasses at home.','left',['left','leaved','leave']]],
por:[['Kawa jest za słodka: The coffee is ___ sweet.','too',['too','enough','to']],['He is not old ___.','enough',['enough','too','very']],['Dziękuję, to bardzo miłe: Thank you, that is ___ kind.','very',['very','too','enough']],['Do we have ___ bread?','enough',['enough','too','very']]],
fut:[['She ___ going to buy a car.','is',['is','will','does']],['___ you help me tomorrow?','Will',['Will','Are','Did']],['We are going to ___ in July.','travel',['travel','traveling','traveled']],['I will ___ you tomorrow.','see',['see','to see','seeing']]],
perf:[['She ___ already eaten.','has',['has','have','is']],['I haven\'t finished ___.','yet',['yet','already','ever']],['Have you ___ seen this movie?','ever',['ever','yet','since']],['I ___ him yesterday.','saw',['saw','have seen','seen']]],
cond:[['If I have time, I ___ call you.','will',['will','would','am']],['If I ___ more money, I would buy a house.','had',['had','have','will have']],['If you ___ tired, go to bed.','are',['are','will be','were']],['What ___ you do if you were rich?','would',['would','will','do']]]
};
GRAMMAR.forEach(g=>{if(MOREQ[g.id])g.quiz.push(...MOREQ[g.id]);});
