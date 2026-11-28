/* Minutnik Mały Kompas – logika aplikacji
   Czysty JavaScript, bez bibliotek. Nic nie jest wysyłane do internetu:
   ustawienia, plany i gwiazdki zapisują się tylko w localStorage tego urządzenia. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Teksty PL / EN ---------- */
const T = {
pl:{
 appName:'Minutnik', title:'Minutnik Mały Kompas', tagline:'Mały Kompas · czas, który dziecko widzi',
 modeNav:'Tryb', tabTimer:'Minutnik', tabPlan:'Plan', tabWatch:'Stoper',
 stageLabel:'Tarcza czasu', now:'Teraz:', taskLabel:'Co teraz robimy', then:'Potem:', presetsLabel:'Szybki wybór czasu',
 start:'Start', pause:'Pauza', resume:'Dalej', reset:'Od nowa', lap:'Zapisz próbę', skip:'Następny krok',
 full:'Pełny ekran', fullExit:'Zamknij pełny ekran',
 customTime:'Własny czas', minus:'Minus minuta', plus:'Plus minuta', minutes:'Minuty', min:'min',
 kSpace:'Spacja', kStart:'start/pauza', kReset:'od nowa', kFull:'pełny ekran',
 whatNow:'Co teraz robimy?',
 planTitle:'Plan: Teraz → Potem', planHelp:'Ułóż kroki po kolei. Po każdym kroku zabrzmi łagodny sygnał i zacznie się następny.',
 addStep:'Dodaj krok', saveFav:'Zapisz w ulubionych', readyPlans:'Gotowe plany', myPlans:'Moje ulubione',
 favEmpty:'Tu pojawią się plany zapisane przyciskiem „Zapisz w ulubionych”.',
 laps:'Zapisane próby', lapEmpty:'Naciśnij „Zapisz próbę”, aby zanotować czas kolejnej próby.', attempt:'Próba',
 stickersTitle:'Gwiazdki na dziś', stickersEmpty:'Za każde ukończone zadanie pojawi się tu gwiazdka.', clearStickers:'Zacznij od zera',
 starsCount:n=>`Gwiazdki dzisiaj: ${n}`,
 settings:'Ustawienia', sound:'Dźwięk', sBell:'Dzwoneczek', sChime:'Kryształki', sWood:'Drewniane kuleczki', sGong:'Miękki gong', sOff:'Bez dźwięku',
 volume:'Głośność', testSound:'Posłuchaj',
 oWarn:'Delikatny sygnał minutę przed końcem', oVib:'Wibracja (telefon z Androidem)',
 oDigits:'Pokazuj cyfry (wyłącz dla dzieci, które nie znają zegara)', oColor:'Kolor terakoty w ostatniej części czasu',
 oAnim:'Animacja gwiazdki na koniec', oStickers:'Gwiazdki za ukończone zadania', oAuto:'W planie przechodź do kolejnego kroku sam',
 theme:'Wygląd', thAuto:'Jak w urządzeniu', thLight:'Jasny', thDark:'Ciemny',
 motionNote:'Jeśli w urządzeniu włączone jest „ogranicz ruch”, animacje są zawsze wyłączone.',
 privacyT:'Prywatność', privacy:'Aplikacja nie zbiera żadnych danych. Nie ma kont, reklam, analityki ani ciasteczek śledzących. Ustawienia i plany zapisują się tylko na tym urządzeniu.',
 madeBy:'Stworzone przez', ebooks:'Karty pracy i pomysły do pracy z dziećmi znajdziesz w e-bookach Małego Kompasu (link w profilu).',
 doneT:'Czas minął!', doneTPlan:'Plan gotowy!', again:'Jeszcze raz', close:'Zamknij', pickIcon:'Wybierz obrazek',
 doneTask:t=>`Koniec: ${t}. Dobra robota!`, doneDefault:'Dobra robota. Zrób głęboki oddech.', donePlan:'Wszystkie kroki zrobione. Dobra robota!',
 hIdle:'Wybierz czas i naciśnij Start', hRun:'Czas płynie…', hPause:'Pauza', hEnd:'Koniec',
 hWatchIdle:'Naciśnij Start, aby mierzyć czas', hPress:'naciśnij Start', hWatchRun:'Mierzymy czas…',
 hStep:(i,n)=>`Krok ${i} z ${n}`, hReady:'Gotowe? Naciśnij Start, gdy będziecie gotowi.',
 warn:'Została jeszcze minutka', lastStep:'To ostatni krok',
 nowIs:t=>`Teraz: ${t}`, started:'Start', paused:'Pauza',
 total:(m,n)=>`Razem: ${m} min · kroków: ${n}`,
 stepName:n=>`Nazwa kroku ${n}`, stepMins:n=>`Minuty kroku ${n}`, changeIcon:t=>`Zmień obrazek: ${t}`,
 up:'Wyżej', down:'Niżej', del:'Usuń krok', delFav:n=>`Usuń plan „${n}”`,
 favName:'Nazwa planu:', favDefault:n=>`Mój plan ${n}`, favSaved:n=>`Zapisano: ${n}`, favDelQ:n=>`Usunąć plan „${n}”?`,
 loaded:n=>`Wczytano plan: ${n}`, editLater:'Zmiany zadziałają po „Od nowa”.', maxSteps:'Plan może mieć najwyżej 12 kroków.',
 updated:'Aplikacja została zaktualizowana.',
 tplMorning:'Poranek', tplHomework:'Odrabianie lekcji', tplOut:'Wyjście z domu',
 i_read:'czytamy', i_write:'piszemy', i_count:'liczymy', i_draw:'rysujemy', i_clean:'sprzątamy', i_dress:'ubieramy się',
 i_break:'przerwa', i_move:'ruch', i_eat:'jemy', i_teeth:'myjemy zęby', i_shoes:'buty i kurtka', i_bag:'pakujemy plecak',
 i_out:'wychodzimy', i_star:'zadanie',
 igUrl:'https://www.instagram.com/maly.kompas/', igName:'@maly.kompas'
},
en:{
 appName:'Timer', title:'Little Compass Timer', tagline:'Little Compass · time a child can see',
 modeNav:'Mode', tabTimer:'Timer', tabPlan:'Plan', tabWatch:'Stopwatch',
 stageLabel:'Time dial', now:'Now:', taskLabel:'What are we doing now', then:'Next:', presetsLabel:'Quick time choice',
 start:'Start', pause:'Pause', resume:'Resume', reset:'Reset', lap:'Save attempt', skip:'Next step',
 full:'Full screen', fullExit:'Exit full screen',
 customTime:'Custom time', minus:'Minus one minute', plus:'Plus one minute', minutes:'Minutes', min:'min',
 kSpace:'Space', kStart:'start/pause', kReset:'reset', kFull:'full screen',
 whatNow:'What are we doing now?',
 planTitle:'Plan: Now → Next', planHelp:'Put the steps in order. After each step a gentle sound plays and the next one begins.',
 addStep:'Add step', saveFav:'Save to favourites', readyPlans:'Ready-made plans', myPlans:'My favourites',
 favEmpty:'Plans saved with “Save to favourites” will appear here.',
 laps:'Saved attempts', lapEmpty:'Press “Save attempt” to note the time of each try.', attempt:'Attempt',
 stickersTitle:'Today’s stars', stickersEmpty:'Each finished task adds a star here.', clearStickers:'Start again',
 starsCount:n=>`Stars today: ${n}`,
 settings:'Settings', sound:'Sound', sBell:'Little bell', sChime:'Crystals', sWood:'Wooden beads', sGong:'Soft gong', sOff:'No sound',
 volume:'Volume', testSound:'Listen',
 oWarn:'Gentle signal one minute before the end', oVib:'Vibration (Android phones)',
 oDigits:'Show numbers (turn off for children who can’t read a clock yet)', oColor:'Terracotta colour in the last part of the time',
 oAnim:'Star animation at the end', oStickers:'Stars for finished tasks', oAuto:'Move to the next step automatically',
 theme:'Appearance', thAuto:'Same as device', thLight:'Light', thDark:'Dark',
 motionNote:'If “reduce motion” is on in your device, animations are always off.',
 privacyT:'Privacy', privacy:'This app collects no data. No accounts, ads, analytics or tracking cookies. Settings and plans are saved only on this device.',
 madeBy:'Made by', ebooks:'Printable worksheets for working with children: Hello Little Compass on Teachers Pay Teachers.',
 doneT:'Time’s up!', doneTPlan:'Plan finished!', again:'Once more', close:'Close', pickIcon:'Choose a picture',
 doneTask:t=>`Finished: ${t}. Great job!`, doneDefault:'Great job. Take a deep breath.', donePlan:'All steps done. Great job!',
 hIdle:'Choose a time and press Start', hRun:'Time is running…', hPause:'Paused', hEnd:'Finished',
 hWatchIdle:'Press Start to measure time', hPress:'press Start', hWatchRun:'Measuring time…',
 hStep:(i,n)=>`Step ${i} of ${n}`, hReady:'Ready? Press Start when you are.',
 warn:'One more minute', lastStep:'This is the last step',
 nowIs:t=>`Now: ${t}`, started:'Started', paused:'Paused',
 total:(m,n)=>`Total: ${m} min · steps: ${n}`,
 stepName:n=>`Step ${n} name`, stepMins:n=>`Step ${n} minutes`, changeIcon:t=>`Change picture: ${t}`,
 up:'Move up', down:'Move down', del:'Delete step', delFav:n=>`Delete plan “${n}”`,
 favName:'Plan name:', favDefault:n=>`My plan ${n}`, favSaved:n=>`Saved: ${n}`, favDelQ:n=>`Delete plan “${n}”?`,
 loaded:n=>`Plan loaded: ${n}`, editLater:'Changes will apply after “Reset”.', maxSteps:'A plan can have up to 12 steps.',
 updated:'The app has been updated.',
 tplMorning:'Morning', tplHomework:'Homework', tplOut:'Leaving the house',
 i_read:'reading', i_write:'writing', i_count:'counting', i_draw:'drawing', i_clean:'tidying up', i_dress:'getting dressed',
 i_break:'break', i_move:'moving', i_eat:'eating', i_teeth:'brushing teeth', i_shoes:'shoes and coat', i_bag:'packing the bag',
 i_out:'heading out', i_star:'task',
 igUrl:'https://www.instagram.com/the.little.compass/', igName:'@the.little.compass'
}};

/* ---------- Ustawienia (zapisywane na urządzeniu) ---------- */
const KEY = 'mk-ustawienia', STATE_KEY = 'mk-stan';
const S = {
  lang: (navigator.language || 'pl').toLowerCase().startsWith('pl') ? 'pl' : 'en',
  mode:'timer', mins:5, icon:'read', task:null,
  sound:'bell', vol:60, warn:true, vib:true, digits:true, color:true, anim:true, stickers:true, auto:true, theme:'auto',
  plan:null, favs:[], st:{d:'', n:0}
};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };
const t = (k, ...a) => { const v = (T[S.lang] || T.pl)[k] ?? T.pl[k] ?? k; return typeof v === 'function' ? v(...a) : v; };

/* ---------- Piktogramy (rysowane od zera, w kolorach marki) ---------- */
const c = {sage:'#6E8466', dsage:'#4F6448', lsage:'#A3B19B', psage:'#CDD3C4', terra:'#C98A76', dterra:'#9A5A45', blue:'#4E6A7C', lblue:'#E1E8EE', cream:'#F7F1E8', ink:'#2B352D', rose:'#F3E3DC', white:'#FFFFFF'};
const ICONS = {
 read:`<path d="M5 13c7-2.5 13-1.5 19 3v23c-6-4.5-12-5.5-19-3z" fill="${c.sage}"/><path d="M43 13c-7-2.5-13-1.5-19 3v23c6-4.5 12-5.5 19-3z" fill="${c.lsage}"/><path d="M9.5 19.5c3-.7 6-.4 9.5 1.2M9.5 25c3-.7 6-.4 9.5 1.2M29 20.7c3.4-1.6 6.4-1.9 9.5-1.2M29 26.2c3.4-1.6 6.4-1.9 9.5-1.2" stroke="${c.cream}" stroke-width="2" stroke-linecap="round" fill="none"/>`,
 write:`<rect x="7" y="7" width="25" height="34" rx="3.5" fill="${c.white}" stroke="${c.lsage}" stroke-width="2.2"/><path d="M12.5 15h14M12.5 21h14M12.5 27h9" stroke="${c.lsage}" stroke-width="2.2" stroke-linecap="round"/><g transform="rotate(35 34 25)"><rect x="30" y="7" width="8" height="25" rx="1.8" fill="${c.terra}"/><rect x="30" y="7" width="8" height="5" rx="1.5" fill="${c.dterra}"/><path d="M30 32h8l-4 7.5z" fill="${c.rose}"/><path d="M32.6 36.8h2.8L34 39.5z" fill="${c.ink}"/></g>`,
 count:`<rect x="6" y="8" width="36" height="32" rx="5" fill="none" stroke="${c.dsage}" stroke-width="3"/><path d="M8 17h32M8 24h32M8 31h32" stroke="${c.lsage}" stroke-width="2"/><circle cx="14" cy="17" r="3.4" fill="${c.terra}"/><circle cx="14" cy="24" r="3.4" fill="${c.blue}"/><circle cx="21" cy="24" r="3.4" fill="${c.blue}"/><circle cx="14" cy="31" r="3.4" fill="${c.sage}"/><circle cx="21" cy="31" r="3.4" fill="${c.sage}"/><circle cx="28" cy="31" r="3.4" fill="${c.sage}"/>`,
 draw:`<rect x="5" y="9" width="30" height="30" rx="4" fill="${c.white}" stroke="${c.lsage}" stroke-width="2.2"/><circle cx="15" cy="19" r="4.2" fill="${c.terra}"/><path d="M7 37c5-8 11-10 17-6 3-3 6-4 9-2v8z" fill="${c.sage}"/><g transform="rotate(30 38 24)"><rect x="34.5" y="8" width="7" height="22" rx="2" fill="${c.blue}"/><path d="M34.5 30h7l-3.5 7z" fill="${c.ink}"/><rect x="34.5" y="13" width="7" height="3" fill="${c.lblue}"/></g>`,
 clean:`<path d="M24 4v19" stroke="${c.dterra}" stroke-width="4" stroke-linecap="round"/><rect x="15" y="21" width="18" height="6" rx="2.5" fill="${c.dsage}"/><path d="M15.5 27h17l4.5 14H11z" fill="${c.lsage}"/><path d="M17 31l-1.5 8M21 31l-.5 8.5M25 31l.5 8.5M29 31l1.5 8" stroke="${c.sage}" stroke-width="1.8" stroke-linecap="round"/><circle cx="6.5" cy="40" r="1.8" fill="${c.terra}"/><circle cx="42" cy="38" r="1.5" fill="${c.terra}"/>`,
 dress:`<path d="M17 7l-11 6 4.5 9.5 5.5-2.5V41h16V20l5.5 2.5L42 13 31 7c-1 3.5-3.8 5.5-7 5.5S18 10.5 17 7z" fill="${c.blue}"/><path d="M16 27h16v5H16z" fill="${c.lblue}"/><path d="M17 7c1 3.5 3.8 5.5 7 5.5s6-2 7-5.5" stroke="${c.ink}" stroke-opacity=".25" stroke-width="1.6" fill="none"/>`,
 break:`<rect x="9" y="12" width="30" height="17" rx="6" fill="${c.sage}"/><rect x="4" y="21" width="9.5" height="15" rx="4.5" fill="${c.dsage}"/><rect x="34.5" y="21" width="9.5" height="15" rx="4.5" fill="${c.dsage}"/><rect x="11.5" y="25" width="25" height="10" rx="3.5" fill="${c.lsage}"/><path d="M9 36v5M39 36v5" stroke="${c.dsage}" stroke-width="3" stroke-linecap="round"/><rect x="15" y="15" width="10" height="10" rx="3" transform="rotate(-12 20 20)" fill="${c.terra}"/>`,
 move:`<circle cx="24" cy="9" r="5.5" fill="${c.terra}"/><path d="M24 16v13M24 19l-10-7M24 19l10-7M24 29l-8.5 11M24 29l8.5 11" stroke="${c.sage}" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M7 43h34" stroke="${c.lsage}" stroke-width="2.4" stroke-linecap="round"/>`,
 eat:`<circle cx="24" cy="25" r="13.5" fill="${c.white}" stroke="${c.lsage}" stroke-width="2.6"/><circle cx="24" cy="25" r="8.5" fill="${c.rose}"/><circle cx="24" cy="26.5" r="5" fill="${c.terra}"/><path d="M24 21.5c0-2 1-3 2.5-3.5" stroke="${c.dsage}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M5.5 8v6.5c0 2.5 4 2.5 4 0V8M7.5 15v26" stroke="${c.dsage}" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M41.5 41V24c-3-2-3.5-11 0-16z" fill="${c.dsage}"/>`,
 teeth:`<path d="M12 9C7.5 9 5.5 12.5 6 17c.5 4 2.5 6 3 11 .5 5 1 11 3.5 11S15 31 18 31s2.5 8 5.5 8 3-6 3.5-11c.5-5 2.5-7 3-11 .5-4.5-1.5-8-6-8-2.5 0-4 1.5-6 1.5S14.5 9 12 9z" fill="${c.white}" stroke="${c.lsage}" stroke-width="2.2"/><rect x="35" y="18" width="5.5" height="25" rx="2.75" fill="${c.blue}"/><rect x="34" y="5" width="7.5" height="14" rx="2.5" fill="${c.lblue}"/><path d="M41.5 8h3.5M41.5 11.5h3.5M41.5 15h3.5" stroke="${c.lsage}" stroke-width="2.2" stroke-linecap="round"/><path d="M27 4.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="${c.terra}"/>`,
 shoes:`<path d="M4 33V17h10c1 5.5 6 8.5 12 8.5h6.5c5.5 0 9.5 3 9.5 7.5z" fill="${c.terra}"/><rect x="4" y="33" width="38" height="5.5" rx="2.75" fill="${c.dsage}"/><path d="M15.5 21.5l3-3M19 24l3-3M22.5 25.5l3-3" stroke="${c.cream}" stroke-width="2" stroke-linecap="round"/>`,
 bag:`<path d="M18.5 12V9a5.5 5.5 0 0 1 11 0v3" stroke="${c.dsage}" stroke-width="3" fill="none"/><rect x="10" y="12" width="28" height="31" rx="9" fill="${c.sage}"/><rect x="15" y="26" width="18" height="12" rx="4.5" fill="${c.lsage}"/><path d="M10 22h28" stroke="${c.dsage}" stroke-width="2"/><rect x="22" y="23" width="4" height="7" rx="1.5" fill="${c.terra}"/>`,
 out:`<path d="M5 43h38" stroke="${c.lsage}" stroke-width="2.6" stroke-linecap="round"/><rect x="11" y="5" width="22" height="38" rx="3" fill="${c.terra}"/><rect x="15" y="10" width="14" height="12" rx="2" fill="${c.dterra}" opacity=".35"/><rect x="15" y="26" width="14" height="12" rx="2" fill="${c.dterra}" opacity=".35"/><circle cx="29" cy="25" r="2" fill="${c.cream}"/><path d="M36 19l5 5-5 5" stroke="${c.sage}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
 star:`<circle cx="24" cy="24" r="18" fill="none" stroke="${c.sage}" stroke-width="2.6"/><path d="M24 9c1 9.5 5.5 14 15 15-9.5 1-14 5.5-15 15-1-9.5-5.5-14-15-15 9.5-1 14-5.5 15-15z" fill="${c.terra}"/><circle cx="24" cy="24" r="2.2" fill="${c.cream}"/>`
};
const ICON_KEYS = Object.keys(ICONS);
const svgIcon = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[k] || ICONS.star}</svg>`;
const label = k => t('i_' + (ICONS[k] ? k : 'star'));
const stepLabel = s => (s.n && s.n.trim()) || label(s.i);

/* ---------- Gotowe plany ---------- */
const TEMPLATES = {
  tplMorning:  [{i:'dress',m:5},{i:'teeth',m:3},{i:'eat',m:15},{i:'bag',m:3},{i:'shoes',m:5}],
  tplHomework: [{i:'write',m:10},{i:'break',m:3},{i:'count',m:10},{i:'break',m:3},{i:'read',m:10}],
  tplOut:      [{i:'clean',m:5},{i:'shoes',m:5},{i:'bag',m:2},{i:'out',m:1}]
};
const clone = a => JSON.parse(JSON.stringify(a));
if (!Array.isArray(S.plan) || !S.plan.length) S.plan = clone(TEMPLATES.tplHomework);

/* ---------- Stan odliczania ---------- */
// Czas liczony od zegara systemowego (Date.now), więc nie „ucieka” po przełączeniu karty.
let mode = S.mode, cur = [], idx = 0, total = 0, left = 0, endAt = 0, running = false, warned = false;
let wBase = 0, wStart = 0, laps = [];
let raf = 0, iv = 0, wake = null, actx = null, master = null, pendingReload = false;

function segments(){ return mode === 'plan' ? clone(S.plan) : [{i:S.icon, n:S.task, m:S.mins}]; }
function loadSeg(i){ idx = i; total = left = Math.round(cur[i].m * 60000); warned = false; }
function persist(){
  try { localStorage.setItem(STATE_KEY, JSON.stringify({mode, cur, idx, total, left, endAt, running, wBase, wStart, laps})); } catch(e) {}
}

/* ---------- Tarcza ---------- */
const C = 150, R = 118;
const pt = (a, r) => [C + r * Math.sin(a), C - r * Math.cos(a)];
(function buildDial(){
  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * 2 * Math.PI, big = i % 5 === 0, [x1, y1] = pt(a, R + (big ? 10 : 12)), [x2, y2] = pt(a, R + 17);
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--s2)" stroke-width="${big ? 3 : 1.4}" stroke-linecap="round"/>`;
  }
  const rose = `<g><path d="M150 108l7 35 35 7-35 7-7 35-7-35-35-7 35-7z" fill="var(--card)"/><path d="M150 108l7 35-7 7z" fill="var(--t1)"/><path d="M150 108l-7 35 7 7z" fill="#e3b4a4"/><circle cx="150" cy="150" r="5" fill="var(--s4)"/></g>`;
  $('dial').innerHTML = `<circle cx="150" cy="150" r="146" fill="var(--rose)"/><circle cx="150" cy="150" r="${R}" fill="var(--face)"/>${ticks}<path id="wedge" fill="var(--s3)"/>${rose}`;
})();
const wedge = $('wedge');
function arc(f){
  if (f <= 0) return '';
  if (f >= .9999) return `M${C} ${C-R}A${R} ${R} 0 1 1 ${C-.01} ${C-R}Z`;
  const [x, y] = pt(f * 2 * Math.PI, R);
  return `M${C} ${C}L${C} ${C-R}A${R} ${R} 0 ${f > .5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`;
}
const fmt = ms => { const s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return `${String(m).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`; };
const fmtW = ms => { const d = Math.floor(ms / 100), s = Math.floor(d / 10), m = Math.floor(s / 60); return `${String(m).padStart(2,'0')}:${String(s % 60).padStart(2,'0')},${d % 10}`; };
const elapsed = () => wBase + (running ? Date.now() - wStart : 0);

function draw(){
  const tm = $('time');
  if (mode === 'watch') {
    const el = elapsed();
    wedge.setAttribute('d', arc((el % 60000) / 60000)); wedge.setAttribute('fill', 'var(--s3)');
    tm.textContent = fmtW(el);
  } else {
    const f = total ? left / total : 0;
    wedge.setAttribute('d', arc(f));
    wedge.setAttribute('fill', S.color && f < .2 && left > 0 ? 'var(--t1)' : 'var(--s3)');
    tm.textContent = fmt(left);
  }
  tm.classList.toggle('hide', !S.digits);
}

/* ---------- Główna pętla ---------- */
function tick(){
  if (!running) return;
  if (mode !== 'watch') {
    left = Math.max(0, endAt - Date.now());
    if (S.warn && !warned && total >= 120000 && left <= 60000 && left > 0) {
      warned = true; play('warn'); vibrate([90]);
      hint(t('warn')); say(t('warn'));
    }
    if (left <= 0) { segmentEnd(); if (!running) return; }
  }
  draw();
}
function frame(){ tick(); if (running) raf = requestAnimationFrame(frame); }
function startLoops(){ cancelAnimationFrame(raf); clearInterval(iv); raf = requestAnimationFrame(frame); iv = setInterval(tick, 1000); }
function stopLoops(){ cancelAnimationFrame(raf); clearInterval(iv); }

function start(){
  ensureAudio();
  if (mode === 'watch') { wStart = Date.now(); }
  else { if (left <= 0) { cur = segments(); loadSeg(0); } endAt = Date.now() + left; }
  running = true; startLoops(); keepAwake(true);
  ui(); say(t('started')); persist();
}
function pause(){
  if (!running) return;
  if (mode === 'watch') wBase += Date.now() - wStart; else left = Math.max(0, endAt - Date.now());
  running = false; stopLoops(); keepAwake(false);
  ui(); say(t('paused')); persist();
}
function reset(){
  running = false; stopLoops(); keepAwake(false);
  if (mode === 'watch') { wBase = 0; laps = []; renderLaps(); }
  else { cur = segments(); loadSeg(0); }
  ui(); persist();
}

// Koniec jednego odcinka czasu (w minutniku = koniec, w planie = następny krok)
function segmentEnd(){
  const late = Date.now() - endAt > 8000;   // aplikacja była zamknięta – nadrabiamy po cichu
  addStar(!late);
  if (mode === 'plan' && idx < cur.length - 1) {
    const prevEnd = endAt;
    loadSeg(idx + 1);
    if (S.auto) {
      endAt = prevEnd + total; left = Math.max(0, endAt - Date.now());
      if (!late) { play('step'); vibrate([150, 100, 150]); toast(t('nowIs', stepLabel(cur[idx]))); }
      say(t('nowIs', stepLabel(cur[idx])));
      if (left <= 0) return segmentEnd();
      ui(); persist();
    } else {
      running = false; stopLoops(); keepAwake(false);
      if (!late) { play('step'); vibrate([150, 100, 150]); }
      ui(); hint(t('hReady')); say(t('nowIs', stepLabel(cur[idx])) + '. ' + t('hReady')); persist();
    }
    return;
  }
  finish(late);
}
function finish(late){
  running = false; left = 0; stopLoops(); keepAwake(false); draw();
  const isPlan = mode === 'plan';
  $('doneT').textContent = isPlan ? t('doneTPlan') : t('doneT');
  const task = mode === 'timer' ? stepLabel(cur[0]) : '';
  $('doneP').textContent = isPlan ? t('donePlan') : (task ? t('doneTask', task) : t('doneDefault'));
  $('done').classList.add('show'); $('again').focus();
  if (!late) { play('end'); vibrate([300, 150, 300, 150, 300]); }
  ui(); hint(t('hEnd')); persist();
  if (pendingReload) location.reload();
}

/* ---------- Gwiazdki ---------- */
const today = () => new Date().toISOString().slice(0, 10);
function addStar(animate){
  if (!S.stickers) return;
  if (S.st.d !== today()) S.st = {d:today(), n:0};
  S.st.n++; save(); renderStars(animate);
}
const starSvg = (col, cls) => `<svg viewBox="0 0 48 48" class="${cls}" aria-hidden="true"><path d="M24 4c1.5 12.5 7.5 18.5 20 20-12.5 1.5-18.5 7.5-20 20-1.5-12.5-7.5-18.5-20-20 12.5-1.5 18.5-7.5 20-20z" fill="${col}"/><circle cx="24" cy="24" r="3" fill="#F7F1E8"/></svg>`;
function renderStars(animateLast){
  if (S.st.d !== today()) S.st = {d:today(), n:0};
  const n = S.st.n, cols = [c.terra, c.sage, c.blue], show = Math.min(n, 24);
  let h = '';
  for (let i = 0; i < show; i++) h += starSvg(cols[i % 3], animateLast && i === show - 1 ? 'new' : '');
  if (n > show) h += `<span class="more">+${n - show}</span>`;
  $('stickers').innerHTML = h;
  $('stickers').setAttribute('aria-label', t('starsCount', n));
  $('stickersEmpty').hidden = n > 0;
  $('boxStickers').hidden = !S.stickers;
}

/* ---------- Dźwięki (tworzone w przeglądarce, bez plików) ---------- */
function ensureAudio(){
  try {
    if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); master = actx.createGain(); master.connect(actx.destination); }
    if (actx.state === 'suspended') actx.resume();
  } catch(e) { actx = null; }
}
function note(f, at, dur, peak, type, partials){
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type || 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(peak, at + .025); g.gain.exponentialRampToValueAtTime(.0001, at + dur);
  o.connect(g).connect(master); o.start(at); o.stop(at + dur + .05);
  (partials || []).forEach(([mul, amp]) => note(f * mul, at, dur * .6, peak * amp, 'sine'));
}
const SOUNDS = {
  bell: {warn:[784], step:[659, 880], end:[659, 784, 988], gap:.42, dur:1.8, type:'sine', part:[[2.76, .18]]},
  chime:{warn:[1318], step:[1046, 1318], end:[1046, 1318, 1568, 2093], gap:.3, dur:1.4, type:'triangle', part:[]},
  wood: {warn:[523], step:[523, 659], end:[523, 587, 659, 784, 1046], gap:.18, dur:.45, type:'sine', part:[[4, .25]]},
  gong: {warn:[262], step:[220, 262], end:[196], gap:.7, dur:4, type:'sine', part:[[1.5, .35], [2, .2]]}
};
function play(kind){
  if (S.sound === 'off') return;
  ensureAudio(); if (!actx) return;
  const s = SOUNDS[S.sound] || SOUNDS.bell, v = Math.pow(S.vol / 100, 1.6) * .5;
  master.gain.setValueAtTime(v, actx.currentTime);
  const notes = s[kind === 'test' ? 'end' : kind], now = actx.currentTime + .05;
  notes.forEach((f, i) => note(f, now + i * s.gap, s.dur, kind === 'warn' ? .5 : .8, s.type, s.part));
}
function vibrate(p){ try { if (S.vib && navigator.vibrate) navigator.vibrate(p); } catch(e) {} }

/* ---------- Ekran: blokada wygaszania i pełny ekran ---------- */
async function keepAwake(on){
  try {
    if (on && 'wakeLock' in navigator) { if (!wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } }
    else if (!on && wake) { await wake.release(); wake = null; }
  } catch(e) { wake = null; }
}
const stage = $('stage');
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const canFs = () => !!(stage.requestFullscreen || stage.webkitRequestFullscreen) && !/iPhone|iPod/.test(navigator.userAgent);
function isFull(){ return !!fsEl() || document.body.classList.contains('focus'); }
function toggleFull(){
  if (isFull()) {
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    document.body.classList.remove('focus');
  } else if (canFs()) {
    const p = (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage);
    if (p && p.catch) p.catch(() => document.body.classList.add('focus'));
  } else document.body.classList.add('focus');   // np. iPhone: „tryb skupienia” zamiast pełnego ekranu
  setTimeout(ui, 60);
}
const onFs = () => { const el = fsEl(); (el || document.body).appendChild($('done')); ui(); };
document.addEventListener('fullscreenchange', onFs);
document.addEventListener('webkitfullscreenchange', onFs);

/* ---------- Komunikaty ---------- */
const hint = s => { $('hint').textContent = s; };
let sayT = 0;
const say = s => { clearTimeout(sayT); $('live').textContent = ''; sayT = setTimeout(() => { $('live').textContent = s; }, 50); };
let toastT = 0;
function toast(s){ const el = $('toast'); el.textContent = s; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3200); }

/* ---------- Widok ---------- */
function ui(){
  const plan = mode === 'plan', watch = mode === 'watch', timer = mode === 'timer';
  ['Timer', 'Plan', 'Watch'].forEach(k => $('tab' + k).setAttribute('aria-pressed', mode === k.toLowerCase()));
  $('boxCustom').hidden = $('boxPicto').hidden = !timer;
  $('boxPlan').hidden = $('boxFav').hidden = !plan;
  $('boxLaps').hidden = !watch;
  $('presets').hidden = !timer;
  $('lap').hidden = !watch;
  $('skip').hidden = !plan;
  $('skip').disabled = !plan || idx >= cur.length - 1;

  // Wiersz „Teraz”
  const seg = !watch && cur[idx] ? cur[idx] : {i:S.icon, n:S.task};
  $('nowIcon').innerHTML = svgIcon(plan ? seg.i : S.icon);
  $('task').hidden = plan; $('stepName').hidden = !plan;
  if (plan) $('stepName').textContent = stepLabel(seg);
  else if (document.activeElement !== $('task')) $('task').value = S.task ?? label(S.icon);

  // „Potem” i kropki postępu
  $('nextRow').hidden = $('dots').hidden = !plan;
  if (plan) {
    const nx = cur[idx + 1];
    $('nextIcon').innerHTML = svgIcon(nx ? nx.i : 'star');
    $('nextName').textContent = nx ? stepLabel(nx) : t('lastStep');
    $('nextMins').textContent = nx ? `(${nx.m} ${t('min')})` : '';
    $('dots').innerHTML = cur.map((_, i) => `<i class="${i < idx ? 'ok' : i === idx ? 'on' : ''}"></i>`).join('');
    document.querySelectorAll('#planList li').forEach((li, i) => li.classList.toggle('cur', (running || left < total) && i === idx));
  }

  // Przycisk główny i podpowiedź
  const fresh = watch ? wBase === 0 : (left === total);
  const go = $('go');
  go.textContent = running ? t('pause') : (fresh || left <= 0) ? t('start') : t('resume');
  go.classList.toggle('run', running);
  if (running) hint(watch ? t('hWatchRun') : plan ? t('hStep', idx + 1, cur.length) : t('hRun'));
  else if (!fresh && left > 0) hint(t('hPause'));
  else if (watch) hint(t('hWatchIdle'));
  else if (plan) hint(t('hStep', idx + 1, cur.length) + ' · ' + t('hPress'));
  else hint(t('hIdle'));

  $('fullTxt').textContent = isFull() ? t('fullExit') : t('full');
  document.body.classList.toggle('anim', !!S.anim);
  draw();
}

function renderPresets(){
  $('presets').innerHTML = [1, 2, 3, 5, 10, 15, 20, 30].map(p =>
    `<button class="chip${p === S.mins ? ' on' : ''}" data-m="${p}" aria-pressed="${p === S.mins}">${p} ${t('min')}</button>`).join('');
}
function renderPicto(){
  $('pictoGrid').innerHTML = ICON_KEYS.map(k =>
    `<button class="picto" data-k="${k}" aria-pressed="${k === S.icon}"><span class="badge">${svgIcon(k)}</span>${esc(label(k))}</button>`).join('');
}
function renderLaps(){
  // Każda próba pokazuje swój własny czas (od poprzedniego zapisu)
  $('laps').innerHTML = laps.map((l, i) => `<li><span>${t('attempt')} ${i + 1}</span><span>${fmtW(l - (laps[i - 1] || 0))}</span></li>`).reverse().join('');
  $('lapEmpty').hidden = laps.length > 0;
}

/* ---------- Plan kroków: edycja ---------- */
function renderPlan(){
  const list = $('planList');
  list.innerHTML = S.plan.map((s, i) => `
    <li data-i="${i}">
      <button class="pick" data-act="pick" aria-label="${esc(t('changeIcon', label(s.i)))}">${svgIcon(s.i)}</button>
      <div class="mid">
        <input class="inp" type="text" maxlength="28" data-act="name" value="${esc(stepLabel(s))}" aria-label="${esc(t('stepName', i + 1))}">
        <div class="row2">
          <label class="mins"><input class="inp" type="number" inputmode="decimal" min="0.5" max="180" step="0.5" data-act="mins" value="${s.m}" aria-label="${esc(t('stepMins', i + 1))}"> ${t('min')}</label>
          <div class="tools">
            <button class="btn small" data-act="up" aria-label="${esc(t('up'))}" ${i === 0 ? 'disabled' : ''}>↑</button>
            <button class="btn small" data-act="down" aria-label="${esc(t('down'))}" ${i === S.plan.length - 1 ? 'disabled' : ''}>↓</button>
            <button class="btn small" data-act="del" aria-label="${esc(t('del'))}" ${S.plan.length < 2 ? 'disabled' : ''}>✕</button>
          </div>
        </div>
      </div>
    </li>`).join('');
  const sum = S.plan.reduce((a, s) => a + s.m, 0);
  $('planTotal').textContent = t('total', Math.round(sum * 10) / 10, S.plan.length);
  $('addStep').disabled = S.plan.length >= 12;
}
function planChanged(rerender = true){
  save(); if (rerender) renderPlan();
  if (mode !== 'plan') return;
  const fresh = !running && (left === total || left <= 0);
  if (fresh) { cur = segments(); loadSeg(0); ui(); persist(); }
  else toast(t('editLater'));
}
$('planList').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'INPUT') return;
  const i = +b.closest('li').dataset.i, act = b.dataset.act, p = S.plan;
  if (act === 'up' && i > 0) [p[i - 1], p[i]] = [p[i], p[i - 1]];
  else if (act === 'down' && i < p.length - 1) [p[i + 1], p[i]] = [p[i], p[i + 1]];
  else if (act === 'del' && p.length > 1) p.splice(i, 1);
  else if (act === 'pick') return openPicker(i);
  planChanged();
  const again = $('planList').querySelector(`li[data-i="${Math.min(act === 'up' ? i - 1 : act === 'down' ? i + 1 : i, p.length - 1)}"] [data-act="${act}"]`);
  if (again && !again.disabled) again.focus();
});
$('planList').addEventListener('change', e => {
  const el = e.target, li = el.closest('li'); if (!li) return;
  const s = S.plan[+li.dataset.i];
  if (el.dataset.act === 'name') { const v = el.value.trim(); s.n = v && v !== label(s.i) ? v : null; }
  if (el.dataset.act === 'mins') { const m = Math.min(180, Math.max(.5, Math.round((parseFloat(String(el.value).replace(',', '.')) || 1) * 2) / 2)); s.m = m; el.value = m; }
  planChanged(el.dataset.act !== 'name' || !s.n);
});
$('addStep').onclick = () => {
  if (S.plan.length >= 12) return toast(t('maxSteps'));
  S.plan.push({i:'break', m:3}); planChanged();
  const last = $('planList').lastElementChild; if (last) last.querySelector('[data-act="pick"]').focus();
};

// Okno wyboru obrazka dla kroku
let pickFor = -1;
function openPicker(i){
  pickFor = i;
  $('pickGrid').innerHTML = ICON_KEYS.map(k =>
    `<button class="picto" data-k="${k}" aria-pressed="${k === S.plan[i].i}"><span class="badge">${svgIcon(k)}</span>${esc(label(k))}</button>`).join('');
  const d = $('pickDlg');
  if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  const sel = $('pickGrid').querySelector('[aria-pressed=true]'); if (sel) sel.focus();
}
function closePicker(){
  const d = $('pickDlg'); if (d.close) d.close(); else d.removeAttribute('open');
  const b = $('planList').querySelector(`li[data-i="${pickFor}"] [data-act="pick"]`); if (b) b.focus();
}
$('pickGrid').onclick = e => {
  const b = e.target.closest('[data-k]'); if (!b || pickFor < 0) return;
  S.plan[pickFor].i = b.dataset.k; planChanged(); closePicker();
};
$('pickClose').onclick = closePicker;

// Gotowe i ulubione plany
function renderFavs(){
  $('tplList').innerHTML = Object.keys(TEMPLATES).map(k => `<button class="btn small" data-tpl="${k}">${esc(t(k))}</button>`).join('');
  $('favList').innerHTML = S.favs.map((f, i) => {
    const sum = f.steps.reduce((a, s) => a + s.m, 0);
    return `<li><button class="btn small" data-fav="${i}">${esc(f.name)} · ${sum} ${t('min')}</button><button class="btn small ghost icon-btn" data-delfav="${i}" aria-label="${esc(t('delFav', f.name))}">✕</button></li>`;
  }).join('');
  $('favEmpty').hidden = S.favs.length > 0;
}
function loadPlan(steps, name){
  if (running) pause();
  S.plan = clone(steps); save(); renderPlan();
  cur = segments(); loadSeg(0); ui(); persist();
  toast(t('loaded', name));
}
$('tplList').onclick = e => { const b = e.target.closest('[data-tpl]'); if (b) loadPlan(TEMPLATES[b.dataset.tpl], t(b.dataset.tpl)); };
$('favList').onclick = e => {
  const a = e.target.closest('[data-fav]'), d = e.target.closest('[data-delfav]');
  if (a) { const f = S.favs[+a.dataset.fav]; loadPlan(f.steps, f.name); }
  if (d) { const f = S.favs[+d.dataset.delfav]; if (confirm(t('favDelQ', f.name))) { S.favs.splice(+d.dataset.delfav, 1); save(); renderFavs(); } }
};
$('saveFav').onclick = () => {
  const name = (prompt(t('favName'), t('favDefault', S.favs.length + 1)) || '').trim().slice(0, 40);
  if (!name) return;
  S.favs.push({name, steps: clone(S.plan)}); save(); renderFavs(); toast(t('favSaved', name));
};

/* ---------- Minutnik: czas i piktogram ---------- */
function setMins(m){
  m = Math.min(180, Math.max(.5, Math.round(m * 2) / 2));
  S.mins = m; save(); $('mins').value = m;
  if (mode === 'timer') { running = false; stopLoops(); keepAwake(false); cur = segments(); loadSeg(0); }
  renderPresets(); ui(); persist();
}
$('presets').onclick = e => { const b = e.target.closest('[data-m]'); if (b) setMins(+b.dataset.m); };
$('minus').onclick = () => setMins(S.mins - 1 < .5 ? .5 : S.mins - 1);
$('plus').onclick = () => setMins(S.mins < 1 ? 1 : S.mins + 1);
$('mins').onchange = e => setMins(parseFloat(String(e.target.value).replace(',', '.')) || 5);
$('pictoGrid').onclick = e => {
  const b = e.target.closest('[data-k]'); if (!b) return;
  S.icon = b.dataset.k; S.task = null; save();
  if (mode === 'timer' && cur[0]) { cur[0].i = S.icon; cur[0].n = null; }
  renderPicto(); ui();
};
$('task').oninput = e => { S.task = e.target.value; save(); if (mode === 'timer' && cur[0]) cur[0].n = S.task; };

/* ---------- Tryby ---------- */
function setMode(m){
  if (running) pause();
  mode = S.mode = m; save();
  if (m === 'watch') { renderLaps(); } else { cur = segments(); loadSeg(0); }
  running = false; ui(); persist();
}
$('tabTimer').onclick = () => setMode('timer');
$('tabPlan').onclick = () => setMode('plan');
$('tabWatch').onclick = () => setMode('watch');

/* ---------- Przyciski sceny ---------- */
$('go').onclick = () => running ? pause() : start();
$('reset').onclick = reset;
$('full').onclick = toggleFull;
$('lap').onclick = () => { const e = elapsed(), prev = laps[laps.length - 1] || 0; if (e > prev) { laps.push(e); renderLaps(); say(`${t('attempt')} ${laps.length}: ${fmtW(e - prev)}`); persist(); } };
$('skip').onclick = () => {
  if (mode !== 'plan' || idx >= cur.length - 1) return;
  const was = running; loadSeg(idx + 1);
  if (was) endAt = Date.now() + left;
  ui(); say(t('nowIs', stepLabel(cur[idx]))); persist();
};
const closeDone = () => { $('done').classList.remove('show'); $('go').focus(); };
$('close').onclick = () => { closeDone(); reset(); };
$('again').onclick = () => { closeDone(); reset(); start(); };

/* ---------- Ustawienia ---------- */
const checks = [['oWarn','warn'], ['oVib','vib'], ['oDigits','digits'], ['oColor','color'], ['oAnim','anim'], ['oStickers','stickers'], ['oAuto','auto']];
checks.forEach(([id, k]) => { $(id).checked = !!S[k]; $(id).onchange = e => { S[k] = e.target.checked; save(); renderStars(); ui(); }; });
if (!('vibrate' in navigator)) $('oVib').closest('label').hidden = true;
$('oSound').value = S.sound; $('oSound').onchange = e => { S.sound = e.target.value; save(); play('test'); };
$('oVol').value = S.vol; $('volOut').textContent = S.vol + '%';
$('oVol').oninput = e => { S.vol = +e.target.value; $('volOut').textContent = S.vol + '%'; save(); };
$('oVol').onchange = () => play('warn');
$('testSound').onclick = () => { ensureAudio(); play('test'); };
function applyTheme(){
  if (S.theme === 'light' || S.theme === 'dark') document.documentElement.dataset.theme = S.theme;
  else delete document.documentElement.dataset.theme;
}
$('oTheme').value = S.theme; $('oTheme').onchange = e => { S.theme = e.target.value; save(); applyTheme(); };
$('clearStickers').onclick = () => { S.st = {d:today(), n:0}; save(); renderStars(); };

/* ---------- Język ---------- */
function applyLang(){
  document.documentElement.lang = S.lang;
  document.title = t('title');
  document.querySelectorAll('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll('[data-ia]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.ia)); });
  $('langPl').setAttribute('aria-pressed', S.lang === 'pl'); $('langEn').setAttribute('aria-pressed', S.lang === 'en');
  $('igLink').href = t('igUrl'); $('igLink').textContent = t('igName');
  $('volOut').textContent = S.vol + '%';
  renderPresets(); renderPicto(); renderPlan(); renderFavs(); renderLaps(); renderStars(); ui();
}
$('langPl').onclick = () => { S.lang = 'pl'; save(); applyLang(); };
$('langEn').onclick = () => { S.lang = 'en'; save(); applyLang(); };

/* ---------- Klawiatura ---------- */
document.addEventListener('keydown', e => {
  if ($('pickDlg').open) return;
  if ($('done').classList.contains('show')) { if (e.key === 'Escape') { e.preventDefault(); $('close').click(); } return; }
  const tag = e.target.tagName;
  if (tag === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'range' || tag === 'SELECT' || tag === 'TEXTAREA') return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'Space' || e.key === ' ') { if (tag === 'BUTTON' && e.target !== $('go')) return; e.preventDefault(); $('go').click(); }
  else if (e.key === 'r' || e.key === 'R') reset();
  else if (e.key === 'f' || e.key === 'F') toggleFull();
  else if ((e.key === 'n' || e.key === 'N') && mode === 'plan') $('skip').click();
  else if (e.key === 'Escape' && document.body.classList.contains('focus')) toggleFull();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && running) { keepAwake(true); startLoops(); tick(); }
});

/* ---------- Start aplikacji: przywróć zapisany stan ---------- */
function restore(){
  let st = null;
  try { st = JSON.parse(localStorage.getItem(STATE_KEY) || 'null'); } catch(e) {}
  if (st && st.mode === mode && (mode === 'watch' || (Array.isArray(st.cur) && st.cur.length))) {
    if (mode === 'watch') { wBase = st.wBase || 0; wStart = st.wStart || 0; laps = st.laps || []; running = !!st.running; }
    else { cur = st.cur; idx = Math.min(st.idx || 0, cur.length - 1); total = st.total; left = st.left; endAt = st.endAt; running = !!st.running; warned = running && left <= 60000; }
    if (running) { startLoops(); keepAwake(true); }
    return;
  }
  if (mode !== 'watch') { cur = segments(); loadSeg(0); }
}
applyTheme();
$('time').setAttribute('role', 'timer');
$('mins').value = S.mins;
restore();
applyLang();

/* ---------- Tryb offline (service worker) ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return;            // pierwsza instalacja – nic nie przeładowujemy
    if (running) { pendingReload = true; toast(t('updated')); } else location.reload();
  });
}
})();
