'use strict';
const view=$('#view');
const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const NAV=[['start','Start','M3 11l9-8 9 8v10h-6v-6H9v6H3z'],['sciezka','Ścieżka','M5 21V4h11l-1.5 4L16 12H5'],['powtorki','Powtórki','M5 9a7 7 0 0112-3l2 2m0-4v4h-4M19 15a7 7 0 01-12 3l-2-2m0 4v-4h4'],['wiecej','Więcej','M4 6h16M4 12h16M4 18h16']];
$('#nav').innerHTML=NAV.map(([id,n,d])=>`<a href="#/${id}" data-id="${id}">${ic(d)}<span>${n}</span></a>`).join('');
/* „wróć” z ekranu z materiałem: w trakcie lekcji na start, po wejściu z jednostki do jednostki */
let FROM=null;
const up=back=>SES?'start':FROM?'jednostka/'+FROM:back;
const head=(t,sub,back)=>`<header class="ph">${back?`<a class="back" href="#/${back}">← wróć</a>`:''}<h1>${t}</h1>${sub?`<p>${sub}</p>`:''}</header>`;
const say=(t,slow)=>`<button class="icon" data-say="${esc(t)}" ${slow?'data-slow="1"':''} aria-label="Posłuchaj" title="Posłuchaj">${ic('M4 9h4l5-4v14l-5-4H4zM16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12')}</button>`;
/* tile = wiersz spokojnej listy (.list) z ikoną; karta główna jest na ekranie najwyżej jedna (.hero albo .lead) */
const tile=(href,t,d,extra='')=>`<a class="tile" href="${href}">${tileIcon(href)}<div><h3>${t}</h3><p>${d}</p>${extra}</div></a>`;
const bar=p=>`<div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>`;
const pr=w=>S.showPron&&w.pron?`<span class="pr">${esc(w.pron)}</span>`:'';
const plural=n=>n===1?'słówko':(n%10>=2&&n%10<=4&&(n%100<10||n%100>20))?'słówka':'słówek';

/* odliczanie przed czytaniem itp. kasuje się przy zmianie ekranu */
let WAIT=[];
const later=(fn,ms)=>WAIT.push(setTimeout(fn,ms));
const dropWaits=()=>{WAIT.forEach(clearTimeout);WAIT=[];};

/* ---------- lekcja dnia: kroki prowadzone jeden po drugim ---------- */
let SES=null;
/* przerwana lekcja: kroki i miejsce w kroku leżą w S.ses, ważne do końca dnia */
const keep=()=>{if(SES){S.ses={day:today(),at:Date.now(),steps:SES.steps,i:SES.i,w:SES.w||null};save();}};
const paused=()=>S.ses&&S.ses.day===today()&&Array.isArray(S.ses.steps)&&S.ses.steps[S.ses.i]?S.ses:null;
const here=()=>location.hash.replace(/^#\/?/,'');
const nextHref=()=>SES?(SES.i+1<SES.steps.length?SES.steps[SES.i+1]:'koniec'):null;
const stepBtn=()=>{const n=nextHref();return n?`<a class="btn primary big" href="#/${n}">Dalej →</a>`:'';};
/* @@CZESCI: stała lista części jednostki; następna jednostka zaczyna się po przejściu wszystkich.
   Znaczniki w S.seen: g: gramatyka, d: dialog, r: czytanka, w: wymowa, t: zdania, m: mówienie, l: luki, p: pisanie */
function unitParts(u){
  const title=(list,id)=>(list.find(x=>x.id===id)||{}).title||'';
  const p=[{n:'Słówka',d:`${deckWords(u.deck).length} ${plural(deckWords(u.deck).length)}, poznane: ${deckWords(u.deck).length-newWords(u.deck).length}`,done:!newWords(u.deck).length,href:(newWords(u.deck).length?'fiszki/unit:'+u.id:'fiszki/'+u.deck),step:'fiszki/unit:'+u.id}];
  if(u.snd){const [k,i]=u.snd.split('/');p.push({n:'Wymowa',d:k==='dzwieki'?SOUNDS[i][0]:k==='alfabet'?'Alfabet i literowanie':'Podobne słowa',done:!!S.seen['w:'+u.snd],href:'wymowa/'+u.snd});}
  [u.gram,u.gram2].filter(Boolean).forEach(g=>p.push({n:'Gramatyka',d:title(GRAMMAR,g),done:!!S.seen['g:'+g],href:'gram/'+g}));
  if(u.dlg)p.push({n:'Dialog',d:title(DLG,u.dlg),done:!!S.seen['d:'+u.dlg],href:'dialogi/'+u.dlg});
  if(u.read)p.push({n:'Czytanka',d:title(READINGS,u.read),done:!!S.seen['r:'+u.read],href:'czytanki/'+u.read});
  p.push({n:'Zdania do przetłumaczenia',d:'krótkie zdania z poznanych słówek',done:!!S.seen['t:'+u.id],href:'tlumacz/'+u.set+'/'+u.id,afterWords:true});
  p.push({n:'Mówienie',d:'posłuchaj i powiedz na głos',done:!!S.seen['m:'+u.id],href:'cwicz/mow/'+u.id,afterWords:true});
  p.push({n:'Luki w zdaniach',d:'wybierz brakujące słowo',done:!!S.seen['l:'+u.deck],href:'cwicz/luki/'+u.deck,afterWords:true});
  p.push({n:'Pisanie słówek',d:'po polsku → po angielsku',done:!!S.seen['p:'+u.deck],href:'cwicz/pisz/'+u.deck,afterWords:true});
  return p;
}
/* S.fin: jednostki już zaliczone; dopisane później słówka lub części ich nie cofają */
const unitDone=u=>{if(!S.fin[u.id]&&unitParts(u).every(x=>x.done)){S.fin[u.id]=1;save();}return !!S.fin[u.id];};
const currentUnit=()=>UNITS.find(u=>!unitDone(u))||null;
const partText=u=>{const p=unitParts(u),i=p.findIndex(x=>!x.done);return `część ${i<0?p.length:i+1} z ${p.length}`;};
const seen=key=>{S.seen[key]=1;save();};
/* materiał zalicza się po „Dalej” na końcu ekranu, nie po samym wejściu */
const doneOn=key=>$$('[data-done]',view).forEach(a=>a.addEventListener('click',()=>seen(key)));
/* przycisk na końcu materiału: w lekcji „Dalej”, poza nią „Gotowe” */
const endBtn=list=>SES?stepBtn().replace('<a ','<a data-done '):`<a data-done class="btn primary big wide" href="#/${FROM?'jednostka/'+FROM:list}">Gotowe</a>`;
/* słówka dopisane do jednostek, które są już za nami: po kilka przy okazji lekcji */
const extraWords=()=>UNITS.filter(u=>S.fin[u.id]).flatMap(u=>newWords(u.deck));
function startLesson(){
  const u=currentUnit(),steps=[],fresh=u?newWords(u.deck).length:0;
  /* układ lekcji: powtórka, nowe słówka, trening tych słówek, jedna część jednostki (dwie, gdy słówka już poznane) */
  if(!S.seen['w:zapis'])steps.push('wymowa/zapis');
  if(dueWords().length)steps.push('fiszki/due');
  if(fresh)steps.push('fiszki/unit:'+u.id,'cwicz/dzis');else if(extraWords().length)steps.push('fiszki/extra','cwicz/dzis');
  if(u)unitParts(u).slice(1).filter(x=>!x.done&&!(x.afterWords&&fresh)).slice(0,fresh?1:2).forEach(x=>steps.push(x.href));
  if(!steps.length)steps.push('tlumacz/mix');
  SES={steps,i:0};keep();location.hash='#/'+steps[0];
}
function finish(title,msg,back,again=true){
  const n=nextHref();
  document.body.classList.remove('study');
  if(SES){SES.w={route:here(),done:[title,msg,back]};keep();}
  view.innerHTML=head(title,'',up(back||'start'))+`<div class="card center"><p class="big">${msg}</p><div class="row center">${n?stepBtn():`<a class="btn primary big" href="#/${FROM?'jednostka/'+FROM:'start'}">${FROM?'Wróć do jednostki':'Na start'}</a>${back&&again?`<button class="btn big" id="again">Jeszcze raz</button>`:''}`}</div></div>`;
  const a=$('#again');if(a)a.onclick=route; /* ten sam adres, więc to samo ćwiczenie od nowa */
}
const vKoniec=()=>{
  if(SES){S.met[today()]=1;save();} /* skończona lekcja zalicza dzień */
  SES=null;delete S.ses;save();
  const st=streak();
  view.innerHTML=head('Lekcja zrobiona','','start')+`<div class="card center"><div class="tick" aria-hidden="true">${ic('M5 12l5 5 9-10')}</div><p class="big">Dobra robota. Na dziś wystarczy, ale możesz zrobić więcej.</p>${st?`<p class="muted">Dni nauki z rzędu: ${st}.</p>`:''}
  <div class="row center"><a class="btn primary big" href="#/start">Na start</a><a class="btn big" href="#/cwicz">Dodatkowe ćwiczenia</a></div></div>`;};

/* @@KOPIA: łagodne przypomnienie o kopii postępów raz na 2 tygodnie */
function backup(){
  S.backupAt=Date.now();S.remindDay=null;save();
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='angielski-'+today()+'.json';a.click();
}
/* kopia z tej apki ma słownik srs i słownik days; inny plik nie może nadpisać postępów */
function readBackup(t){
  const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
  try{const d=JSON.parse(t);return obj(d)&&obj(d.srs)&&obj(d.days)?Object.assign(structuredClone(DEFAULT),d):null;}catch(e){return null;}
}
function backupDue(){
  if(!Object.keys(S.srs).length)return false;
  if(S.remindDay===today())return true;
  const first=Object.keys(S.days).sort()[0],since=first?new Date(first+'T12:00').getTime():Date.now();
  if(Date.now()-Math.max(since,S.backupAt||0,S.remindAt||0)<14*DAY)return false;
  S.remindAt=Date.now();S.remindDay=today();save();return true;
}

/* przed wczytaniem kopii: dwie liczby obok siebie i decyzja; nic się nie zapisuje bez „Wczytaj kopię” */
const words=(n,one,few,many)=>n===1?one:(n%10>=2&&n%10<=4&&(n%100<10||n%100>20))?few:many;
const lastDay=d=>Object.keys(d.days).sort().pop()||'';
function askImport(copy){
  const now=Object.keys(S.srs),then=Object.keys(copy.srs),lost=now.filter(id=>!copy.srs[id]).length;
  const when=copy.backupAt?today(new Date(copy.backupAt)):lastDay(copy);
  const date=when?'z '+new Date(when+'T12:00').toLocaleDateString('pl-PL',{day:'numeric',month:'long'}):'';
  const older=when&&when<lastDay(S);
  const col=(t,n,d,cls='')=>`<div><p class="muted">${t}</p><b class="${cls}">${n}</b><p>${plural(n)}</p><p class="muted">${d}</p></div>`;
  view.innerHTML=head('Wczytać tę kopię?','')+`<div class="card center"><div class="compare">${col('w telefonie',now.length,'')}${col('w kopii',then.length,date,then.length<now.length?'less':'')}</div>
    <p>${older?'Kopia jest starsza. ':''}${lost?`Po wczytaniu ${words(lost,'zniknie','znikną','zniknie')} ${lost} ${plural(lost)}.`:'Żadne słówko nie zniknie.'}</p>
    <div class="acts"><button class="btn primary big wide" id="keep">Zostaw, jak jest</button><button class="btn danger big wide" id="load">Wczytaj kopię</button></div></div>`;
  window.scrollTo(0,0);
  $('#keep').onclick=route;
  $('#load').onclick=()=>{$('#load').disabled=true;S=copy;save();toast('Wczytano.');setTimeout(()=>location.reload(),600);};
}

/* ================= PIERWSZE URUCHOMIENIE ================= */
const HOWTO=`<details class="howto"><summary>Dodaj aplikację na ekran telefonu</summary>
  <h3>iPhone (przeglądarka Safari)</h3><ol><li>Stuknij przycisk „Udostępnij” (kwadrat ze strzałką w górę). Czasem chowa się pod trzema kropkami.</li><li>Wybierz „Do ekranu początkowego”.</li><li>Stuknij „Dodaj”.</li></ol>
  <h3>Android (przeglądarka Chrome)</h3><ol><li>Stuknij trzy kropki w prawym górnym rogu.</li><li>Wybierz „Dodaj do ekranu głównego” albo „Zainstaluj aplikację”.</li><li>Potwierdź.</li></ol>
  <p class="muted">Potem otwieraj aplikację z nowej ikony. Najlepiej zrobić to przed pierwszą lekcją, bo na iPhonie ikona ma osobne postępy.</p></details>`;
const standalone=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const firstRun=()=>!S.intro&&!Object.keys(S.srs).length&&!Object.keys(S.days).length;
function vPowitanie(step=1){
  document.body.classList.add('intro');window.scrollTo(0,0);
  const top=(t)=>`<header class="ph">${step>1?'<button class="back" id="prev">← wróć</button>':''}<p class="muted">Krok ${step} z 3</p><h1>${t}</h1></header>`;
  if(step===1){
    view.innerHTML=top('Dzień dobry!')+`<div class="card"><p>To nauka angielskiego od zera, po kawałku: słówka z wymową zapisaną po polsku, krótkie zdania i rozmowy.</p><p>Wystarczy jedna lekcja dziennie. Bez pośpiechu i bez ocen.</p></div>${standalone()?'':HOWTO}<button class="btn primary big wide" id="next">Dalej</button>`;
  }else if(step===2){
    view.innerHTML=top('Sprawdźmy głos')+`<div class="card center"><button class="btn big" id="play">Odtwórz</button><p class="big ask">Słyszysz „Hello”?</p><p class="note" id="help" hidden>Zrób głośniej, wyłącz tryb cichy (na iPhonie przełącznik z boku) i stuknij „Odtwórz” jeszcze raz. Bez głosu też można się uczyć.</p></div>
    <div class="acts"><button class="btn primary big wide" id="next">Tak, słyszę</button><button class="btn wide" id="no">Nie słyszę</button></div>`;
    $('#play').onclick=()=>speak('Hello');
    $('#no').onclick=()=>{$('#help').hidden=false;$('#no').hidden=true;$('#next').textContent='Dalej';};
    later(()=>{if($('#play'))speak('Hello');},350);
  }else{
    view.innerHTML=top('Wielkość tekstu')+`<div class="flash open"><div class="en">hello</div><span class="pr">heloł</span><div class="ans">cześć, dzień dobry</div></div>
    <div class="sizes">${['Mały','Średni','Duży','Bardzo duży'].map((n,i)=>`<button class="btn ${S.fs===i?'on':''}" data-fs="${i}">${n}</button>`).join('')}</div>
    <button class="btn warm big wide" id="next">Zaczynamy pierwszą lekcję</button>`;
    $$('[data-fs]').forEach(b=>b.onclick=()=>{S.fs=+b.dataset.fs;applyFs();save();$$('[data-fs]').forEach(x=>x.classList.toggle('on',x===b));});
  }
  const prev=$('#prev');if(prev)prev.onclick=()=>vPowitanie(step-1);
  $('#next').onclick=()=>{dropWaits();if(step<3)return vPowitanie(step+1);S.intro=1;save();document.body.classList.remove('intro');startLesson();};
}

/* ================= START ================= */
/* kropki części jednostki: zrobione, bieżąca, reszta */
const dots=parts=>{const cur=parts.findIndex(x=>!x.done);return `<div class="dots" aria-hidden="true">${parts.map((x,i)=>`<i class="${x.done?'done':i===cur?'cur':''}"></i>`).join('')}</div>`;};
/* przerwana dziś lekcja: co zostało i od którego miejsca */
function pausedHero(p){
  const w=p.w&&p.w.route===p.steps[p.i]?p.w:null,left=p.steps.length-p.i-(w&&w.done?1:0);
  const title=!left?'Został sam koniec':left===1?'Został 1 krok':(left%10>=2&&left%10<=4&&(left%100<10||left%100>20))?`Zostały ${left} kroki`:`Zostało ${left} kroków`;
  const at=new Date(p.at).toLocaleTimeString('pl-PL',{hour:'numeric',minute:'2-digit'});
  const words=w&&w.q&&(w.phase==='learn'?w.learn.length:w.q.length);
  return `<section class="hero"><small>Lekcja przerwana o ${at}</small><h1>${title}</h1>
    ${words?`<p>${w.route==='fiszki/due'?'Powtórka':'Słówka'}: ${w.i} z ${words} za Tobą.</p>`:''}<button class="btn warm big wide" id="go">Dokończ lekcję</button></section>
    <button class="btn wide" id="restart">Zacznij od początku</button>`;
}
function resumeLesson(){
  const p=paused();if(!p)return startLesson();
  SES={steps:p.steps,i:p.i,w:p.w};
  let h=p.steps[p.i];
  if(p.w&&p.w.route===h&&p.w.done){if(p.i+1<p.steps.length){SES.i++;SES.w=null;h=p.steps[SES.i];}else h='koniec';}
  location.hash='#/'+h;
}
const vStart=()=>{
  if(firstRun())return vPowitanie();
  const u=currentUnit(),due=dueWords().length,st=streak();
  const p=paused();
  view.innerHTML=(p?pausedHero(p):`<section class="hero"><small>${new Date().toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})}</small>
    <h1>Dzień dobry!</h1>
    <p>${u?`Dziś: jednostka ${u.n}, „${esc(u.title)}”, ${partText(u)}.`:'Wszystkie jednostki za Tobą. Zostają powtórki.'}</p>${u?dots(unitParts(u)):''}
    <button class="btn warm big wide" id="go">Dzisiejsza lekcja</button>
    ${S.met[today()]?'<p class="mini">Dzisiejsza lekcja zrobiona.</p>':''}</section>`)+`
  <section class="stats">
    <div><b>${st}</b><span>${st===1?'dzień nauki z rzędu':'dni nauki z rzędu'}</span></div>
    <div><b>${Object.keys(S.srs).length}</b><span>poznanych słówek</span></div>
    <a href="#/powtorki"><b>${due}</b><span>do powtórki</span></a></section>
  ${backupDue()?'<section class="card remind"><p>Warto co jakiś czas zapisać kopię postępów, żeby nic nie przepadło.</p><button class="btn wide" id="bk">Zapisz kopię</button></section>':''}
  <div class="list">${tile('#/sciezka','Cała ścieżka',UNITS.length+' jednostek od zera do B1')}${tile('#/wymowa','Wymowa','alfabet, trudne dźwięki')}</div>
  ${storageOk?'':'<p class="note">Przeglądarka nie pozwala zapisać postępów.</p>'}`;
  $('#go').onclick=p?resumeLesson:startLesson;
  const re=$('#restart');if(re)re.onclick=startLesson;
  const bk=$('#bk');if(bk)bk.onclick=()=>{backup();$('.remind').remove();toast('Kopia zapisana w pobranych plikach.');};
};

/* ================= ŚCIEŻKA ================= */
const LVL={A0:'Zaczynamy od zera (A0)',A1:'Podstawy (A1)',A2:'Coraz swobodniej (A2)',B1:'Rozmowa (B1)'};
/* @@DROGA: ścieżka jako droga: przebyty odcinek w kolorze, „tu jesteś” jako jedyna karta, dalej spokojne wiersze */
const vSciezka=()=>{
  const nu=currentUnit(),at=nu?nu.n:UNITS.length+1;let html=head('Ścieżka nauki','Idź po kolei. Możesz też wejść w dowolną jednostkę.')+'<ol class="road">';
  ['A0','A1','A2','B1'].forEach(l=>{
    const us=UNITS.filter(u=>u.lvl===l);
    html+=`<li class="sign ${us[0].n<=at?'past':''}"><h2>${LVL[l]}</h2></li>`+us.map(u=>{
      const parts=unitParts(u),n=parts.filter(x=>x.done).length,done=unitDone(u),on=nu&&nu.id===u.id;
      const inner=`<h3>${esc(u.title)}</h3><p>${esc(u.info)}</p>`;
      return `<li class="${u.n<at?'past':on?'cur':''}"><a class="stop ${on?'card':''}" href="#/jednostka/${u.id}" ${on?'aria-current="step"':''}><span class="no ${done?'done':''}">${done?'✓':u.n}</span><div>${on?`<p class="here">Tu jesteś, ${partText(u)}</p>`:''}${inner}${on?dots(parts):n&&!done?`<p class="here">zrobione ${n} z ${parts.length}</p>`:''}</div></a></li>`;}).join('')+`<li class="${us[us.length-1].n<at?'past':''}"><a class="stop" href="#/cwicz/poziom/${l}"><span class="no">↻</span><div><h3>Powtórka poziomu ${l}</h3><p>15 zadań z całego poziomu</p></div></a></li>`;
  });
  view.innerHTML=html+`<li class="sign end ${nu?'':'past'}"><h2>${svgIc('flag')} Cel: swobodna rozmowa (B1)</h2></li></ol>`;
  if(nu&&nu.n>2&&POS.sciezka===undefined)setTimeout(()=>{const c=$('.road .cur');if(c)window.scrollTo(0,c.offsetTop-140);},0);
};
const vJednostka=id=>{
  const u=UNITS.find(x=>x.id===id);if(!u)return go('sciezka');
  const parts=unitParts(u),fresh=newWords(u.deck).length,next=parts.find(x=>!x.done&&!(x.afterWords&&fresh));
  const PI={'Słówka':'cards','Gramatyka':'gram','Dialog':'chat','Czytanka':'doc','Zdania do przetłumaczenia':'swap','Wymowa':'wave','Mówienie':'mic','Luki w zdaniach':'gap','Pisanie słówek':'pen'};
  view.innerHTML=head(`${u.n}. ${esc(u.title)}`,esc(u.info),'sciezka')+
  (next?`<section class="card lead"><p class="here">${partText(u)[0].toUpperCase()+partText(u).slice(1)}</p><h2>${next.n}</h2><p>${esc(next.d)}</p>${dots(parts)}<a class="btn primary big wide" href="#/${next.href}">${next.n==='Słówka'&&learned(u.deck)?'Uczymy się dalej':'Zaczynamy'}</a></section>`:'<p class="ok big">Jednostka zrobiona.</p>')+
  `<ol class="list parts">${parts.map((x,i)=>`<li><a class="tile ${x.done?'done':''}" href="#/${x.href}"><span class="ti">${svgIc(PI[x.n])}</span><div><h3><span class="nr">${i+1}.</span> ${x.n}</h3><p>${esc(x.d)}</p></div><span class="no small ${x.done?'done':''}">${x.done?'✓':''}</span>${x.done?'<span class="sr">zrobione</span>':''}</a></li>`).join('')}
  <li><a class="tile" href="#/slowka/${u.deck}"><span class="ti">${svgIc('list')}</span><div><h3>Lista słówek</h3><p>wszystkie z wymową</p></div></a></li></ol>`;
};

/* ================= SŁÓWKA ================= */
/* szukanie bez ogonków: „zona” znajduje „żona” */
const plain=s=>fold(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
const starBtn=w=>`<button class="mini star ${S.stars[w.id]?'on':''}" data-star="${esc(w.id)}" aria-label="Zapamiętaj na liście moich słówek">★</button>`;
const wordRow=w=>`<li><div>${say(w.en)}<span><b>${esc(w.en)}</b> ${pr(w)}${w.forms?` <em>(${esc(w.forms)})</em>`:''}<br>${esc(w.pl)}${w.ex?`<small>${tap(w.ex.replace(/[\[\]]/g,''))}</small>`:''}</span></div>${starBtn(w)}</li>`;
const vSlowka=id=>{
  if(id){
    const d=id==='my'?{name:'Moje słówka'}:deckInfo(id);if(!d)return go('slowka');
    const ws=deckWords(id);
    if(id==='my'&&!ws.length){view.innerHTML=head(esc(d.name),'',up('slowka'))+`<div class="card"><p>Nie ma tu jeszcze żadnych słówek.</p><p>Żeby dodać słówko, stuknij gwiazdkę ★ obok niego na liście słówek albo w dymku po dotknięciu słowa w tekście.</p></div><a class="btn primary big wide" href="#/slowka">Wszystkie słówka</a>`;return;}
    view.innerHTML=head(esc(d.name),ws.length+' '+plural(ws.length),up('slowka'))+`<div class="acts"><a class="btn primary big wide" href="#/fiszki/${id}">Fiszki</a><div class="cols"><a class="btn" href="#/cwicz/luki/${id}">Luki</a><a class="btn" href="#/cwicz/pary/${id}">Pary</a><a class="btn" href="#/cwicz/pisz/${id}">Pisanie</a></div></div><ul class="words">${ws.map(wordRow).join('')}</ul>`;
    return;
  }
  view.innerHTML=head('Słówka','Fiszki powtarzają się w odpowiednich odstępach czasu, żeby zostały w głowie.','wiecej')+
  `<div class="acts"><div class="cols"><a class="btn ${dueWords().length?'primary':''}" href="#/fiszki/due">Powtórki (${dueWords().length})</a><a class="btn" href="#/slowka/my">Moje (${deckWords('my').length})</a></div></div>
  <input id="q" class="search" placeholder="Szukaj po polsku lub angielsku…" aria-label="Szukaj"><ul class="words" id="found"></ul>
  <div class="list" id="decks">${VOCAB.map(d=>{const ws=deckWords(d.id);return tile('#/slowka/'+d.id,esc(d.name),`${d.icon} · ${ws.length} ${plural(ws.length)}`,bar(ws.length?solid(d.id)/ws.length:0));}).join('')}</div>`;
  $('#q').oninput=e=>{const q=plain(e.target.value.trim());$('#decks').hidden=q.length>=2;
    $('#found').innerHTML=q.length<2?'':WORDS.filter(w=>plain(w.en+' '+w.pl).includes(q)).slice(0,30).map(wordRow).join('')||'<li>Nic nie znaleziono.</li>';};
};

/* ---------- fiszki ---------- */
/* długie hasło dostaje mniejszą czcionkę, żeby zmieściło się w karcie */
const fit=()=>$$('.flash .en,.flash .ans',view).forEach(e=>{e.style.fontSize='';e.style.overflowWrap='normal'; /* bez łamania, żeby było widać, że wystaje */
  for(let px=parseFloat(getComputedStyle(e).fontSize);e.scrollWidth>e.clientWidth&&px>16;)e.style.fontSize=--px+'px';
  e.style.overflowWrap='';});
const vFiszki=(src='due')=>{
  let learn=[],q;
  if(src==='due')q=shuffle(dueWords()).slice(0,15);
  else if(src.startsWith('unit:')){const u=UNITS.find(x=>x.id===src.slice(5));learn=newWords(u.deck).slice(0,S.newN);q=[];}
  else if(src==='new'||src==='extra'){learn=(src==='extra'?extraWords():newWords('all')).slice(0,S.newN);q=[];}
  else q=shuffle(deckWords(src)).sort((a,b)=>(S.srs[a.id]?.due||0)-(S.srs[b.id]?.due||0)).slice(0,20);
  const mine=SES&&SES.steps[SES.i]===here(),old=mine&&SES.w&&SES.w.route===here()&&SES.w.q?SES.w:null;
  const byId=a=>a.map(id=>BY_ID[id]).filter(Boolean);
  if(old){learn=byId(old.learn);q=byId(old.q);}
  if(!learn.length&&!q.length)return finish('Nic na teraz','Nie ma tu nic do ćwiczenia.',src==='due'?'powtorki':'slowka',false);
  const list=src==='due'?'powtorki':src.startsWith('unit:')||src==='new'||src==='extra'?'slowka':'slowka/'+src;
  let i=0,shown=false,phase=learn.length?'learn':'test',total=0;
  if(phase==='test')total=q.length;
  if(old){i=old.i;phase=old.phase;total=old.total;}
  const mark=()=>{if(!mine||!SES)return;SES.w={route:here(),phase,i,total,learn:learn.map(w=>w.id),q:q.map(w=>w.id)};keep();};
  /* słówko dobrze znane (przerwa ponad 6 dni) wraca od strony polskiej: trzeba je samemu powiedzieć */
  const rev=w=>S.rev||(phase==='test'&&(S.srs[w.id]?.ivl||0)>6);
  const sideA=w=>rev(w)?esc(w.pl):`${esc(w.en)} ${say(w.en)}${pr(w)}`;
  const back=w=>`<div class="ans">${rev(w)?`${esc(w.en)} ${say(w.en)}${pr(w)}`:esc(w.pl)}</div>${w.forms?`<em>formy: ${esc(w.forms)}</em>`:''}${w.ex?`<p class="exq">${tap(w.ex.replace(/[\[\]]/g,''))} ${say(w.ex)}</p><p class="muted">${esc(w.expl)}</p>`:''}`;
  /* nauka bez dolnego menu: krzyżyk, pasek postępu i przyciski zawsze w tym samym miejscu */
  const study=(label,done,n,card,btns)=>{
    document.body.classList.add('study');
    view.innerHTML=`<header class="sh"><a class="back x" href="#/${up(list)}" aria-label="Zamknij">${ic('M6 6l12 12M18 6L6 18')}</a>
      <div class="dots" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k<done?'done':k===done?'cur':''}"></i>`).join('')}</div><span class="muted">${done+1} z ${n}</span></header>
      <h1 class="sr">${label}</h1>${card}<div class="dock">${btns}</div>`;
  };
  let seenCard=null;
  const top_=key=>{if(key!==seenCard){seenCard=key;window.scrollTo(0,0);}};
  const draw=()=>{
    if(phase==='learn'){
      if(i>=learn.length){phase='test';S.fresh=learn.map(w=>w.id);save();q=shuffle(learn);total=q.length;i=0;shown=false;return draw();}
      const w=learn[i];mark();
      study('Poznajemy nowe słówka',i,learn.length,`<div class="flash open">${pic(w)}<div class="en">${esc(w.en)} ${say(w.en)}</div>${pr(w)}<hr><div class="ans">${esc(w.pl)}</div>${w.forms?`<em>formy: ${esc(w.forms)}</em>`:''}${w.ex?`<p class="exq">${tap(w.ex.replace(/[\[\]]/g,''))} ${say(w.ex)}</p><p class="muted">${esc(w.expl)}</p>`:''}</div>`,
      `<button class="btn primary big wide" id="nx">${i+1<learn.length?'Dalej':'Sprawdźmy, co zostało w głowie'}</button>`);
      top_('l'+i);fit();$('#nx').onclick=()=>{i++;draw();};later(()=>speak(w.en),250);return;
    }
    if(i>=q.length)return finish('Sesja skończona',`Przećwiczone słówka: ${total}.`,list);
    const w=q[i];mark();
    study('Fiszki',i,q.length,`<div class="flash ${shown?'open':''}" id="flash" tabindex="0" ${shown?'':'role="button" aria-label="Pokaż odpowiedź"'}>${shown||rev(w)?pic(w):''}<div class="en">${sideA(w)}</div>
    ${shown?`<hr>${back(w)}`:`<p class="muted">${rev(w)?'Powiedz to po angielsku, potem sprawdź.':'Dotknij karty, żeby zobaczyć odpowiedź.'}</p>`}</div>`,
    shown?`<div class="grades"><button class="btn g0 big" data-g="0">Nie wiem</button><button class="btn g2 big" data-g="2">Wiem</button></div>`:`<button class="btn primary big wide" id="rv">Pokaż odpowiedź</button>`);
    top_('t'+i);fit();const rv=$('#rv');if(rv)rv.onclick=()=>{shown=true;draw();};
    $('#flash').onclick=e=>{if(!e.target.closest('button,.w')&&!shown){shown=true;draw();}};
    $('#flash').onkeydown=e=>{if(e.target===e.currentTarget&&!shown&&(e.key==='Enter'||e.key===' ')){e.preventDefault();shown=true;draw();}};
    $$('[data-g]').forEach(b=>b.onclick=()=>{const g=+b.dataset.g;rate(w.id,g);if(g===0&&q.length<total*2)q.push(w);i++;shown=false;draw();});
  };
  draw();
};

/* ================= ĆWICZENIA ================= */
function run(title,back,items,render,done){
  /* pomyłka wraca raz na końcu; wynik liczy pierwszą próbę */
  items=[...items];const n=items.length;let i=0,pts=0;
  if(!n)return finish('Nic na teraz','Nie ma tu nic do ćwiczenia.',back,false);
  const next=ok=>{if(i<n){pts+=ok?1:0;if(!ok)items.push(items[i]);}track(1);i++;step();};
  const step=()=>{
    if(i>=items.length){if(done)done();return finish('Gotowe',pts===n?'Wszystko dobrze!':`Dobrze za pierwszym razem: ${pts} z ${n}.`,back);}
    view.innerHTML=head(title,i<n?`${i+1} z ${n}`:`Jeszcze raz to, co się nie udało: ${i-n+1} z ${items.length-n}`,back.includes('/')?back:up(back))+'<div class="card" id="box"></div>';
    render(items[i],$('#box'),next);
  };
  step();
}
function after(box,ok,html,next){
  $$('.acts',box).forEach(x=>x.hidden=true);
  /* wynik wysuwa się od dołu, pytanie i odpowiedzi stoją w miejscu; przewija się tylko sam panel */
  box.insertAdjacentHTML('beforeend',`<div class="res sheet ${ok?'good':'wrong'}" role="status"><div class="body"><p class="verdict">${ok==='typo'?'Dobrze, tylko literówka':ok?'Dobrze!':'Jeszcze nie'}</p>${html||''}</div><button class="btn primary big wide" id="nx">Dalej</button></div>`);
  const b=$('#nx');b.onclick=()=>{next(ok);window.scrollTo(0,0);};b.focus({preventScroll:true});
}
function choice(box,prompt,opts,ans,next,extra){
  box.innerHTML=`<p class="prompt">${prompt}</p><div class="opts">${shuffle(opts).map(o=>`<button class="btn opt big" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  $$('.opt',box).forEach(b=>b.onclick=()=>{
    $$('.opt',box).forEach(x=>{x.disabled=true;if(x.dataset.o===ans)x.classList.add('right');});
    const ok=b.dataset.o===ans;if(!ok)b.classList.add('wrongo');after(box,ok,typeof extra==='function'?extra(b.dataset.o):extra||'',next);});
}
const poolWords=deck=>{
  if(deck==='learned'||!deck){const l=WORDS.filter(w=>S.srs[w.id]);return l.length>=6?l:deckWords('a0');}
  return deckWords(deck);
};
/* @@ZNANE: zadania losują się tylko z materiału jednostek do bieżącej włącznie */
const knownSent=()=>{
  const u=currentUnit(),last=UNITS.reduce((m,x)=>newWords(x.deck).length<deckWords(x.deck).length?x.n:m,0);
  const sets=new Set(UNITS.slice(0,u?Math.max(u.n,last):UNITS.length).map(x=>x.set));return SENT.filter(s=>sets.has(s.set));};
/* wielka litera na początku zdania nie może zdradzać odpowiedzi */
const gapWord=w=>{const g=(w.ex.match(/\[([^\]]+)\]/)||[])[1];return g&&/^[a-z]/.test(w.en)?g[0].toLowerCase()+g.slice(1):g;};
/* błędne odpowiedzi: poznane słówka, najpierw z tej samej talii, bez synonimów */
function gapOthers(w){
  const out=[],taken=new Set([fold(gapWord(w))]);
  const add=ws=>shuffle(ws).forEach(x=>{const g=gapWord(x);if(g&&out.length<3&&!taken.has(fold(g))&&!synonyms(w,x)){out.push(g);taken.add(fold(g));}});
  const known=WORDS.filter(x=>S.srs[x.id]);
  add(known.filter(x=>x.deck===w.deck));add(known);add(deckWords('a0'));
  return out;
}
/* ćwiczenie jednego słówka: hear = ze słuchu, en = po angielsku, gap = luka w zdaniu */
function others(w,f){
  const out=[],taken=new Set([fold(f(w))]);
  const add=ws=>shuffle(ws).forEach(x=>{if(out.length<3&&!taken.has(fold(f(x)))&&!synonyms(w,x)){out.push(f(x));taken.add(fold(f(x)));}});
  const known=WORDS.filter(x=>S.srs[x.id]);
  add(known.filter(x=>x.deck===w.deck));add(known);add(deckWords('a0'));
  return out;
}
const hasVoice='speechSynthesis' in window;
function wordTask({w,t},box,next){
  const model=`<p class="model">${esc(w.en)} ${say(w.en)}${pr(w)}</p><p class="muted">${esc(w.pl)}</p>`;
  if(t==='hear'&&hasVoice){
    choice(box,`Co słyszysz? ${say(w.en)}`,[w.pl,...others(w,x=>x.pl)],w.pl,next,model);later(()=>speak(w.en),300);
  }else if(t==='gap'){
    const ans=gapWord(w);
    choice(box,`${esc(w.ex.replace(/\[[^\]]+\]/,'_____'))}<br><small class="muted">${esc(w.expl)}</small>`,[ans,...gapOthers(w)],ans,next,`<p class="model">${esc(w.ex.replace(/[\[\]]/g,''))} ${say(w.ex)}</p>`);
  }else choice(box,`Jak to jest po angielsku?<br><b>${esc(w.pl)}</b>`,[w.en,...others(w,x=>x.en)],w.en,next,model);
}
const vCwicz=(kind,deck)=>{
  if(!kind){
    view.innerHTML=head('Ćwiczenia','Wybierz, co chcesz robić. Słówka są z tego, co już poznano.','wiecej')+`<div class="list">
    ${tile('#/cwicz/rozumiem','Słuchanie','słuchasz zdania i wybierasz, co znaczy')}
    ${tile('#/cwicz/mow','Mówienie','słuchasz i mówisz na głos')}
    ${tile('#/cwicz/luki','Luki w zdaniach','wybierz brakujące słowo')}
    ${tile('#/cwicz/pisz','Pisanie słówek','po polsku → po angielsku')}
    ${tile('#/cwicz/sluch','Dyktando','słuchasz zdania i je zapisujesz')}
    ${tile('#/cwicz/szyk','Układanie zdań','ułóż słowa we właściwej kolejności')}
    ${tile('#/cwicz/pary','Pary','połącz angielskie słowo z polskim')}
    ${tile('#/cwicz/rozmowa','Co odpowiesz?','wybierz odpowiedź w rozmowie')}
    ${tile('#/cwicz/czas','Czasowniki nieregularne','go – went – gone')}
    ${tile('#/tlumacz','Tłumaczenie zdań','napisz po angielsku')}
    ${tile('#/wymowa','Wymowa','alfabet i trudne dźwięki')}</div>`;return;
  }
  const ws=poolWords(deck);
  if(kind==='dzis'){
    /* trening po nowych słówkach: każde dwa razy, za każdym razem inaczej */
    let f=S.fresh.map(id=>BY_ID[id]).filter(Boolean);if(!f.length)f=shuffle(poolWords()).slice(0,6);
    const T=['hear','en','gap'];
    const items=[...shuffle(f).map((w,i)=>({w,t:T[i%2]})),...shuffle(f).map(w=>({w,t:'gap'}))];
    run('Trening nowych słówek','cwicz',items,wordTask);
  }else if(kind==='poziom'){
    const us=UNITS.filter(u=>u.lvl===deck);if(!us.length)return go('sciezka');
    const T=['hear','en','gap'],items=shuffle(us.flatMap(u=>shuffle(deckWords(u.deck)).slice(0,3))).slice(0,15).map((w,i)=>({w,t:T[i%3]}));
    run('Powtórka poziomu '+deck,'sciezka',items,wordTask);
  }else if(kind==='rozumiem'){
    const ks=knownSent();
    run('Słuchanie','cwicz',shuffle(ks).slice(0,6),(s,box,next)=>{
      const opts=[s.pl,...shuffle(ks.filter(x=>x!==s)).slice(0,2).map(x=>x.pl)];
      choice(box,`Co znaczy to zdanie? ${say(s.en[0])}`,opts,s.pl,next,`<p class="model">${tap(s.en[0])} ${say(s.en[0])}</p>`);
      $('.prompt',box).insertAdjacentHTML('beforeend',` <button class="btn mini" data-say="${esc(s.en[0])}" data-slow="1">Wolniej</button>`);
      later(()=>speak(s.en[0]),300);
    });
  }else if(kind==='mow'){
    const own=deck&&SENT.filter(s=>s.set===deck),items=shuffle(own&&own.length?own:knownSent()).slice(0,5);
    run('Mówienie','cwicz',items,(s,box,next)=>{
      const en=s.en[0];
      box.innerHTML=`<p class="prompt">Posłuchaj i powiedz na głos.</p><p class="big">${tap(en)}</p><p class="muted">${esc(s.pl)}</p><div class="row">${say(en)}<button class="btn" data-say="${esc(en)}" data-slow="1">Wolniej</button></div><div id="heard" role="status"></div><div class="acts">${SR?'<button class="btn primary big wide" id="mic">Powiedz do telefonu</button>':''}<button class="btn ${SR?'':'primary big'} wide" id="ok">${SR?'Dalej bez sprawdzania':'Powiedziane, dalej'}</button></div>`;
      later(()=>speak(en),300);
      $('#ok').onclick=()=>next(true);
      const m=$('#mic');if(m)m.onclick=()=>{speechSynthesis.cancel();const r=new SR();r.lang=S.accent;m.textContent='Słucham…';m.disabled=true;
        r.onresult=e=>{const h=e.results[0][0].transcript,b=closest(h,s.en),good=b.score>=.75;
          if(!$('#heard'))return;
          $('#heard').innerHTML=`<div class="res ${good?'good':''}"><p class="verdict">${good?'Świetnie, zrozumiale!':'Prawie. Posłuchaj i spróbuj jeszcze raz.'}</p><p><small>Telefon usłyszał</small><br>${b.you||'—'}</p></div>`;
          $('#ok').textContent='Dalej';if(good)$('#ok').classList.add('primary','big');};
        r.onerror=()=>toast('Mikrofon nie zadziałał. Można iść dalej bez niego.');
        r.onend=()=>{if(m.isConnected){m.disabled=false;m.textContent='Powiedz jeszcze raz';}};
        try{r.start();}catch(e){m.disabled=false;toast('Mikrofon nie zadziałał.');}};
    },deck&&(()=>seen('m:'+deck)));
  }else if(kind==='luki'){
    const items=shuffle(ws.filter(w=>/\[/.test(w.ex))).slice(0,8);
    run('Luki w zdaniach','cwicz',items,(w,box,next)=>{
      const ans=gapWord(w),opts=[ans,...gapOthers(w)];
      choice(box,`${esc(w.ex.replace(/\[[^\]]+\]/,'_____'))}<br><small class="muted">${esc(w.expl)}</small>`,opts,ans,next,`<p class="model">${esc(w.ex.replace(/[\[\]]/g,''))} ${say(w.ex)}</p>`);
    },deck&&(()=>seen('l:'+deck)));
  }else if(kind==='pisz'){
    const items=shuffle(ws).slice(0,8);
    run('Pisanie słówek','cwicz',items,(w,box,next)=>{
      box.innerHTML=`<p class="prompt">Jak to się mówi po angielsku?</p><p class="big">${esc(w.pl)}</p>${pic(w)}<input id="ans" autocapitalize="none" autocomplete="off" spellcheck="false"><div class="acts"><button class="btn primary big wide" id="ck">Sprawdź</button><div class="cols"><button class="btn" id="hn">Podpowiedź</button></div></div>`;
      const a=$('#ans');a.focus();
      $('#hn').onclick=()=>{a.value=w.en.slice(0,1);a.focus();toast('Wymowa: '+(w.pron||''));};
      const ck=()=>{$('#ck').disabled=true;const v=a.value.trim();const model=w.en.replace(/^(to|a|an|the) /,'');
        const other=WORDS.find(x=>x!==w&&same(x.en,v)&&synonyms(x,w));
        const ok=same(v,w.en)||same(v,model)||!!other||(typo(v,model)&&'typo');after(box,ok,`<p class="model">${esc(w.en)} ${say(w.en)}${pr(w)}</p>`,next);};
      $('#ck').onclick=ck;a.onkeydown=e=>{if(e.key==='Enter'&&!$('#ck').disabled)ck();};
    },deck&&(()=>seen('p:'+deck)));
  }else if(kind==='sluch'){
    const items=shuffle(knownSent().filter(s=>s.en[0].split(' ').length<=9)).slice(0,5);
    run('Dyktando','cwicz',items,(s,box,next)=>{
      box.innerHTML=`<p class="prompt">Posłuchaj i napisz, co usłyszano.</p><div class="row">${say(s.en[0])}<button class="btn" data-say="${esc(s.en[0])}" data-slow="1">Wolniej</button></div><textarea id="ans" rows="2" autocapitalize="none" spellcheck="false"></textarea><div class="acts"><button class="btn primary big wide" id="ck">Sprawdź</button><div class="cols"><button class="btn" id="hn">Pokaż po polsku</button></div></div>`;
      later(()=>speak(s.en[0]),300);
      $('#hn').onclick=()=>toast(s.pl);
      $('#ck').onclick=()=>{$('#ck').disabled=true;const v=$('#ans').value,b=closest(v,s.en),ok=s.en.some(m=>same(v,m))||(s.en.some(m=>typo(v,m))&&'typo');
        after(box,ok,`${ok?'':`<p><small>Twoje</small><br>${b.you||'—'}</p><p><small>Poprawnie</small><br>${b.good}</p>`}<p class="model">${esc(b.m)}</p><p class="muted">${esc(s.pl)}</p>`,next);};
    });
  }else if(kind==='szyk'){
    const items=shuffle(knownSent().filter(s=>{const n=s.en[0].split(' ').length;return n>=3&&n<=9;})).slice(0,5);
    run('Układanie zdań','cwicz',items,(s,box,next)=>{
      const words=s.en[0].split(' ');let pool=shuffle(words.map((w,i)=>({w,i}))),line=[];
      const draw=()=>{box.innerHTML=`<p class="prompt">Ułóż po angielsku:</p><p class="big">${esc(s.pl)}</p><div class="line" id="line">${line.map(x=>`<button class="tok" data-r="${x.i}">${esc(x.w)}</button>`).join('')||'<span class="muted">dotykaj słów poniżej</span>'}</div><div class="line pool">${pool.map(x=>`<button class="tok" data-a="${x.i}">${esc(x.w)}</button>`).join('')}</div><div class="acts"><button class="btn primary big wide" id="ck" ${pool.length?'disabled':''}>Sprawdź</button></div>`;
        $$('[data-a]').forEach(b=>b.onclick=()=>{const k=pool.find(x=>x.i==b.dataset.a);pool=pool.filter(x=>x!==k);line.push(k);draw();});
        $$('[data-r]').forEach(b=>b.onclick=()=>{const k=line.find(x=>x.i==b.dataset.r);line=line.filter(x=>x!==k);pool.push(k);draw();});
        $('#ck').onclick=()=>{const v=line.map(x=>x.w).join(' ');const ok=s.en.some(m=>same(v,m));
          $$('.tok').forEach(t=>t.disabled=true);after(box,ok,`<p class="model">${esc(s.en[0])} ${say(s.en[0])}</p>`,next);};};
      draw();
    });
  }else if(kind==='pary'){
    const items=shuffle(ws).slice(0,6);let a=null,done=0,errs=0;
    const L=shuffle(items),R=shuffle(items);
    if(!items.length)return finish('Nic na teraz','Nie ma tu nic do ćwiczenia.','cwicz',false);
    view.innerHTML=head('Pary','Połącz angielskie słowo z polskim.','cwicz')+`<div class="pairs"><div>${L.map(w=>`<button class="btn pr1" data-l="${esc(w.id)}">${esc(w.en)}</button>`).join('')}</div><div>${R.map(w=>`<button class="btn pr2" data-r="${esc(w.id)}">${esc(w.pl)}</button>`).join('')}</div></div>`;
    /* można zacząć od dowolnej kolumny; drugie dotknięcie w tej samej zmienia wybór */
    $$('.pairs .btn').forEach(b=>b.onclick=()=>{if(b.disabled)return;
      const en=b.dataset.l;if(en)speak(BY_ID[en].en);
      if(!a||!!a.dataset.l===!!en){if(a)a.classList.remove('sel');b.classList.add('sel');a=b;return;}
      if((a.dataset.l||a.dataset.r)===(en||b.dataset.r)){a.disabled=b.disabled=true;a.classList.add('right');b.classList.add('right');a.classList.remove('sel');a=null;track(1);
        if(++done===items.length)later(()=>finish('Gotowe',errs?`Pomyłek: ${errs}.`:'Bez pomyłek!','cwicz'),500);}
      else{errs++;b.classList.add('wrongo');setTimeout(()=>b.classList.remove('wrongo'),500);}});
  }else if(kind==='rozmowa'){
    const items=shuffle(SIMS).slice(0,2).flatMap(s=>s.turns.map(t=>({s,t})));
    run('Co odpowiesz?','cwicz',items,({s,t},box,next)=>{
      const good=t[1].find(o=>o[1]);
      choice(box,`<small class="muted">${esc(s.title)}</small><br>${esc(t[0])} ${say(t[0])}`,t[1].map(o=>o[0]),good[0],next,o=>`${o===good[0]?'':`<p>${esc(t[1].find(x=>x[0]===o)[2])}</p>`}<p class="model">${esc(good[0])} ${say(good[0])}</p>`);
    });
  }else if(kind==='czas'){
    const items=shuffle(IRREGULAR).slice(0,8);
    run('Czasowniki nieregularne','cwicz',items,(v,box,next)=>{
      box.innerHTML=`<p class="big">${esc(v[0])} <span class="muted">(${esc(v[1])})</span></p><label>Czas przeszły<input id="a1" autocapitalize="none" autocomplete="off"></label><label>Trzecia forma (have ___)<input id="a2" autocapitalize="none" autocomplete="off"></label><div class="acts"><button class="btn primary big wide" id="ck">Sprawdź</button></div>`;
      $('#a1').focus();
      $('#a1').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#a2').focus();}};
      $('#a2').onkeydown=e=>{if(e.key==='Enter'&&!$('#ck').disabled){e.preventDefault();$('#ck').click();}};
      $('#ck').onclick=()=>{$('#ck').disabled=true;/* przy dwóch formach (was / were) przyjmujemy jedną albo obie: ukośnik, przecinek, spacja */
        const good=(typed,forms)=>{const ok=forms.split('/').map(x=>x.trim()),t=fold(typed).split(/[\s,\/]+/).filter(Boolean);return t.length>0&&t.every(x=>ok.includes(x));};
        const ok1=good($('#a1').value,v[2]),ok2=good($('#a2').value,v[3]);
        after(box,ok1&&ok2,`<p class="model">${esc(v[0])} – ${esc(v[2])} – ${esc(v[3])}</p>`,next);};
    });
  }else go('cwicz');
};

/* ================= TŁUMACZENIA ================= */
const vTlumacz=(set,unit)=>{
  if(!set){view.innerHTML=head('Tłumaczenie zdań','Napisz zdanie po angielsku. Skróty (I\'m, don\'t) są uznawane tak samo jak pełne formy.','cwicz')+`<div class="list">${tile('#/tlumacz/mix','Mieszanka','8 zdań, najpierw te, które szły słabo')}${SENTENCES.map(g=>tile('#/tlumacz/'+g.id,esc(g.name),SENT.filter(s=>s.set===g.id).length+' zdań')).join('')}</div>`;return;}
  const base=set==='mix'?knownSent():SENT.filter(s=>s.set===set);
  const items=shuffle(base).sort((a,b)=>(S.mistakes.includes(a.id)?0:1)-(S.mistakes.includes(b.id)?0:1)).slice(0,set==='mix'?8:6);
  if(!items.length)return go('tlumacz');
  run('Tłumaczenie','tlumacz',items,(s,box,next)=>{
    box.innerHTML=`<p class="prompt">Po angielsku:</p><p class="big">${esc(s.pl)}</p><textarea id="ans" rows="3" placeholder="Napisz tutaj…" autocapitalize="sentences" spellcheck="false"></textarea><div class="acts"><button class="btn primary big wide" id="ck">Sprawdź</button>${s.hint||SR?`<div class="cols">${s.hint?'<button class="btn" id="hn">Podpowiedź</button>':''}${SR?'<button class="btn" id="mic">Powiedz</button>':''}</div>`:''}</div>`;
    const a=$('#ans');a.focus();
    const h=$('#hn');if(h)h.onclick=()=>toast('Podpowiedź: '+s.hint);
    const m=$('#mic');if(m)m.onclick=()=>{const r=new SR();r.lang=S.accent;toast('Słucham…');r.onresult=e=>a.value=e.results[0][0].transcript;r.onerror=()=>toast('Mikrofon nie zadziałał.');try{r.start();}catch(e){toast('Mikrofon nie zadziałał.');}};
    $('#ck').onclick=()=>{$('#ck').disabled=true;const v=a.value,b=closest(v,s.en),ok=s.en.some(x=>same(v,x))||(s.en.some(x=>typo(v,x))&&'typo');
      S.mistakes=S.mistakes.filter(x=>x!==s.id);if(!ok)S.mistakes.push(s.id);
      after(box,ok,`${ok?'':`<p><small>Twoje</small><br>${b.you||'—'}</p><p><small>Wzorzec</small><br>${b.good}</p>`}<p class="model">${tap(b.m)} ${say(b.m)}</p>${s.en.length>1?`<details><summary>Inne poprawne wersje</summary>${s.en.filter(x=>x!==b.m).map(x=>`<p>${tap(x)}</p>`).join('')}</details>`:''}${s.hint?`<p class="note">${esc(s.hint)}</p>`:''}`,next);};
  },unit&&(()=>seen('t:'+unit)));
};

/* ================= GRAMATYKA / DIALOGI / CZYTANKI ================= */
const vGram=id=>{
  if(!id){view.innerHTML=head('Gramatyka','Krótkie notatki z przykładami i quizem.','wiecej')+`<div class="list">${GRAMMAR.map(g=>tile('#/gram/'+g.id,esc(g.title),esc(g.short),S.seen['g:'+g.id]?'<small class="muted">przeczytane</small>':'')).join('')}</div>`;return;}
  const g=GRAMMAR.find(x=>x.id===id);if(!g)return go('gram');
  view.innerHTML=head(esc(g.title),esc(g.short),up('gram'))+`<div class="card gram">${g.body}</div><div class="row"><a class="btn big" href="#/gram/${id}/quiz">Sprawdź się</a>${endBtn('gram')}</div>`;
  doneOn('g:'+id);
  $$('.gram .ex',view).forEach(e=>e.insertAdjacentHTML('beforeend',' '+say(e.textContent.replace(/\([^)]*\)/g,'').replace(/→/g,',').replace(/\s+/g,' ').trim())));
};
/* pełne zdanie po odpowiedzi: bez polskiego wstępu („Plan na jutro: …”) i z uzupełnioną luką */
const quizFull=q=>{const t=q[0].replace(/^.*[a-ząćęłńóśźż?)]: (?=\S)/i,'').replace(/\s*\([^)]*\)/g,'');return t.replace('___ ',q[1][0]==='—'?'':q[1]+' ').replace('___',q[1]);};
const vGramQuiz=id=>{
  const g=GRAMMAR.find(x=>x.id===id);if(!g)return go('gram');
  run('Quiz: '+esc(g.title),'gram/'+id,shuffle(g.quiz).slice(0,6),(q,box,next)=>{const f=quizFull(q);choice(box,esc(q[0]),q[2],q[1],next,`<p class="model">${esc(f)} ${say(f)}</p>`);},()=>seen('g:'+id));
};
const vDialogi=id=>{
  if(!id){view.innerHTML=head('Dialogi','Posłuchaj, przeczytaj, powtórz na głos. Twoje kwestie są oznaczone kolorem.','wiecej')+`<div class="list">${DLG.map(d=>tile('#/dialogi/'+d.id,esc(d.title),esc(d.where),S.seen['d:'+d.id]?'<small class="muted">przeczytany</small>':'')).join('')}</div>`;return;}
  const d=DLG.find(x=>x.id===id);if(!d)return go('dialogi');
  view.innerHTML=head(esc(d.title),esc(d.where),up('dialogi'))+`<label class="switch"><input type="checkbox" id="plon" checked> pokaż po polsku</label><label class="switch"><input type="checkbox" id="rola"> ukryj moje kwestie (powiedz je z pamięci)</label><div class="chat">${d.lines.map((l,i)=>`<div class="msg ${l.who==='You'?'me':''}"><small>${l.who==='You'?'Ty':esc(l.who)}</small><p class="line-en"><span>${tap(l.en)}</span> ${say(l.en)}</p><p class="tr">${esc(l.pl)}</p></div>`).join('')}</div>
  <div class="row"><button class="btn big" id="all">Odtwórz cały dialog</button>${endBtn('dialogi')}</div>`;
  doneOn('d:'+id);
  $('#plon').onchange=e=>view.classList.toggle('hide-tr',!e.target.checked);view.classList.remove('hide-tr');
  const chat=$('.chat');$('#rola').onchange=e=>{chat.classList.toggle('hide-me',e.target.checked);$$('.msg.show',chat).forEach(x=>x.classList.remove('show'));};
  $$('.msg.me',chat).forEach(m=>m.addEventListener('click',e=>{if(chat.classList.contains('hide-me')&&!m.classList.contains('show')&&!e.target.closest('button')){m.classList.add('show');e.stopPropagation();}}));
  $('#all').onclick=()=>{if(!('speechSynthesis' in window))return;let k=0;const nx=()=>{if(k>=d.lines.length||!chat.isConnected)return;const u=utter(d.lines[k++].en);u.onend=()=>setTimeout(nx,350);speechSynthesis.speak(u);};speechSynthesis.cancel();nx();};
};
const vCzytanki=(id,sub)=>{
  if(!id){view.innerHTML=head('Czytanki','Krótkie teksty. Dotknij słowa, żeby zobaczyć tłumaczenie.','wiecej')+`<div class="list">${READINGS.map(r=>tile('#/czytanki/'+r.id,esc(r.title),r.lvl,S.seen['r:'+r.id]?'<small class="muted">przeczytana</small>':'')).join('')}</div>`;return;}
  const r=READINGS.find(x=>x.id===id);if(!r)return go('czytanki');
  if(sub==='quiz')return run('Pytania do tekstu','czytanki/'+id,shuffle(r.q),(q,box,next)=>choice(box,esc(q[0]),q[2],q[1],next,''),()=>seen('r:'+id));
  view.innerHTML=head(esc(r.title),r.lvl,up('czytanki'))+`<div class="card reading">${r.en.split('\n').map(p=>`<p>${tap(p)}</p>`).join('')}</div><div class="row"><button class="btn" id="rd">Odtwórz tekst</button><button class="btn" id="tr">Pokaż tłumaczenie</button></div><div class="card" id="trbox" hidden>${r.pl.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div><div class="row"><a class="btn big" href="#/czytanki/${id}/quiz">Pytania do tekstu</a>${endBtn('czytanki')}</div>`;
  doneOn('r:'+id);
  $('#rd').onclick=()=>speak(r.en.replace(/\n/g,' '));$('#tr').onclick=()=>{$('#trbox').hidden=!$('#trbox').hidden;};
};

/* ================= WYMOWA ================= */
const spellOut=w=>w.toLowerCase().split('').filter(c=>LETTERSAY[c]).map(c=>(c==='z'&&S.accent==='en-US')?'zee':LETTERSAY[c]).join(', ');
const vWymowa=(part,nr)=>{
  const key='w:'+[part,nr].filter(Boolean).join('/');
  /* w lekcji i po wejściu z jednostki: jeden przycisk dalej / powrotu */
  const nextBtn=SES||FROM?`<div class="acts">${endBtn('wymowa').replace('>Gotowe<','>Wróć do jednostki<')}</div>`:`<div class="acts">${endBtn('wymowa')}</div>`;
  /* doneOn wywołujemy po narysowaniu ekranu */
  if(part)queueMicrotask(()=>doneOn(key));
  if(part==='zapis'){
    view.innerHTML=head('Jak czytać wymowę','Pod każdym słówkiem jest zapis po polsku. Czytaj go zwyczajnie, jak polskie słowo. Tylko kilka znaków jest innych.',up('wymowa'))+`<ul class="words">${KEYS.map(([k,d,w,p])=>`<li><div>${say(w)}<span><b>${esc(k)}</b> <span class="pr">${esc(w)} = ${esc(p)}</span><br>${esc(d)}</span></div></li>`).join('')}</ul><p class="muted">Zapis jest przybliżony. Najważniejszy jest głos: słuchaj i powtarzaj.</p>${nextBtn}`;return;
  }
  if(part==='alfabet'){
    view.innerHTML=head('Alfabet','Dotknij litery, żeby usłyszeć. Pod literą jest jej nazwa po polsku.',up('wymowa'))+`<div class="alpha">${ALPHABET.map(([l,n])=>`<button class="letter" data-spell="${l}"><b>${l}</b><span>${n}</span></button>`).join('')}</div>
    <section class="card"><h2>Literowanie przez telefon</h2><p class="muted">Wpisz słowo i posłuchaj.</p><div class="row"><input id="sp" placeholder="np. Kowalska" autocapitalize="none" aria-label="Słowo do przeliterowania"><button class="btn primary wide" id="spb">Przeliteruj</button></div></section>${nextBtn}`;
    $('#spb').onclick=()=>{const w=$('#sp').value.trim();if(w)speak(spellOut(w),true);};return;
  }
  if(part==='dzwieki'){
    const i=Math.min(SOUNDS.length-1,Math.max(0,+nr||0)),s=SOUNDS[i],last=i===SOUNDS.length-1;
    view.innerHTML=head(esc(s[0]),`Dźwięk ${i+1} z ${SOUNDS.length}`,up('wymowa'))+`<div class="card"><p>${esc(s[1])}</p><div class="sounds">${s[2].map(x=>{const [w,p]=x.split('|');return `<button class="btn big" data-say="${esc(w)}">${esc(w)} <span class="pr">${esc(p)}</span></button>`;}).join('')}</div></div>
    ${SES||FROM?nextBtn:`<div class="acts"><a data-done class="btn primary big wide" href="#/${last?'wymowa':'wymowa/dzwieki/'+(i+1)}">${last?'Koniec':'Dalej →'}</a>${i?`<div class="cols"><a class="btn" href="#/wymowa/dzwieki/${i-1}">Poprzedni</a></div>`:''}</div>`}`;return;
  }
  if(part==='slowa'){
    view.innerHTML=head('Podobne słowa','Brzmią podobnie, znaczą co innego. Dotknij, żeby posłuchać różnicy.',up('wymowa'))+MINIMAL.map(m=>`<div class="pair2"><button class="btn" data-say="${m[0]}">${m[0]} <span class="pr">${esc(m[1])}</span></button><span>≠</span><button class="btn" data-say="${m[2]}">${m[2]} <span class="pr">${esc(m[3])}</span></button></div>`).join('')+nextBtn;return;
  }
  view.innerHTML=head('Wymowa','Przy każdym słówku w aplikacji jest zapis wymowy po polsku. Tutaj najważniejsze zasady.','wiecej')+`<div class="list">${tile('#/wymowa/zapis','Jak czytać zapis','co znaczy th, dh, ł')}${tile('#/wymowa/alfabet','Alfabet','nazwy liter i literowanie')}${tile('#/wymowa/dzwieki/0','Trudne dźwięki',SOUNDS.length+' dźwięków, po jednym na ekranie')}${tile('#/wymowa/slowa','Podobne słowa','na przykład ship i sheep')}</div>`;
};
const vRozmowki=n=>{
  if(n===undefined){view.innerHTML=head('Rozmówki','Gotowe zdania na różne sytuacje.','wiecej')+`<div class="list">${PHRASES.map(([t,x],i)=>tile('#/rozmowki/'+i,esc(t),lines(x).length+' zdań')).join('')}</div>`;return;}
  const p=PHRASES[+n];if(!p)return go('rozmowki');
  view.innerHTML=head(esc(p[0]),'Dotknij głośnika i powtórz na głos.','rozmowki')+`<ul class="words">${lines(p[1]).map(([en,pl])=>`<li><div>${say(en)}<span><b>${tap(en)}</b><br>${esc(pl)}</span></div></li>`).join('')}</ul>`;
};
const vIdiomy=()=>{
  const tags=[...new Set(IDIOMS.map(x=>x.tag))];
  view.innerHTML=head('Zwroty i przysłowia','Wyrażenia, które słychać na co dzień.','wiecej')+`<div class="row chips"><button class="btn mini on" data-t="">wszystkie</button>${tags.map(t=>`<button class="btn mini" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div><ul class="words" id="idl"></ul>`;
  const draw=t=>{$('#idl').innerHTML=IDIOMS.filter(x=>!t||x.tag===t).map(x=>`<li><div>${say(x.en)}<span><b>${esc(x.en)}</b><br>${esc(x.pl)}<small>${tap(x.ex)}</small></span></div></li>`).join('');};
  draw('');$$('[data-t]').forEach(b=>b.onclick=()=>{$$('[data-t]').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(b.dataset.t);});
};

/* ================= WIĘCEJ / USTAWIENIA ================= */
const vPowtorki=()=>{
  const n=dueWords().length,my=deckWords('my').length;
  view.innerHTML=head('Powtórki','Słówka wracają w odpowiednich odstępach czasu, żeby zostały w głowie.')+
  `<div class="card center">${n?`<p class="big">Do powtórki: ${n} ${plural(n)}.</p><div class="acts"><a class="btn primary big wide" href="#/fiszki/due">Zacznij powtórkę</a></div>`:`<p class="big">Na teraz nie ma nic do powtórki.</p><p class="muted">${Object.keys(S.srs).length?'Zajrzyj tu jutro.':'Powtórki pojawią się po pierwszej lekcji.'}</p>`}</div>
  ${my?`<a class="btn wide" href="#/fiszki/my">Moje słówka (${my})</a>`:''}`;
};
const MORE=[
  ['Słówka',[['slowka','Wszystkie słówka','listy tematami i szukanie'],['slowka/my','Moje słówka','oznaczone gwiazdką']]],
  ['Ćwiczenia',[['cwicz','Ćwiczenia','słuchanie, mówienie, luki i inne'],['tlumacz','Tłumaczenie zdań','pisanie po angielsku']]],
  ['Czytanie i rozmowy',[['rozmowki','Rozmówki','gotowe zdania na różne sytuacje'],['dialogi','Dialogi','rozmowy z życia'],['czytanki','Czytanki','krótkie teksty i pytania'],['idiomy','Zwroty i przysłowia','jak mówią Amerykanie']]],
  ['Zasady',[['gram','Gramatyka',GRAMMAR.length+' krótkich notatek z quizem'],['wymowa','Wymowa','alfabet i trudne dźwięki']]],
  ['Aplikacja',[['ustawienia','Ustawienia','rozmiar tekstu, głos, kopia postępów']]]];
const vWiecej=()=>{view.innerHTML=head('Więcej','')+MORE.map(([g,items])=>`<h2 class="lv">${g}</h2><div class="list">${items.map(([h,n,d])=>tile('#/'+h,n,d)).join('')}</div>`).join('');};
const vUstawienia=()=>{
  const sel=(id,opts,cur)=>`<select id="${id}">${opts.map(([v,n])=>`<option value="${v}" ${String(v)===String(cur)?'selected':''}>${n}</option>`).join('')}</select>`;
  view.innerHTML=head('Ustawienia','','wiecej')+`<div class="card form">
  <label>Rozmiar tekstu${sel('fs',[[0,'Mały'],[1,'Średni'],[2,'Duży'],[3,'Bardzo duży']],S.fs)}</label>
  <label>Nowych słówek w lekcji${sel('newN',[4,6,8,10].map(n=>[n,n]),S.newN)}</label>
  <label>Akcent${sel('accent',[['en-US','amerykański'],['en-GB','brytyjski']],S.accent)}</label>
  <label>Szybkość głosu${sel('rate',[[0.7,'Bardzo wolno'],[0.85,'Wolno'],[1,'Normalnie']],S.rate)}</label>
  <label class="switch"><input type="checkbox" id="pron" ${S.showPron?'checked':''}> Pokazuj zapis wymowy po polsku</label>
  <label class="switch"><input type="checkbox" id="rev" ${S.rev?'checked':''}> Fiszki: pytaj po polsku (trudniej)</label>
  <div class="row"><button class="btn" id="test">Sprawdź głos</button></div></div>${HOWTO}
  <div class="card"><h2>Postępy</h2><div class="row"><button class="btn" id="exp">Zapisz kopię postępów</button><label class="btn">Wczytaj kopię<input type="file" id="imp" accept=".json" hidden></label><button class="btn danger" id="rst">Zacznij od zera</button></div></div>`;
  const bind=(id,fn)=>{$('#'+id).onchange=e=>{fn(e.target);save();};};
  bind('fs',t=>{S.fs=+t.value;applyFs();});bind('newN',t=>S.newN=+t.value);bind('accent',t=>S.accent=t.value);bind('rate',t=>S.rate=+t.value);
  bind('pron',t=>S.showPron=t.checked);bind('rev',t=>S.rev=t.checked);
  $('#test').onclick=()=>speak('Hello! How are you today?');
  $('#exp').onclick=backup;
  $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;e.target.value='';f.text().then(t=>{const c=readBackup(t);if(!c)return toast('To nie jest kopia postępów.');askImport(c);});};
  $('#rst').onclick=()=>{if(confirm('Na pewno skasować wszystkie postępy?')){S=structuredClone(DEFAULT);save();location.hash='#/start';location.reload();}};
};

/* ================= ROUTER, PODPOWIEDŹ SŁOWA ================= */
const ROUTES={start:vStart,powtorki:vPowtorki,sciezka:vSciezka,jednostka:vJednostka,slowka:vSlowka,fiszki:vFiszki,cwicz:vCwicz,tlumacz:vTlumacz,gram:(id,s)=>s==='quiz'?vGramQuiz(id):vGram(id),dialogi:vDialogi,czytanki:vCzytanki,wymowa:vWymowa,idiomy:vIdiomy,rozmowki:vRozmowki,wiecej:vWiecej,ustawienia:vUstawienia,koniec:vKoniec};
const go=h=>{location.hash='#/'+h;};
/* spisy pamiętają przewinięcie, ćwiczenia i lekcje zaczynają się od góry */
const POS={},LISTS=/^(sciezka|wiecej|slowka(\/[^/]+)?|cwicz|tlumacz|gram|dialogi|czytanki|rozmowki|jednostka\/[^/]+)$/;
let LAST=null;
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(){
  if(!ME)return;
  const h=(location.hash.replace(/^#\/?/,'')||'start');
  const [name,...args]=h.split('/');
  if(LAST&&LAST!==h)POS[LAST]=window.scrollY;
  LAST=h;
  if(SES){const j=SES.steps.indexOf(h);if(j>=0){if(j!==SES.i)SES.w=null;SES.i=j;keep();}else if(name!=='koniec'&&!h.startsWith(SES.steps[SES.i]+'/'))SES=null;}
  dropWaits();document.body.classList.remove('intro','study');($('#pop')).hidden=true;if('speechSynthesis' in window)speechSynthesis.cancel();
  if(name==='jednostka')FROM=args[0];
  else if(['start','sciezka','powtorki','wiecej','koniec'].includes(name)||(!args.length&&['slowka','cwicz','tlumacz','gram','dialogi','czytanki'].includes(name)))FROM=null;
  const done=SES&&SES.w&&SES.w.route===h&&SES.w.done;
  if(done)finish(...done);else (ROUTES[name]||vStart)(...args);
  const top={start:'start',koniec:'start',sciezka:'sciezka',jednostka:'sciezka',powtorki:'powtorki'}[name]||(h==='fiszki/due'?'powtorki':FROM?'sciezka':'wiecej');
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.id===top));
  window.scrollTo(0,LISTS.test(h)&&POS[h]||0);
}
window.addEventListener('hashchange',route);
/* po odświeżeniu w środku lekcji wracamy do tego samego kroku */
{const p=paused(),h=here();if(p&&(p.steps[p.i]===h||h.startsWith(p.steps[p.i]+'/')||h==='koniec'&&p.i===p.steps.length-1))SES={steps:p.steps,i:p.i,w:p.w};}
if(ME){route();if(!location.hash)location.hash='#/start';}
document.addEventListener('click',e=>{
  const sp=e.target.closest('[data-spell]');if(sp){speak(spellOut(sp.dataset.spell),true);return;}
  const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say,!!s.dataset.slow);return;}
  const st=e.target.closest('[data-star]');if(st){const id=st.dataset.star;S.stars[id]=!S.stars[id]||undefined;if(!S.stars[id])delete S.stars[id];st.classList.toggle('on',!!S.stars[id]);save();return;}
  const w=e.target.closest('.w');
  if(w){const r=lookup(w.dataset.w),pop=$('#pop');
    pop.innerHTML=`<button class="x" aria-label="Zamknij">×</button><b>${esc(w.dataset.w)}</b> ${say(w.dataset.w)}`+
      (r?.w?`<p>${esc(r.w.en)} ${pr(r.w)}<br>${esc(r.w.pl)}</p>${starBtn(r.w)}`:r?.mini?`<p>${esc(r.mini)}</p>`:`<p class="muted">Tego słowa nie ma w moim słowniczku.</p><a target="_blank" rel="noopener" href="https://en.pons.com/translate/english-polish/${encodeURIComponent(w.dataset.w)}">Sprawdź w słowniku PONS</a>`);
    pop.hidden=false;return;}
  if(e.target.closest('#pop .x')||!e.target.closest('#pop'))$('#pop').hidden=true;
});
// prośba, żeby przeglądarka nie usuwała postępów przy braku miejsca
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
