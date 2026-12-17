// Wymowa: alfabet, dźwięki, pary minimalne
window.ALPHABET=[['A','ej'],['B','bi'],['C','si'],['D','di'],['E','i'],['F','ef'],['G','dżi'],['H','ejcz'],['I','aj'],['J','dżej'],['K','kej'],['L','el'],['M','em'],['N','en'],['O','ou'],['P','pi'],['Q','kju'],['R','ar'],['S','es'],['T','ti'],['U','ju'],['V','wi'],['W','dabl-ju'],['X','eks'],['Y','łaj'],['Z','zed']];
// [tytuł, wyjaśnienie, [przykłady: słowo|pron]]
window.SOUNDS=[
['th (think, this)','Czubek języka lekko między zębami i wydychasz powietrze. Nie ma tego po polsku. Na początek wystarczy "s" albo "z".',['think|thynk','this|dhys','three|thri','mother|madher']],
['w (water, we)','Wargi w ciup, jak w polskim "ł". Nie "w" z "woda".',['water|łoter','we|łi','window|łyndou','week|łik']],
['v (very, live)','Zęby dotykają dolnej wargi, jak w polskim "w".',['very|werry','live|lyw','visit|wyzyt','village|wylydż']],
['h (house, hand)','Lekki oddech z gardła, jak polskie "ch" powiedziane delikatnie.',['house|hałs','hand|hend','happy|hepy','hotel|houtel']],
['r (red, car)','Język nie dotyka podniebienia i nie drży. To nie polskie "r".',['red|red','car|kar','room|rum','right|rajt']],
['sh i ch','sh to "sz", ch to "cz": ship (szyp), cheese (czyz).',['ship|szyp','cheese|czyz','shop|szop','church|czercz']],
['j i g (j, g przed e/i)','Czytamy jak "dż": jam (dżem), page (pejdż), gentle (dżentl).',['jam|dżem','page|pejdż','job|dżob','giant|dżajent']],
['y na początku','To polskie "j": yes (jes), you (ju).',['yes|jes','you|ju','year|jir','yellow|jelou']],
['Krótkie i długie i','ship (krótkie "y") a sheep (długie "i"). Różnica zmienia znaczenie słowa.',['ship|szyp','sheep|szip','live|lyw','leave|liw']],
['Końcówka -ed','Czytamy jako t, d albo id: walked (łokt), played (plejd), wanted (łontyd).',['walked|łokt','played|plejd','wanted|łontyd','visited|wyzytyd']],
['Niemy znak','Niektóre litery się nie czyta: know (nou), write (rajt), walk (łok), Wednesday (łenzdej).',['know|nou','write|rajt','walk|łok','island|ajlend']],
['Akcent w słowie','Zwykle jeden sylaba jest mocniejsza. Po polsku akcent jest na przedostatniej, po angielsku bywa inaczej: hotel (hou-TEL), doctor (DOK-ter), banana (be-NA-na).',['hotel|houtel','doctor|dokter','banana|benana','Wednesday|łenzdej']]
];
window.MINIMAL=[['ship','szyp','sheep','szip'],['full','ful','fool','ful (dłuższe u)'],['bad','bed (szerokie e)','bed','bed'],['cat','ket','cut','kat'],['think','thynk','sink','synk'],['three','thri','tree','tri'],['west','łest','vest','west'],['wine','łajn','vine','wajn'],['hat','het','hot','hot'],['live','lyw','leave','liw'],['bit','byt','beat','bit']];
// Jak syntezator ma "powiedzieć" nazwę litery (samo "A" czytałby jako "capital A")
window.LETTERSAY={a:'ay',b:'bee',c:'sea',d:'dee',e:'ee',f:'eff',g:'gee',h:'aitch',i:'eye',j:'jay',k:'kay',l:'el',m:'em',n:'en',o:'oh',p:'pea',q:'cue',r:'are',s:'ess',t:'tea',u:'you',v:'vee',w:'double you',x:'ex',y:'why',z:'zed'};
