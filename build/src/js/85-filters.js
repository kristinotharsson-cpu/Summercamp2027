/* ════════ SEARCH + FILTERS ════════ */
let activeCat = 'all';
let currentList = [];

/* ── search ──
   Looks through everything a card says, including the area, address, price and
   how to get there. Each word has to start a word on the card, so "art" finds
   "arts" and "artists" but not "start" or "party".

   "age 6", "3rd grade" or "kindergarten" are read as an age, since that is what
   a parent typing them means. Common Chinese words are read as their English
   match, because the camp details themselves are stored in English. */
const SEARCH_SKIP = new Set(['camp','camps','summer','program','programs','class','classes','kid','kids',
  'child','children','for','in','the','a','an','and','of','with','near','at','my','or','to','on']);

const ZH_WORDS = [
  // places
  ['唐人街','chinatown'],['華埠','chinatown'],['华埠','chinatown'],['市中心','downtown'],
  ['南端','south end'],['南區','south end'],['南区','south end'],['后湾','back bay'],['後灣','back bay'],
  ['灯塔山','beacon hill'],['燈塔山','beacon hill'],['比肯山','beacon hill'],
  ['多切斯特','dorchester'],['多徹斯特','dorchester'],['南波士顿','south boston'],['南波士頓','south boston'],
  ['东波士顿','east boston'],['東波士頓','east boston'],['剑桥','cambridge'],['劍橋','cambridge'],
  ['萨默维尔','somerville'],['薩默維爾','somerville'],['芬威','fenway'],['查尔斯顿','charlestown'],['查爾斯頓','charlestown'],
  ['奥尔斯顿','allston'],['奧爾斯頓','allston'],['布莱顿','brighton'],['布萊頓','brighton'],
  ['罗克斯伯里','roxbury'],['羅克斯伯里','roxbury'],['牛顿','newton'],['牛頓','newton'],['米尔顿','milton'],['米爾頓','milton'],
  ['波士顿','boston'],['波士頓','boston'],
  // activities
  ['游泳','swim'],['艺术','art'],['藝術','art'],['美术','art'],['美術','art'],['画画','art'],['畫畫','art'],['绘画','art'],['繪畫','art'],
  ['音乐','music'],['音樂','music'],['舞蹈','dance'],['跳舞','dance'],['芭蕾','ballet'],
  ['戏剧','theat'],['戲劇','theat'],['表演','performing'],['足球','soccer'],['篮球','basketball'],['籃球','basketball'],
  ['网球','tennis'],['網球','tennis'],['棒球','baseball'],['冰球','hockey'],['帆船','sail'],['航海','sail'],
  ['攀岩','climb'],['匹克球','pickleball'],['体育','sports'],['體育','sports'],['运动','sports'],['運動','sports'],
  ['自然','nature'],['户外','outdoor'],['戶外','outdoor'],['科学','science'],['科學','science'],
  ['数学','math'],['數學','math'],['编程','coding'],['編程','coding'],['程式','coding'],['机器人','robot'],['機器人','robot'],
  ['阅读','reading'],['閱讀','reading'],['学术','academic'],['學術','academic'],
  ['普通话','mandarin'],['普通話','mandarin'],['国语','mandarin'],['國語','mandarin'],
  ['中文','chinese'],['汉语','chinese'],['漢語','chinese'],['华语','chinese'],['華語','chinese'],
  ['法语','french'],['法語','french'],['双语','bilingual'],['雙語','bilingual'],
  ['博物馆','museum'],['博物館','museum'],['童子军','scout'],['童子軍','scout'],['青年会','ymca'],['青年會','ymca'],
  // cost and logistics
  ['免费','free'],['免費','free'],['奖学金','financial aid'],['獎學金','financial aid'],['助学金','financial aid'],['助學金','financial aid'],
  ['经济援助','financial aid'],['經濟援助','financial aid'],['补助','financial aid'],['補助','financial aid'],
  ['过夜','overnight'],['過夜','overnight'],['住宿','overnight'],['巴士','bus'],['校车','bus'],['校車','bus'],
  ['午餐','lunch'],['午饭','lunch'],['午飯','lunch'],['半天','half day'],['半日','half day'],['全天','full day'],['全日','full day'],
  ['托管','extended'],['延时','extended'],['延時','extended'],['课后','extended'],['課後','extended'],
  ['学前','preschool'],['學前','preschool'],['幼儿','preschool'],['幼兒','preschool'],['青少年','teen'],
  ['残疾','disabilit'],['殘疾','disabilit'],['特殊需要','disabilit'],['特殊需求','disabilit'],
  ['幼儿园','kindergarten'],['幼兒園','kindergarten'],['幼稚园','kindergarten'],['幼稚園','kindergarten'],
  ['夏令营',''],['夏令營',''],['营地',''],['營地','']
].sort((a, b) => b[0].length - a[0].length);

function norm(s){
  return String(s == null ? '' : s).toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[’‘]/g, "'").replace(/[–—]/g, '-');
}
const hayCache = new Map();
function haystack(c){
  if (hayCache.has(c.id)) return hayCache.get(c.id);
  const bits = [c.name, c.description, (c.categories || []).join(' '), (c.categories || []).map(catLabel).join(' '),
    c.ages, c.cost, c.hours, c.registration, c.area, c.location, c.transport, c.contact, c.note, c.favoriteNote,
    c.status === 'confirmed' ? c.dates : '',
    isFree(c) ? 'free' : '', hasAid(c) ? 'financial aid sliding scale scholarship' : '',
    c.extendedDay === 'Yes' ? 'extended day before care after care aftercare early drop-off late pick-up' : '',
    c.favorite ? 'family favorite' : '',
    /overnight|sleepaway/i.test([c.area, c.hours, c.name].join(' ')) ? 'overnight sleepaway' : 'day camp'];
  const h = ' ' + norm(bits.filter(Boolean).join(' · ')) + ' ';
  hayCache.set(c.id, h);
  return h;
}
/* turn what was typed into: words to look for, and maybe an age */
function parseQuery(raw){
  let q = norm(raw);
  if (/[㐀-鿿]/.test(q)){
    // 六岁, 三年级: number words first, then "N 岁" is an age and "N 年级" a grade
    const ZH_NUM = {'一':1,'二':2,'两':2,'兩':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9,'十':10,'十一':11,'十二':12};
    q = q.replace(/(十[一二]?|[一二两兩三四五六七八九])\s*(?=岁|歲|年级|年級)/g, m => ZH_NUM[m.trim()])
         .replace(/(\d{1,2})\s*[岁歲]/g, ' age $1 ').replace(/(\d{1,2})\s*年[级級]/g, ' grade $1 ');
    ZH_WORDS.forEach(([zh, en]) => { if (q.includes(zh)) q = q.split(zh).join(' ' + en + ' '); });
  }
  let age = null;
  const take = (rx, fn) => { q = q.replace(rx, (...m) => { const a = fn(m); if (a != null && age == null) age = a; return ' '; }); };
  take(/\b(?:pre-?k|k1)\b/g, () => 4);
  take(/\bk0\b/g, () => 3);
  take(/\b(?:kindergarten|kindergartener|kindergartner|k2)\b/g, () => 5);
  take(/\b(?:grade\s*(\d{1,2})|(\d{1,2})(?:st|nd|rd|th)\s*grade(?:rs?)?)\b/g, m => +(m[1] || m[2]) + 5);
  take(/\b(?:ages?\s*(\d{1,2})|(\d{1,2})\s*(?:yo|y\/o|yrs?|years?)(?:\s*olds?)?)\b/g, m => +(m[1] || m[2]));
  const words = q.split(/[^a-z0-9㐀-鿿'&+.-]+/).map(w => w.replace(/^[.'-]+|[.'-]+$/g, ''))
                 .filter(w => /[a-z0-9\u3400-\u9fff]/.test(w) && !SEARCH_SKIP.has(w));
  return {words, age};
}
function matchWords(c, words){
  const h = haystack(c);
  return words.every(w => {
    const i = h.indexOf(w);
    if (i < 0) return false;
    // must begin a word somewhere on the card
    let from = 0, at;
    while ((at = h.indexOf(w, from)) !== -1){
      if (!/[a-z0-9]/.test(h[at - 1] || ' ')) return true;
      from = at + 1;
    }
    return /[㐀-鿿]/.test(w);
  });
}

/* ── filter state ── */
function val(id){ const e = document.getElementById(id); return e ? e.value : ''; }
function chk(id){ const e = document.getElementById(id); return e ? e.checked : false; }
function optText(id){ const e = document.getElementById(id); return e && e.selectedIndex > 0 ? e.options[e.selectedIndex].text : ''; }

function setCat(cat, el){
  activeCat = cat;
  document.querySelectorAll('.pill').forEach(p => {
    const on = p.dataset.cat === cat;
    p.classList.toggle('active', on);
    p.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  filter();
}

function campInWeek(camp, weekStr){
  if (!weekStr) return true;
  // a camp that has not posted 2027 dates cannot be said to run in any given week
  if (camp.status !== 'confirmed') return false;
  const p = weekStr.split('-').map(Number);
  const wStart = new Date(p[0], p[1]-1, p[2]);
  const wEnd   = new Date(p[0], p[1]-1, p[2]+6);
  const ranges = parseCampDateRanges(camp.dates);
  if (!ranges.length) return true;
  return ranges.some(r => r.start <= wEnd && r.end >= wStart);
}

function filter(){
  const q = parseQuery(val('search'));
  const arf = val('area-f'), rf = val('reg-f'), confOnly = chk('conf-f'), favOnly = chk('fav-f');
  const af = val('age-f'), cf = val('cost-f'), ef = chk('ext-f'), wf = val('week-f');
  currentList = camps.filter(c => {
    if (confOnly && c.status !== 'confirmed') return false;
    if (favOnly && !c.favorite) return false;
    if (arf && c.area !== arf) return false;
    if (rf === 'open'  && c.regStatus !== 'open')  return false;
    if (rf === 'dated' && c.regStatus !== 'opens') return false;
    if (rf === 'tbd'   && c.regStatus !== 'tbd')   return false;
    if (rf === 'soon'){
      if (c.regStatus !== 'opens' || !c.regDate) return false;
      const dd = daysUntil(c.regDate); if (dd < 0 || dd > 30) return false;
    }
    if (activeCat !== 'all' && !c.categories.includes(activeCat)) return false;
    if (!ageOK(c, af)) return false;
    if (q.age != null && !ageOK(c, q.age)) return false;
    if (cf === 'free' && !isFree(c)) return false;
    if (cf === 'aid'  && !(isFree(c) || hasAid(c))) return false;
    if (ef && c.extendedDay !== 'Yes') return false;
    if (!campInWeek(c, wf)) return false;
    if (q.words.length && !matchWords(c, q.words)) return false;
    return true;
  });
  renderGrid(currentList);
  renderResults(q);
  syncFilterUI();
  if (typeof queuePrintSync === 'function') queuePrintSync();
}

/* ── what is switched on, in words ── */
function activeFilters(){
  const f = [];
  const reset = id => () => { const e = document.getElementById(id); if (e.type === 'checkbox') e.checked = false; else e.value = ''; };
  if (val('search').trim()) f.push({label:'Search: ' + val('search').trim(), clear:reset('search')});
  if (optText('area-f')) f.push({label:optText('area-f').replace(/\s*\(\d+\)$/, ''), clear:reset('area-f')});
  if (optText('age-f'))  f.push({label:optText('age-f'),  clear:reset('age-f')});
  if (optText('cost-f')) f.push({label:optText('cost-f'), clear:reset('cost-f')});
  if (optText('week-f')) f.push({label:optText('week-f'), clear:reset('week-f')});
  if (optText('reg-f'))  f.push({label:optText('reg-f'), clear:reset('reg-f')});
  if (chk('ext-f'))  f.push({label:'Early drop-off or late pick-up', clear:reset('ext-f')});
  if (chk('fav-f'))  f.push({label:'JQES Family Favorites', clear:reset('fav-f')});
  if (chk('conf-f')) f.push({label:'Has dates for 2027', clear:reset('conf-f')});
  if (activeCat !== 'all') f.push({label:catLabel(activeCat), clear:() => {
    activeCat = 'all';
    document.querySelectorAll('.pill').forEach(p => {
      const on = p.dataset.cat === 'all';
      p.classList.toggle('active', on); p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }});
  return f;
}
function clearFilter(i){
  const f = activeFilters()[i];
  if (f){ f.clear(); filter(); }
}
function clearAllFilters(quiet){
  const f = activeFilters();
  f.forEach(x => x.clear());
  filter();
  if (f.length && quiet !== true) showToast('Showing all camps again');
}

function renderResults(q){
  const el = document.getElementById('results');
  const f = activeFilters();
  const n = currentList.length;
  let h = '<span class="count">Showing <strong>' + n + '</strong> of ' + camps.length + ' summer camps</span>';
  f.forEach((x, i) => {
    h += '<button type="button" class="chip-x" onclick="clearFilter(' + i + ')" aria-label="Remove filter: ' + esc(x.label) + '">'
       + esc(x.label) + '<span class="x" aria-hidden="true">✕</span></button>';
  });
  if (f.length > 1) h += '<button type="button" class="clear-all" onclick="clearAllFilters()">Clear all</button>';
  h += '<button type="button" class="suggest-link" onclick="openModal()">Is a camp missing? Tell us</button>';
  if (q && q.age != null)
    h += '<span class="week-note">Showing camps that take a child who is ' + (q.age >= 13 ? '13 or older' : q.age) + '.</span>';
  if (val('week-f'))
    h += '<span class="week-note">Camps that have not posted 2027 dates are hidden while you pick a week.</span>';
  el.innerHTML = h;
}

/* ── filter controls: show which are on, and how many ── */
function secondaryActiveCount(){
  return (val('reg-f') ? 1 : 0) + (chk('ext-f') ? 1 : 0) + (chk('fav-f') ? 1 : 0) + (chk('conf-f') ? 1 : 0);
}
function sheetFilterCount(){
  return ['area-f','age-f','cost-f','week-f'].filter(id => val(id)).length + secondaryActiveCount();
}
function syncFilterUI(){
  ['area-f','age-f','cost-f','week-f','reg-f'].forEach(id => {
    const e = document.getElementById(id); if (e) e.classList.toggle('on', !!e.value);
  });
  /* The extra row can be folded away even with something in it switched on:
     the count on the button and the chips above the list both still show it. */
  const more = document.getElementById('more-btn'), row = document.getElementById('more-row');
  const n2 = secondaryActiveCount();
  const open = row.classList.contains('open');
  more.setAttribute('aria-expanded', open ? 'true' : 'false');
  more.innerHTML = 'More filters <span class="chev" aria-hidden="true">' + (open ? '▴' : '▾') + '</span>'
                 + (n2 ? ' <span class="badge-n">' + n2 + '</span>' : '');
  const fb = document.getElementById('filters-btn'), ns = sheetFilterCount();
  fb.classList.toggle('on', ns > 0);
  fb.innerHTML = 'Filter' + (ns ? ' <span class="badge-n">' + ns + '</span>' : '');
  const show = document.getElementById('fp-show');
  show.textContent = currentList.length === 1 ? 'Show 1 camp' : 'Show ' + currentList.length + ' camps';
}
function toggleMore(){
  document.getElementById('more-row').classList.toggle('open');
  syncFilterUI();
}

/* ── phones: the filters open as a full-screen sheet ── */
let filtersOpener = null;
function filtersSheetOpen(){ return document.getElementById('filters-panel').classList.contains('open'); }
function openFilters(){
  filtersOpener = document.activeElement;
  const p = document.getElementById('filters-panel');
  p.classList.add('open');
  p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true');
  document.body.style.overflow = 'hidden';
  const x = p.querySelector('.modal-close'); if (x) x.focus({preventScroll:true});
}
function closeFilters(){
  const p = document.getElementById('filters-panel');
  if (!p.classList.contains('open')) return;
  p.classList.remove('open');
  p.removeAttribute('role'); p.removeAttribute('aria-modal');
  if (!dlgStack.length) document.body.style.overflow = '';
  if (filtersOpener && filtersOpener.focus) filtersOpener.focus({preventScroll:true});
  const top = document.getElementById('camps').getBoundingClientRect().top;
  if (top < 0 || top > window.innerHeight * 0.6) window.scrollBy({top: top - barBottom() - 6});
}

/* ── header numbers are shortcuts ── */
function statFilter(kind){
  clearAllFilters(true);
  if (kind === 'dated') document.getElementById('conf-f').checked = true;
  if (kind === 'open')  document.getElementById('reg-f').value = 'open';
  filter();
  window.scrollBy({top: document.getElementById('camps').getBoundingClientRect().top - barBottom() - 6, behavior:'smooth'});
}

/* ── area list, built from the data so it can never drift ── */
function buildAreaFilter(){
  const sel = document.getElementById('area-f');
  const counts = {};
  camps.forEach(c => { if (c.area) counts[c.area] = (counts[c.area] || 0) + 1; });
  const vague = a => /not listed/i.test(a);
  const special = a => /^(overnight|several)/i.test(a);
  const rank = a => vague(a) ? 2 : special(a) ? 1 : 0;
  Object.keys(counts).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)).forEach(a => {
    const o = document.createElement('option');
    o.value = a; o.textContent = a + ' (' + counts[a] + ')';
    sel.appendChild(o);
  });
}
