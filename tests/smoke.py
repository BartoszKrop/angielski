# Test dymny: przechodzi przez wszystkie ekrany i szuka błędów JS.  python3 tests/smoke.py
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8123'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
errs=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':800})
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.add_init_script("localStorage.setItem('angielski.profiles',JSON.stringify([{id:'t',name:'Test',key:'angielski.v1',pin:''}]));sessionStorage.setItem('angielski.user','t');if(!localStorage.getItem('angielski.v1'))localStorage.setItem('angielski.v1',JSON.stringify({intro:1}))")
    base='http://localhost:8123/index.html'
    pg.goto(base);pg.wait_for_selector('.hero')
    routes=['start','powtorki','sciezka','jednostka/u1','jednostka/u19','slowka','slowka/a0','slowka/my','fiszki/due','fiszki/unit:u1','fiszki/a0','fiszki/extra','rozmowki','rozmowki/0','cwicz','cwicz/rozmowa','cwicz/luki','cwicz/pisz','cwicz/sluch','cwicz/szyk','cwicz/pary','cwicz/czas','cwicz/luki/dom','tlumacz','tlumacz/mix','tlumacz/u19','gram','gram/byc','gram/byc/quiz','dialogi','dialogi/powitanie','czytanki','czytanki/r1','czytanki/r1/quiz','wymowa','wymowa/alfabet','wymowa/dzwieki/0','wymowa/dzwieki/13','wymowa/slowa','idiomy','wiecej','ustawienia','koniec']
    for r in routes:
      pg.goto(base+'#/'+r);pg.reload();pg.wait_for_timeout(120)
      n=len(pg.inner_text('#view').strip())
      if n<20:errs.append('pusty ekran: '+r)
    # lekcja dnia: klikaj kolejne kroki
    pg.goto(base+'#/start');pg.reload();pg.click('#go');pg.wait_for_timeout(200)
    for _ in range(8):
      if pg.query_selector('#nx'):pg.click('#nx')
      elif pg.query_selector('#rv'):pg.click('#rv')
      elif pg.query_selector('[data-g="2"]'):pg.click('[data-g="2"]')
      pg.wait_for_timeout(80)
    # przy pustym postępie zadania losują się tylko z pierwszych zdań (jednostka 1) i słówek a0
    pg.evaluate("localStorage.clear()")
    pg.goto(base+'#/start');pg.reload()
    z1=pg.evaluate("SENT.filter(s=>s.set==='u1').map(s=>[s.pl,s.en[0]])")
    pl={x[0] for x in z1};en={x[1] for x in z1}
    a0=set(pg.evaluate("deckWords('a0').map(gapWord)"))
    for _ in range(6):
      for r in ['cwicz/szyk','tlumacz/mix','cwicz/sluch','cwicz/luki']:
        pg.goto(base+'#/'+r);pg.reload();pg.wait_for_selector('#box .prompt')
        if r=='cwicz/sluch':
          if pg.get_attribute('#box [data-say]','data-say') not in en:errs.append('dyktando spoza jednostki 1')
        elif r=='cwicz/luki':
          opts=set(pg.locator('.opt').all_inner_texts())
          if not opts<=a0:errs.append('luki spoza a0: %s'%(opts-a0))
        elif pg.inner_text('#box p.big').strip() not in pl:errs.append(r+' spoza jednostki 1')
    # „wróć” jest na każdym ekranie poza dolnymi zakładkami, co najmniej 44 px
    tabs=set(pg.eval_on_selector_all('#nav a','a=>a.map(x=>x.dataset.id)'))
    def wroc(gdzie):
      el=pg.query_selector('#view .back')
      if not el:errs.append('brak „wróć”: '+gdzie)
      elif el.bounding_box()['height']<44:errs.append('„wróć” za małe: '+gdzie)
    for r in routes:
      if r in tabs:continue
      pg.goto(base+'#/'+r);pg.reload();pg.wait_for_timeout(80);wroc(r)
    pg.goto(base+'#/start');pg.reload();pg.click('#go');pg.wait_for_timeout(200)
    for _ in range(30):
      if 'koniec' in pg.url:break
      wroc('lekcja '+pg.url.split('#/')[1])
      for sel in ['#nx','#rv','[data-g="2"]','#view a[href^="#/"].primary']:
        if pg.query_selector(sel):pg.click(sel);break
      else:break
      pg.wait_for_timeout(80)
    wroc('koniec lekcji')
    # przypomnienie o kopii: po 2 tygodniach nauki, znika po zapisaniu
    stare="localStorage.setItem('angielski.v1',JSON.stringify({srs:{'a0:hello':{ivl:1,due:0}},days:{'2026-01-01':3}}))"
    pg.evaluate(stare);pg.goto(base+'#/start');pg.reload()
    with pg.expect_download():pg.click('#bk')
    pg.reload();pg.wait_for_selector('.hero')
    if pg.query_selector('#bk'):errs.append('przypomnienie o kopii nie znika')
    # porównanie zdań zachowuje wielkie litery, ale ich nie wymaga
    d=pg.evaluate("diff(\"I'm from poland\",'I am from Poland.')")
    text=lambda h:pg.evaluate("h=>{const e=document.createElement('p');e.innerHTML=h;return e.textContent}",h)
    if text(d['good'])!='I am from Poland' or text(d['you'])!='I am from poland' or d['score']!=1:errs.append('porównanie: %s'%d)
    if not pg.evaluate("same('i like tea.','I like tea')"):errs.append('wielkość liter liczy się przy porównaniu')
    # 320 px i największy tekst: nic nie wystaje w bok, zakładki się nie nakładają
    pg.set_viewport_size({'width':320,'height':700})
    pg.evaluate("localStorage.setItem('angielski.v1',JSON.stringify({intro:1,fs:3,srs:{'a0:hello':{ivl:1,due:0}}}))")
    szer='''()=>{const W=document.documentElement.clientWidth,o=[];
      if(document.documentElement.scrollWidth>W)o.push('przewijanie w bok '+document.documentElement.scrollWidth);
      for(const e of document.querySelectorAll('#top *, #view *')){const r=e.getBoundingClientRect();
        if(r.width&&(r.right>W+1||r.left<-1)){o.push('wystaje: '+e.tagName+'.'+e.className+' '+e.textContent.slice(0,30));break;}}
      const t=[...document.querySelectorAll('#nav a')].map(a=>({a:a.getBoundingClientRect(),s:a.querySelector('span').getBoundingClientRect(),n:a.textContent}));
      t.forEach((x,i)=>{if(x.s.left<x.a.left-.5||x.s.right>x.a.right+.5||x.a.right>W+.5||(i&&x.a.left<t[i-1].a.right-.5))o.push('zakładka: '+x.n);});
      return o;}'''
    for r in routes:
      pg.goto(base+'#/'+r);pg.reload();pg.wait_for_timeout(100)
      zle=pg.evaluate(szer)
      if zle:errs.append('320 px, '+r+': '+'; '.join(zle[:3]))
    pg.set_viewport_size({'width':390,'height':800})
    # lekcja prowadzi przez całą jednostkę: słówka poznane to jeszcze nie koniec
    def stan(js):
      pg.evaluate("localStorage.setItem('angielski.v1',JSON.stringify(%s))"%js);pg.goto(base+'#/start');pg.reload();pg.wait_for_selector('.hero')
    a0="Object.fromEntries(deckWords('a0').map(w=>[w.id,{ivl:3,due:4e12}]))"
    stan("{intro:1,parts:1,srs:%s}"%a0)
    if 'jednostka 1,' not in pg.inner_text('.hero') or 'część 2 z' not in pg.inner_text('.hero'):errs.append('po słówkach powinna zostać jednostka 1: '+pg.inner_text('.hero'))
    pg.click('#go');pg.wait_for_timeout(150)
    if not pg.url.endswith('#/gram/byc'):errs.append('lekcja nie prowadzi do gramatyki: '+pg.url)
    # zdania zaliczają się po zrobieniu do końca
    pg.goto(base+'#/tlumacz/u1/u1');pg.reload()
    for _ in range(12):pg.click('#ck');pg.click('#nx')
    if not pg.evaluate("S.seen['t:u1']"):errs.append('zdania nie zaliczone')
    stan("{intro:1,parts:1,srs:%s,seen:{'g:byc':1,'d:powitanie':1,'t:u1':1,'l:a0':1,'p:a0':1}}"%a0)
    if 'jednostka 2,' not in pg.inner_text('.hero'):errs.append('po wszystkich częściach powinna być jednostka 2')
    # dawne postępy: jednostki za nami nie wracają przez nowe rodzaje części
    stan("{srs:Object.assign(%s,{['liczby:'+deckWords('liczby')[0].en]:{ivl:1,due:4e12}}),seen:{'g:byc':1,'d:powitanie':1}}"%a0)
    if 'jednostka 2,' not in pg.inner_text('.hero'):errs.append('dawne postępy cofnęły na jednostkę 1')
    # stara ścieżka: zaliczone jednostki zostają zaliczone mimo nowej kolejności, dopisanych słówek i nowych dialogów
    stan("{intro:1,parts:1,srs:Object.fromEntries(WORDS.filter(w=>['a0','liczby','kolory'].includes(w.deck)&&!NEWER.has(w.id)).map(w=>[(w.deck==='kolory'?'liczby':w.deck)+':'+w.en,{ivl:3,due:4e12}])),seen:{'g:byc':1,'d:powitanie':1,'t:u1':1,'l:a0':1,'p:a0':1,'g:an':1,'d:pogoda':1,'t:u2':1,'l:liczby':1,'p:liczby':1}}")
    if pg.evaluate("Object.keys(S.fin).sort().join()")!='u1,u2,u2b' or 'jednostka 3,' not in pg.inner_text('.hero'):errs.append('migracja ścieżki: '+pg.inner_text('.hero'))
    if not pg.evaluate("S.srs['kolory:January']&&!S.srs['liczby:January']&&extraWords().length>0"):errs.append('migracja słówek')
    pg.click('#go');pg.wait_for_timeout(100)
    if not pg.url.endswith('#/fiszki/unit:u3'):errs.append('lekcja po migracji: '+pg.url)
    # literówka przechodzi, inne prawdziwe słowo nie; synonim w pisaniu
    if pg.evaluate("[typo('I have two sisterz','I have two sisters'),typo('I like here','I live here'),typo('I am tierd','I am tired')].join()")!='true,false,true':errs.append('literówki')
    if not pg.evaluate("synonyms(BY_ID['miasto:town'],BY_ID['miasto:city'])"):errs.append('synonimy')
    # żaden zapis quizu nie traci zdania
    zle=pg.evaluate("GRAMMAR.flatMap(g=>g.quiz.map(quizFull)).filter(x=>x.includes('_')||x.length<5||/[ąćęłńóśźż]/i.test(x))")
    if zle:errs.append('quizFull: %s'%zle)
    # pierwsze uruchomienie: trzy ekrany, potem od razu lekcja; dalej się nie powtarza
    nowa=b.new_page(viewport={'width':320,'height':700});nowa.on('pageerror',lambda e:errs.append(str(e)))
    nowa.goto(base);nowa.wait_for_selector('#next')
    if nowa.is_visible('#nav'):errs.append('menu widoczne na powitaniu')
    nowa.click('.howto summary');nowa.click('#next');nowa.click('#no');nowa.click('#next')
    nowa.click('[data-fs="3"]')
    if nowa.evaluate("document.documentElement.scrollWidth")>320:errs.append('powitanie wystaje w bok')
    nowa.click('#next');nowa.wait_for_timeout(200)
    if not nowa.url.endswith('#/fiszki/unit:u1') or not nowa.is_visible('#nav'):errs.append('po powitaniu nie ma lekcji: '+nowa.url)
    nowa.goto(base+'#/start');nowa.reload();nowa.wait_for_selector('.hero')
    nowa.close()
    # cztery zakładki; jednostka pokazuje części po kolei, z zaliczonymi
    pg.evaluate("localStorage.setItem('angielski.v1',JSON.stringify({intro:1,parts:1,seen:{'g:byc':1}}))")
    pg.goto(base+'#/jednostka/u1');pg.reload()
    if pg.locator('#nav a span').all_inner_texts()!=['Start','Ścieżka','Powtórki','Więcej']:errs.append('złe zakładki')
    nry=pg.locator('.parts .no').all_inner_texts()
    if nry[:3]!=['','✓',''] or not pg.inner_text('.parts li >> nth=2').strip().startswith('3.'):errs.append('części jednostki: %s'%nry)
    if pg.inner_text('.lead h2')!='Słówka' or 'Część 1 z 6' not in pg.inner_text('.lead'):errs.append('karta następnej części: '+pg.inner_text('.lead'))
    # droga: jedno „tu jesteś”
    pg.goto(base+'#/sciezka');pg.reload()
    if pg.locator('.road li.cur').count()!=1 or pg.locator('.road .stop').count()!=21:errs.append('droga: zła liczba przystanków')
    pg.goto(base+'#/jednostka/u1');pg.reload()
    # rysunki: każdy pasuje do jakiegoś słówka; na pytaniu po angielsku nie zdradza odpowiedzi
    brak=pg.evaluate("Object.keys(DRAW).filter(k=>!WORDS.some(w=>w.en===k&&pic(w)))")
    if brak:errs.append('rysunki bez słówka: %s'%brak)
    pg.evaluate("vFiszki('dom')")
    if pg.locator('.pic').count():errs.append('rysunek zdradza odpowiedź')
    # stare id po zmianie hasła przenosi postępy
    stan("{intro:1,parts:1,srs:{'miasto:straight on':{ivl:3,due:4e12}}}")
    if not pg.evaluate("S.srs['miasto:straight ahead']&&!S.srs['miasto:straight on']"):errs.append('postępy nie przeszły na nowe hasło')
    pg.evaluate("localStorage.setItem('angielski.v1',JSON.stringify({intro:1,parts:1,seen:{'g:byc':1}}))")
    pg.goto(base+'#/jednostka/u1');pg.reload()
    # z jednostki do gramatyki i z powrotem do jednostki
    pg.click('.parts a >> nth=1');pg.click('#view .back');pg.wait_for_selector('.parts')
    # słówko dotknięte w czytance
    pg.goto(base+'#/czytanki/r1');pg.reload();pg.click('.w >> nth=0');pg.wait_for_selector('#pop:not([hidden])')
    b.close()
finally: srv.terminate()
print('BŁĘDY:',errs if errs else 'brak')
sys.exit(1 if errs else 0)
