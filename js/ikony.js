'use strict';
/* @@IKONY: jeden styl (obrys 1,8, siatka 24x24). IC = rysunki, ICON_OF = adres lub zestaw słówek -> ikona */
const IC={
  cards:'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zM7 8h10M7 12h10M7 16h6',
  home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',
  cup:'M4 9h12v6a5 5 0 01-5 5H9a5 5 0 01-5-5zM16 10h2a2.5 2.5 0 010 5h-2M8 3v3M12 3v3',
  cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5',
  chat:'M4 4h16v12H9l-5 4z',
  sun:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',
  clock:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  shirt:'M8 3L3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 01-8 0z',
  people:'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 010 6.5M18 14.5c2.5.8 4 2.6 4 5.5',
  heart:'M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0112 7a4.5 4.5 0 019 1.5C21 12 19 15 12 20z',
  fork:'M7 3v18M4 3v5a3 3 0 006 0V3M17 10v11M17 3c-2 1-3 4-3 7h3z',
  bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2',
  pin:'M12 21s7-6.5 7-11.5a7 7 0 10-14 0C5 14.5 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  work:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  arrow:'M5 12h14M13 6l6 6-6 6',
  ask:'M12 3a9 9 0 100 18 9 9 0 000-18zM9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17v.5',
  star:'M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2-5.6-3.1L6.4 20l1.2-6.2L3 9.5l6.3-.8z',
  phone:'M6 3h4l2 5-2.5 2a12 12 0 005 5l2-2.5 5 2v4c0 1-1 2-2 2C11 20 4 12 4 5c0-1 1-2 2-2z',
  pen:'M4 20h16M6 16l10-10 3 3-10 10H6z',
  ear:'M4 14v-2a8 8 0 0116 0v2M4 14h4v6H4zM16 14h4v6h-4z',
  pairs:'M4 5h7v6H4zM13 13h7v6h-7zM11 8h5v5M13 16H8v-5',
  mic:'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM6 11a6 6 0 0012 0M12 17v4M9 21h6',
  blocks:'M3 8h7v8H3zM14 8h7v8h-7zM10 12h4',
  gap:'M3 18h18M4 12h3M17 12h3M10 7h4v6h-4z',
  table:'M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14',
  repeat:'M5 9a7 7 0 0112-3l2 2M19 4v4h-4M19 15a7 7 0 01-12 3l-2-2M5 20v-4h4',
  flag:'M6 21V4h12l-2 4 2 4H6',
  letters:'M3 18L8 6l5 12M5 14h6M18.5 11a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM22 11v7',
  health:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z',
  camera:'M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 100-8 4 4 0 000 8z',
  cal:'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',
  hash:'M5 9h14M5 15h14M10 3L8 21M16 3l-2 18',
  link:'M9 15l6-6M10 6l1.5-1.5a4.2 4.2 0 016 6L16 12M14 18l-1.5 1.5a4.2 4.2 0 01-6-6L8 12',
  globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  swap:'M4 8h14l-3-3M20 16H6l3 3',
  list:'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  gram:'M4 5c3-2 6-1 8 1 2-2 5-3 8-1v14c-3-2-6-1-8 1-2-2-5-3-8-1zM12 6v14',
  gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  quote:'M5 17v-6a4 4 0 014-4M13 17v-6a4 4 0 014-4M5 12h5v5H5zM13 12h5v5h-5z',
  wave:'M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4',
  path:'M5 21V4h11l-1.5 4L16 12H5'
};
const ICON_OF={
  a0:'chat',liczby:'hash',kolory:'cal',ja:'people',rodzina:'heart',dom:'home',rzeczy:'cup',jedz:'bag',rest:'fork',czas:'clock',pogoda:'sun',cz1:'arrow',cz1b:'arrow',przym:'star',miasto:'pin',pyt:'ask',zak:'bag',cialo:'health',praca:'work',podroz:'camera',cz2:'arrow',uczucia:'heart',b1:'chat',tel:'phone',lacz:'link',wspom:'camera',sprawy:'doc',relacje:'people',swiat:'globe',rozwoj:'cap',my:'star',
  rozumiem:'ear',mow:'mic',zapis:'letters',luki:'gap',pisz:'pen',sluch:'ear',szyk:'blocks',pary:'pairs',rozmowa:'chat',
  slowka:'cards',cwicz:'pen',fiszki:'cards',tlumacz:'swap',gram:'gram',rozmowki:'quote',dialogi:'chat',czytanki:'doc',wymowa:'wave',alfabet:'letters',dzwieki:'ear',slowa:'swap',idiomy:'quote',ustawienia:'gear',sciezka:'path',powtorki:'repeat'
};
const iconKey=href=>{const [a,b,c]=href.replace(/^#\//,'').split('/');
  if(a==='cwicz'&&b==='czas')return 'table';
  if(['gram','rozmowki','dialogi','czytanki','tlumacz','fiszki'].includes(a))return ICON_OF[a];
  return ICON_OF[b]||ICON_OF[a]||'chat';};
const svgIc=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]||IC.chat}"/></svg>`;
const tileIcon=href=>`<span class="ti">${svgIc(iconKey(href))}</span>`;
