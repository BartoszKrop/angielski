# Test treści: kompletność danych i to, czy zdania używają tylko poznanych słów.  python3 tests/tresc.py
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8124'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
JS=r'''()=>{
 const o=[],bad=(...x)=>o.push(x.join(' '));
 // słowa z notatek gramatycznych i nazwy własne; poznane są też słowa z przykładów, notatek i dialogów do danej jednostki
 const FREE=new Set(`i a an the is am are it its do does not to of in at on he she we you they my your and s today tomorrow anna tom kowalska krakow london england max have me us them mine sushi`.split(' '));
 const ids=new Set();
 WORDS.forEach(w=>{if(ids.has(w.id))bad('powtórzone hasło',w.id);ids.add(w.id);
   if(!w.pl||!w.ex||!w.expl||!w.pron)bad('brak pola',w.id);
   if(!/\[[^\]]+\]/.test(w.ex))bad('brak luki',w.id);});
 ADDED.forEach(a=>{if(!BY_ID[a.deck+':'+a.after])bad('zła pozycja',a.deck,a.after);});
 const used={d:new Set(),r:new Set(),g:new Set()};
 UNITS.forEach(u=>{
   if(!deckWords(u.deck).length)bad('brak talii',u.id);
   [u.gram,u.gram2].filter(Boolean).forEach(g=>{used.g.add(g);if(!GRAMMAR.some(x=>x.id===g))bad('brak notatki',g);});
   used.d.add(u.dlg);if(!DLG.some(x=>x.id===u.dlg))bad('brak dialogu',u.dlg);
   if(u.read){used.r.add(u.read);if(!READINGS.some(x=>x.id===u.read))bad('brak czytanki',u.read);}
   if(SENT.filter(s=>s.set===u.id).length<8)bad('mało zdań',u.id);});
 VOCAB.forEach(d=>{if(!UNITS.some(u=>u.deck===d.id))bad('talia poza ścieżką',d.id);});
 DLG.forEach(d=>{if(!used.d.has(d.id))bad('dialog poza ścieżką',d.id);d.lines.forEach(l=>{if(!l.pl)bad('dialog bez tłumaczenia',d.id,l.en);});});
 READINGS.forEach(r=>{if(!used.r.has(r.id))bad('czytanka poza ścieżką',r.id);if(r.en.split('\n').length!==r.pl.split('\n').length)bad('akapity',r.id);});
 GRAMMAR.forEach(g=>{if(!used.g.has(g.id))bad('notatka poza ścieżką',g.id);});
 [...GRAMMAR.flatMap(g=>g.quiz.map(q=>[g.id,q])),...READINGS.flatMap(r=>r.q.map(q=>[r.id,q]))].forEach(([id,q])=>{if(!q[2].includes(q[1])||new Set(q[2]).size!==q[2].length)bad('quiz',id,q[0]);});
 const sid=new Set();SENT.forEach(s=>{if(sid.has(s.id))bad('powtórzone zdanie',s.pl);sid.add(s.id);});
 UNITS.forEach(u=>{
   const known=new Set(FREE);
   UNITS.slice(0,u.n).forEach(x=>deckWords(x.deck).forEach(w=>[w.en,w.forms,w.ex].join(' ').toLowerCase().split(/[^a-z']+/).forEach(t=>known.add(t))));
   const see=t=>norm(t.replace(/<[^>]+>/g,' ')).forEach(x=>known.add(x));
   UNITS.slice(0,u.n).forEach(x=>{[x.gram,x.gram2].filter(Boolean).forEach(g=>see(GRAMMAR.find(y=>y.id===g).body));DLG.find(d=>d.id===x.dlg).lines.forEach(l=>see(l.en));});
   const ok=t=>known.has(t)||[/s$/,/es$/,/ed$/,/d$/,/ing$/,/er$/,/r$/,/ly$/].some(r=>known.has(t.replace(r,'')))||known.has(t.replace(/ing$/,'e'))||known.has(t.replace(/ies$/,'y'))||known.has(t.replace(/(.)\1(ing|er)$/,'$1'));
   SENT.filter(s=>s.set===u.id).forEach(s=>{const m=norm(s.en[0]).filter(t=>!ok(t));if(m.length)bad('nieznane słowo',u.id,'„'+s.en[0]+'”',m.join(','));});});
 return o;}'''
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8124/index.html');pg.wait_for_selector('#view')
    o=pg.evaluate(JS);print(pg.evaluate("[WORDS.length,SENT.length,DLG.length,READINGS.length,GRAMMAR.length,GRAMMAR.reduce((n,g)=>n+g.quiz.length,0)].join(' ')"));b.close()
finally: srv.terminate()
print('BŁĘDY:','\n'.join(o) if o else 'brak');sys.exit(1 if o else 0)
