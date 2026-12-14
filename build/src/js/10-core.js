/* ════════ DATA + SMALL HELPERS ════════
   build_page.py drops the camp list and the school calendar in below. */
let camps = /*{{CAMPS}}*/[];
const BPS = /*{{BPS}}*/{};

/* the share link is always the real site, even when the page is being read
   through Google Translate (whose address is a different host) */
const SITE_URL   = '/*{{SITE_URL}}*/';
const SITE_SHORT = SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');
const SCC_EMAIL  = 'josiahquincyparentcouncil@gmail.com';
// the group planning sheet: Google's "make a copy" link to a view-only template in Kristin's Drive
const PLAN_SHEET = 'https://docs.google.com/spreadsheets/d/1hDglVS_6FQG6r5PFoOvqQ4OW5cXvcC_9NxMDdMN_fLU/copy';

/* `color` is dark enough to read as text on white; `bar` is the brighter brand
   shade for the strip across the top of a card. The words carry the meaning,
   the color only backs them up. */
const CAT = {
  'Day Camp':            {label:'Day camp',           color:'#0B6FA4', bar:'#118CCD'},
  'Arts & Creative':     {label:'Arts',               color:'#BE185D', bar:'#DB2777'},
  'Sports & Athletics':  {label:'Sports & athletics', color:'#C2410C', bar:'#E8651A'},
  'Nature & Outdoor':    {label:'Nature',             color:'#15803D', bar:'#16A34A'},
  'Performing Arts':     {label:'Performing arts',    color:'#6D28D9', bar:'#7C3AED'},
  'Dance & Movement':    {label:'Dance',              color:'#9D174D', bar:'#BE185D'},
  'STEM':                {label:'STEM',               color:'#4338CA', bar:'#4F46E5'},
  'Academic':            {label:'Academic',           color:'#92400E', bar:'#B45309'},
  'Cultural & Language': {label:'Culture & language', color:'#0F766E', bar:'#0D9488'},
  'Community/Free':      {label:'Community program',  color:'#B80620', bar:'#E00827'}
};
function catLabel(k){ return (CAT[k] && CAT[k].label) || k; }

function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])); }

/* camp and program names stay in English when the page is machine-translated */
function keep(s){ return '<span class="notranslate" translate="no">' + s + '</span>'; }

function isFree(c){
  const cost = (c.cost || '').toLowerCase();
  return !!c.free || cost.includes('free') || cost.includes('no cost');
}
/* a camp that says it has a way to lower the price: sliding scale, aid,
   scholarships, vouchers. Read from the camp's own words so it stays right
   as the weekly check edits them. */
const AID_RX = /sliding|financial (aid|assistance|help|need)|tuition assistance|scholarship|campership|voucher|subsid|need[- ]based|waiver|turned away|tiered pricing|sponsorship|public assistance|low-income focus/i;
function hasAid(c){ return AID_RX.test([c.cost, c.registration, c.description].join(' · ')); }

function ageOK(c, v){
  if (!v) return true;
  const a = +v, mn = c.ageRange[0], mx = c.ageRange[1];
  return a >= 13 ? mx >= 13 : (mn <= a && a <= mx);
}

function clipFor(s, n){
  // a line break inside a field (one line per program) reads as a list item here
  s = String(s == null ? '' : s).replace(/\s*\n\s*/g, ' · ').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  // end on a whole item when there is one past the halfway mark, so a list of
  // weeks never stops on a dangling "· Aug…"
  const dot = cut.lastIndexOf(' · ');
  const stop = dot > n * 0.5 ? dot : Math.max(cut.lastIndexOf(', '), cut.lastIndexOf(' '));
  return (stop > n * 0.5 ? cut.slice(0, stop) : cut).replace(/[\s·,(–-]+$/, '') + '…';
}
/* the short forms a closed card shows */
function shortAges(c){
  const seg = String(c.ages || '').split(' · ')[0].trim();
  const base = seg.split(' (')[0].trim();
  if (!base || /check website/i.test(base)) return 'Ask the camp';
  // "4–15", "6+", "5.5–13", "3–15 with disabilities": say they are ages
  if (/^\d/.test(base) && !/grade/i.test(base)) return clipFor('Ages ' + base.replace(/(\d)\s*-\s*(\d)/g, '$1–$2'), 40);
  // "Cub Scouts (K–5th grade)": the bracket is the useful part, keep it when it is short and whole
  const whole = seg.length <= 34 && (seg.match(/\(/g) || []).length === (seg.match(/\)/g) || []).length;
  return clipFor(whole ? seg : base, 40);
}
/* A bare "Free" is machine-translated into Chinese as "at liberty". Said with
   its price next to it, it comes out as 免费, and still reads fine in English. */
function priceText(c){ return String(c.cost || '').replace(/^Free(?= ·|$)/, 'Free ($0)'); }
function shortCost(c){
  let a = priceText(c).split(' · ')[0].trim();
  if (!a || /^(check website|cost varies|contact for pricing)/i.test(a)) return 'Ask the camp';
  if (a.length <= 34 || (a.length <= 40 && !a.includes('$'))) return a;
  // too long for a card: keep the first dollar figure and the few words around it
  const m = /\$[\d,.]+(?:\s*[–-]\s*\$?[\d,.]+)?(?:\/[a-z-]+(?: week)?)?/i.exec(a);
  if (m){
    const pre = a.slice(0, m.index);
    const post = a.slice(m.index + m[0].length).split(/ \(| depending|, /)[0];
    a = (pre.length <= 18 ? pre : '') + m[0] + post;
  }
  return clipFor(a, 34);
}
function knownArea(c){ return c.area && !/not listed/i.test(c.area) ? c.area : ''; }

/* ── registration ── */
function daysUntil(iso){
  const d = new Date(iso + 'T00:00:00');
  const t = new Date(); t.setHours(0,0,0,0);
  return Math.round((d - t) / 86400000);
}
function fmtReg(iso){
  return new Date(iso + 'T00:00:00')
    .toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric', year:'numeric'});
}
// regTime (optional) is the opening time on regDate, as the camp gives it: "10am", "noon", "9:30am"
function regHour(t){
  if (!t) return null;
  if (/^noon$/i.test(t.trim())) return 12;
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i.exec(t.trim());
  return m ? (+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0) + (m[2] ? +m[2] / 60 : 0) : null;
}
function regInfo(c){
  if (c.regStatus === 'open') return {cls:'reg-open', text:'Registration is open now', cd:''};
  if (c.regStatus === 'opens' && c.regDate){
    const n = daysUntil(c.regDate);
    if (n < 0)  return {cls:'reg-open',  text:'Registration should be open now', cd:''};
    if (n === 0){
      // on the day itself, say "today" in words; once the opening time has passed, say so
      const h = regHour(c.regTime), now = new Date();
      if (h != null && now.getHours() + now.getMinutes() / 60 >= h)
        return {cls:'reg-open', text:'Registration opened today at ' + c.regTime, cd:''};
      return {cls:'reg-soon', text:'Registration opens today' + (c.regTime ? ' at ' + c.regTime : ''), cd:''};
    }
    const cd = n === 1 ? 'tomorrow' : 'in ' + n + ' days';
    return {cls: n <= 30 ? 'reg-soon' : 'reg-dated', text:'Registration opens ' + fmtReg(c.regDate), cd:cd};
  }
  return {cls:'reg-tbd', text:'Registration date not announced yet', cd:''};
}
function regOpens(c){
  return c.regStatus === 'open' ? 'Registration is open'
       : (c.regStatus === 'opens' && c.regDate ? fmtReg(c.regDate) : 'Not announced yet');
}

/* ── small UI helpers ── */
let toastTimer = null;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}
function fallbackCopy(text, done){
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); }
  catch(e) { showToast('Could not copy. Select the text and copy it yourself.'); }
  ta.remove();
}
function copyText(text, done){
  if (navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}
/* how far down the screen the pinned search bar ends */
function barBottom(){
  const c = document.getElementById('controls');
  return (parseFloat(getComputedStyle(c).top) || 0) + c.getBoundingClientRect().height;
}
function lsGet(k){ try { return localStorage.getItem(k); } catch(e) { return null; } }
function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e) {} }
