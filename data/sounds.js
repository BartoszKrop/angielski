// Wymowa: alfabet, dźwięki, pary minimalne
window.ALPHABET=[['A','ej'],['B','bi'],['C','si'],['D','di'],['E','i'],['F','ef'],['G','dżi'],['H','ejcz'],['I','aj'],['J','dżej'],['K','kej'],['L','el'],['M','em'],['N','en'],['O','oł'],['P','pi'],['Q','kju'],['R','ar'],['S','es'],['T','ti'],['U','ju'],['V','wi'],['W','dabl-ju'],['X','eks'],['Y','łaj'],['Z','zi']];
// [tytuł, wyjaśnienie, [przykłady: słowo|pron]]
window.SOUNDS=[
['th (think, this)','Czubek języka lekko między zębami i wydychasz powietrze. Nie ma tego po polsku. Na początek wystarczy "s" albo "z".',['think|thynk','this|dhys','three|thri','mother|madher']],
['w (water, we)','Wargi w ciup, jak w polskim "ł". Nie "w" z "woda".',['water|łoter','we|łi','window|łyndoł','week|łik']],
['v (very, live)','Zęby dotykają dolnej wargi, jak w polskim "w".',['very|weri','live|lyw','visit|wyzyt','village|wylydż']],
['h (house, hand)','Lekki oddech z gardła, jak polskie "ch" powiedziane delikatnie.',['house|haus','hand|hend','happy|hepi','hotel|hołtel']],
['r (red, car)','Język nie dotyka podniebienia i nie drży. To nie polskie "r".',['red|red','car|kar','room|rum','right|rajt']],
['sh i ch','sh to "sz", ch to "cz": ship (szyp), cheese (cziz).',['ship|szyp','cheese|cziz','shop|szop','church|czercz']],
['j i g (j, g przed e/i)','Czytamy jak "dż": jam (dżem), page (pejdż), gentle (dżentl).',['jam|dżem','page|pejdż','job|dżob','giant|dżajent']],
['y na początku','To polskie "j": yes (jes), you (ju).',['yes|jes','you|ju','year|jir','yellow|jeloł']],
['Krótkie i długie i','ship (krótkie "y") a sheep (długie "i"). Różnica zmienia znaczenie słowa.',['ship|szyp','sheep|szip','live|lyw','leave|liw']],
['Końcówka -y','Na końcu dłuższego słowa -y czytamy jak "i": happy (hepi), money (mani), city (siti). W krótkich słowach jest inaczej: my (maj), try (traj), why (łaj).',['happy|hepi','money|mani','city|siti','my|maj']],
['Końcówka -ing','Czytamy lekko, prawie jak "yn", bez wyraźnego "g": morning (mornyn), meeting (mityn).',['morning|mornyn','meeting|mityn','shopping|szopyn','reading|ridyn']],
['Końcówka -ed','Czytamy jako t, d albo id: walked (łokt), played (plejd), wanted (łontyd).',['walked|łokt','played|plejd','wanted|łontyd','visited|wyzytyd']],
['Nieme litery','Niektórych liter się nie czyta: know (noł), write (rajt), walk (łok), Wednesday (łenzdej).',['know|noł','write|rajt','walk|łok','island|ajlend']],
['Akcent w słowie','Zwykle jedna sylaba jest mocniejsza. Po polsku akcent jest na przedostatniej, po angielsku bywa inaczej: hotel (hoł-TEL), doctor (DOK-ter), banana (ba-NA-na).',['hotel|hołtel','doctor|dokter','banana|banana','Wednesday|łenzdej']]
];
window.MINIMAL=[['ship','szyp','sheep','szip'],['full','ful','fool','ful (dłuższe u)'],['bad','bed (szerokie e)','bed','bed'],['cat','ket','cut','kat'],['think','thynk','sink','synk'],['three','thri','tree','tri'],['west','łest','vest','west'],['wine','łajn','vine','wajn'],['hat','het','hot','hot'],['live','lyw','leave','liw'],['bit','byt','beat','bit']];
// Jak syntezator ma "powiedzieć" nazwę litery (samo "A" czytałby jako "capital A")
window.LETTERSAY={a:'ay',b:'bee',c:'sea',d:'dee',e:'ee',f:'eff',g:'gee',h:'aitch',i:'eye',j:'jay',k:'kay',l:'el',m:'em',n:'en',o:'oh',p:'pea',q:'cue',r:'are',s:'ess',t:'tea',u:'you',v:'vee',w:'double you',x:'ex',y:'why',z:'zee'};
