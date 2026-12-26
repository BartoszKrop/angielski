'use strict';
/* Silnik: dane, zapis postępów, powtórki, mowa, porównywanie odpowiedzi.
   UWAGA: pole `en` to słowo angielskie, `pl` polskie, `pron` zapis wymowy po polsku. */
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const lines=t=>t.trim().split('\n').map(l=>l.split('|'));
const DAY=864e5;

/* ---------- treść ---------- */
const WORDS=[],BY_ID={};
VOCAB.forEach(deck=>lines(deck.text).forEach(([en,pl,ex,expl,pron])=>{
  const [head,forms]=en.split('~');
  const w={id:deck.id+':'+head,deck:deck.id,en:head,forms:forms||'',pl,ex:ex||'',expl:expl||'',pron:pron||''};
  WORDS.push(w);BY_ID[w.id]=w;
}));
const SENT=[];
SENTENCES.forEach(g=>lines(g.text).forEach(([pl,en,hint])=>SENT.push({id:'s:'+pl,set:g.id,pl,en:en.split('##'),hint:hint||''})));
const DLG=DIALOGS.map(d=>({...d,lines:lines(d.text).map(([who,en,pl])=>({who,en,pl}))}));
const IDIOMS=lines(SLANG).map(([en,pl,ex,tag])=>({en,pl,ex,tag}));
const UNITS=PATH.map((u,i)=>({...u,set:u.id,n:i+1}));
SENTENCES.forEach(g=>{const u=UNITS.find(x=>x.id===g.id);g.name=u.n+'. '+u.title;});
const deckInfo=id=>VOCAB.find(d=>d.id===id);

/* ---------- zapis postępów ---------- */
const KEY=PKEY||'angielski.guest';
const DEFAULT={srs:{},days:{},met:{},goal:20,rate:0.85,accent:'en-US',fs:2,newN:6,showPron:true,rev:false,fresh:[],seen:{},stars:{},mistakes:[],fin:{}};
let S;
try{S=Object.assign(structuredClone(DEFAULT),JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){S=structuredClone(DEFAULT);}
let storageOk=true;
function save(){if(!PKEY)return;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){storageOk=false;}}
const applyFs=()=>{document.documentElement.style.fontSize=[16,18,21,24][S.fs]+'px';};applyFs();

/* ---------- powtórki (uproszczone SM-2): 0 = nie wiem, 2 = wiem ---------- */
/* hasła, które zmieniły zapis: przenosimy postępy i gwiazdki na nowe id */
const RENAMED={};
Object.entries(RENAMED).forEach(([a,b])=>['srs','stars'].forEach(k=>{if(S[k][a]){S[k][b]??=S[k][a];delete S[k][a];}}));
const allWords=()=>WORDS;
const deckWords=id=>id==='all'?WORDS:id==='my'?WORDS.filter(w=>S.stars[w.id]):WORDS.filter(w=>w.deck===id);
function rate(id,g){
  const c=S.srs[id]||{ivl:0,ease:2.4,reps:0,lapses:0};
  if(g===0){c.ivl=0;c.lapses++;c.ease=Math.max(1.4,c.ease-0.2);c.due=Date.now()+6e5;}
  else{c.ivl=c.ivl<1?1:c.ivl<3?3:c.ivl*c.ease;c.ivl=Math.min(120,c.ivl);c.due=new Date().setHours(3,0,0,0)+Math.round(c.ivl)*DAY;}
  c.reps++;S.srs[id]=c;track(1);
}
const dueWords=()=>WORDS.filter(w=>S.srs[w.id]&&S.srs[w.id].due<=Date.now());
const newWords=(deck='all')=>deckWords(deck).filter(w=>!S.srs[w.id]);
const learned=deck=>deckWords(deck).filter(w=>S.srs[w.id]&&S.srs[w.id].ivl>=1).length;
const solid=deck=>deckWords(deck).filter(w=>S.srs[w.id]&&S.srs[w.id].ivl>=3).length;
function track(n){
  const d=today();S.days[d]=(S.days[d]||0)+n;
  const just=(S.days[d]>=S.goal&&!S.met[d]);if(just){S.met[d]=1;}
  save();if(just)toast('Cel na dziś zrobiony. Dobra robota!');if(window.updateChrome)updateChrome();
}
function streak(){let n=0;const d=new Date();if(!S.met[today(d)])d.setDate(d.getDate()-1);while(S.met[today(d)]){n++;d.setDate(d.getDate()-1);}return n;}
const unitProgress=u=>{const ws=deckWords(u.deck);return ws.length?solid(u.deck)/ws.length:0;};
const unitStarted=u=>learned(u.deck)>0;

/* ---------- mowa ---------- */
let voices=[];
if('speechSynthesis' in window){const lv=()=>voices=speechSynthesis.getVoices();lv();speechSynthesis.onvoiceschanged=lv;}
function utter(t,rate){
  const u=new SpeechSynthesisUtterance(t);
  u.lang=S.accent;u.rate=rate||S.rate;
  const re=new RegExp('^'+S.accent.replace('-','[-_]'));
  const v=voices.find(v=>re.test(v.lang)&&/Google|Natural|Daniel|Samantha|Serena|Libby/.test(v.name))||voices.find(v=>re.test(v.lang))||voices.find(v=>/^en/.test(v.lang));
  if(v)u.voice=v;
  return u;
}
function speak(text,slow){
  if(!('speechSynthesis' in window))return toast('Ta przeglądarka nie czyta na głos.');
  speechSynthesis.cancel();
  let t=String(text).replace(/[\[\]]/g,'');
  if(/^[A-Za-z]$/.test(t)&&window.LETTERSAY)t=t.toLowerCase()==='a'?'uh':LETTERSAY[t.toLowerCase()];
  speechSynthesis.speak(utter(t,slow?0.6:0));
}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;

/* ---------- porównywanie odpowiedzi (z rozwijaniem skrótów: I'm = I am) ---------- */
const CONTR=[["i'm","i am"],["you're","you are"],["he's","he is"],["she's","she is"],["it's","it is"],["we're","we are"],["they're","they are"],["isn't","is not"],["aren't","are not"],["don't","do not"],["doesn't","does not"],["didn't","did not"],["can't","can not"],["cannot","can not"],["won't","will not"],["wasn't","was not"],["weren't","were not"],["haven't","have not"],["hasn't","has not"],["i'd","i would"],["i'll","i will"],["i've","i have"],["you'll","you will"],["we'll","we will"],["let's","let us"],["there's","there is"],["who's","who is"],["you'd","you would"],["they'll","they will"],["she'll","she will"],["he'll","he will"],["it'll","it will"],["we've","we have"],["you've","you have"],["that's","that is"],["what's","what is"],["where's","where is"],["mustn't","must not"],["shouldn't","should not"],["couldn't","could not"],["wouldn't","would not"]];
const fold=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'");
const UKUS={colour:'color',centre:'center',favourite:'favorite',neighbour:'neighbor',travelling:'traveling',travelled:'traveled',theatre:'theater',grey:'gray',programme:'program',organise:'organize',realise:'realize',practise:'practice',metre:'meter',kilometre:'kilometer',licence:'license'};
const EXPAND=new Map(CONTR.map(([a,b])=>[a,b.split(' ')]));
/* słowa do porównania: k = postać do porównywania (małe litery), t = postać do pokazania (pisownia z oryginału) */
const toks=s=>String(s).replace(/[’‘`]/g,"'").replace(/\([^)]*\)/g,' ').replace(/[.,!?;:"“”()\[\]…–—]/g,' ').split(/\s+/).filter(Boolean).flatMap(w=>{
  const low=w.toLowerCase(),ex=EXPAND.get(low);
  if(!ex)return [{t:w,k:UKUS[low]||low}];
  return ex.map((k,i)=>({k,t:i?k:(w[0]!==low[0]?k[0].toUpperCase()+k.slice(1):k)}));
});
const norm=s=>toks(s).map(x=>x.k);
const same=(a,b)=>norm(a).join(' ')===norm(b).join(' ');
function diff(user,model){
  const A=toks(user),B=toks(model),a=A.map(x=>x.k),b=B.map(x=>x.k),n=a.length,m=b.length;
  const L=Array.from({length:n+1},()=>Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const you=[],good=[];let i=0,j=0;
  while(i<n||j<m){
    if(i<n&&j<m&&a[i]===b[j]){you.push(`<span class="ok">${esc(A[i].t)}</span>`);good.push(esc(B[j].t));i++;j++;}
    else if(j>=m||(i<n&&L[i+1][j]>=L[i][j+1])){you.push(`<span class="bad">${esc(A[i].t)}</span>`);i++;}
    else{good.push(`<span class="miss">${esc(B[j].t)}</span>`);j++;}
  }
  return {you:you.join(' '),good:good.join(' '),score:m?L[0][0]/Math.max(m,n):0};
}
const closest=(user,models)=>models.map(m=>({m,...diff(user,m)})).sort((x,y)=>y.score-x.score)[0];

/* sama literówka: jedna litera różnicy w dłuższym słowie, o ile nie wyszło inne prawdziwe słowo (live / like) */
function edit1(a,b){
  if(a===b||Math.abs(a.length-b.length)>1)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  const x=a.slice(i),y=b.slice(i);
  return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2));
}
function typo(user,model){
  const a=norm(user),b=norm(model);if(a.length!==b.length)return false;
  let n=0;
  for(let i=0;i<a.length;i++){if(a[i]===b[i])continue;
    if(++n>1||b[i].length<4||lookup(a[i])||!edit1(a[i],b[i]))return false;}
  return n===1;
}
/* znaczenia polskie bez dopisków w nawiasach: „matka, mama” → matka, mama */
const senses=w=>w.pl.replace(/\([^)]*\)/g,'').split(',').map(x=>fold(x).trim()).filter(Boolean);
const synonyms=(a,b)=>{const s=senses(a);return senses(b).some(x=>s.includes(x));};

/* ---------- słowniczek pod palcem ---------- */
const MINI=Object.fromEntries(`i=ja|you=ty, wy|he=on|she=ona|it=ono, to|we=my|they=oni, one|me=mnie|him=jego|her=jej, ją|us=nas, nam|them=ich|my=mój|your=twój|his=jego|our=nasz|their=ich|a=jakiś, jeden|an=jakiś, jeden|the=ten, ta, to (rodzajnik)|and=i|or=lub|but=ale|because=ponieważ|so=więc|if=jeśli|when=kiedy, gdy|that=że, tamten|this=ten, to|these=te|those=tamte|is=jest|am=jestem|are=jest, są|was=był, była|were=byli|be=być|been=był (imiesłów)|have=mieć|has=ma|had=miał|do=robić; (pomocnicze)|does=robi; (pomocnicze)|did=zrobił; (pomocnicze)|will=będzie|would=(grzeczne)|can=mogę, umiem|could=mógłbym|should=powinnam|must=muszę|not=nie|no=nie, żaden|yes=tak|very=bardzo|too=za, też|also=także|just=tylko, właśnie|only=tylko|all=wszystko|some=trochę, kilka|any=jakiś, żaden|much=dużo|many=wiele|a lot=dużo|of=z, od, (czego)|in=w|on=na|at=w, o|to=do, żeby|for=dla, na|from=z, od|with=z|without=bez|by=przez, obok|about=o|after=po|before=przed|under=pod|over=nad|between=między|near=blisko|next=następny|there=tam|here=tutaj|where=gdzie|what=co, jaki|who=kto|why=dlaczego|how=jak|which=który|now=teraz|then=wtedy|today=dziś|tomorrow=jutro|yesterday=wczoraj|always=zawsze|never=nigdy|often=często|sometimes=czasami|usually=zwykle|again=znowu|please=proszę|thanks=dzięki|thank=dziękować|sorry=przepraszam|hello=cześć|goodbye=do widzenia|good=dobry|bad=zły|big=duży|small=mały|new=nowy|old=stary|nice=miły|lovely=cudowny|go=iść|goes=idzie|went=poszedł|come=przychodzić|came=przyszedł|get=dostać|got=dostał|make=robić|made=zrobił|take=brać|took=wziął|see=widzieć|saw=widział|say=mówić|said=powiedział|know=wiedzieć|think=myśleć|want=chcieć|like=lubić; jak|love=kochać|need=potrzebować|let=pozwolić|put=położyć|give=dawać|find=znajdować|tell=mówić komuś|ask=pytać|work=pracować|call=dzwonić|try=próbować|help=pomagać`.split('|').map(x=>x.split('=')));
const INDEX={};
function indexWord(w){
  const add=f=>{if(f)INDEX[fold(f).replace(/\.$/,'')]??=w;};
  add(w.en.replace(/^(to|a|an|the) /,''));
  w.forms.split(',').forEach(f=>add(f.trim()));
  [...w.ex.matchAll(/\[([^\]]+)\]/g)].forEach(m=>{if(!m[1].includes(' ')&&!MINI[fold(m[1])])add(m[1]);});
}
WORDS.forEach(indexWord);
/* skróty z apostrofem: pełna forma i znaczenie */
const SHORT=Object.fromEntries(`i'm=I am = jestem|you're=you are = jesteś, jesteście|he's=he is / he has = on jest, on ma|she's=she is / she has = ona jest, ona ma|it's=it is = to jest|we're=we are = jesteśmy|they're=they are = oni są|isn't=is not = nie jest|aren't=are not = nie jesteś, nie są|wasn't=was not = nie był, nie była|weren't=were not = nie byli|don't=do not = nie (przeczenie)|doesn't=does not = nie (przeczenie: he, she, it)|didn't=did not = nie (przeczenie w przeszłości)|can't=cannot = nie mogę, nie umiem|won't=will not = nie będzie|haven't=have not = nie (przeczenie z „have”)|hasn't=has not = nie (przeczenie z „has”)|i'd=I would = chętnie, poproszę|you'd=you would = byś, byście|i'll=I will = zaraz to zrobię, będę|you'll=you will = będziesz|he'll=he will = on będzie|she'll=she will = ona będzie|it'll=it will = to będzie|we'll=we will = będziemy|they'll=they will = oni będą|i've=I have = mam|you've=you have = masz, macie|we've=we have = mamy|let's=let us = zróbmy coś razem|there's=there is = jest (gdzieś)|that's=that is = to jest|what's=what is = co to jest, jaki jest|where's=where is = gdzie jest|who's=who is = kto jest|mustn't=must not = nie wolno|shouldn't=should not = nie należy|couldn't=could not = nie dało się|wouldn't=would not = nie (przeczenie z „would”)|o'clock=godzina (pełna): five o'clock = piąta`.split('|').map(x=>{const i=x.indexOf('=');return [x.slice(0,i),x.slice(i+1)];}));
/* słowa wyznaczamy w surowym tekście, a znaki na encje zamieniamy dopiero potem */
const tap=text=>String(text).split(/([A-Za-z]+(?:['’][A-Za-z]+)?)/).map((p,i)=>i%2?`<span class="w" data-w="${esc(p)}">${esc(p)}</span>`:esc(p)).join('');
function lookup(form){
  const short=SHORT[fold(form)];if(short)return {mini:short};
  const f=fold(form).replace(/'s$/,'');
  const stems=[f,f.replace(/ies$/,'y'),f.replace(/es$/,''),f.replace(/s$/,''),f.replace(/ed$/,''),f.replace(/ed$/,'e'),f.replace(/(.)\1ed$/,'$1'),f.replace(/ing$/,''),f.replace(/ing$/,'e'),f.replace(/(.)\1ing$/,'$1'),f.replace(/ly$/,''),f.replace(/er$/,''),f.replace(/est$/,'')];
  for(const s of stems){if(s.length>1&&INDEX[s])return {w:INDEX[s]};if(MINI[s])return {mini:MINI[s],s};}
  return null;
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2800);}
