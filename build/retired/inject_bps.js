/* ════════ BPS SCHOOL CALENDAR ════════
   BPS publishes one district calendar a year. What a camp-shopping family needs
   out of it is narrow: when does school actually stop, and which camp weeks
   collide with it. Everything else lives behind the "School calendar" button. */

function bpsDay(iso){ return new Date(iso + 'T12:00:00'); }
const BPS_LAST   = bpsDay(BPS.lastDay);          // Tue, June 22, 2027
const BPS_LATEST = bpsDay(BPS.latestLastDay);    // Tue, June 29 — five snow days

/* a Monday in the planner → what school is doing that week */
function schoolWeekNote(wk){
  const end = new Date(wk); end.setDate(end.getDate() + 6);
  if (end < BPS_LAST)   return 'BPS still in session';
  if (wk  <= BPS_LAST)  return 'School until Tue, June 22';
  if (wk  <= BPS_LATEST) return 'Snow days could run school to June 29';
  return '';
}

/* the earliest real session a camp runs (lone dates in prose are not sessions) */
function campFirstStart(c){
  const rs = parseCampDateRanges(c.dates).filter(r => (r.end - r.start) / 86400000 >= 1);
  if (!rs.length) return null;
  let m = rs[0].start;
  rs.forEach(r => { if (r.start < m) m = r.start; });
  return m;
}

/* the warning that goes on a card: this camp opens before BPS lets out */
function schoolOverlap(c){
  if (c.status !== 'confirmed') return '';
  const s = campFirstStart(c);
  if (!s || s > BPS_LAST) return '';
  const when = s.toLocaleDateString('en-US', {month:'long', day:'numeric'});
  return 'First session starts ' + when + ' — BPS is in school through Tuesday, June 22';
}

/* ── the full calendar, on demand ── */
function fmtCalDate(iso, to){
  const d = bpsDay(iso);
  if (!to) return d.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'});
  const e = bpsDay(to);
  const tail = d.getMonth() === e.getMonth()
    ? e.toLocaleDateString('en-US', {day:'numeric'})
    : e.toLocaleDateString('en-US', {month:'short', day:'numeric'});
  return d.toLocaleDateString('en-US', {month:'short', day:'numeric'}) + '–' + tail;
}
const CAL_KIND = {
  off:   ['No school',    'cal-off'],
  early: ['Early release','cal-early'],
  start: ['School starts','cal-start'],
  end:   ['Last day',     'cal-end'],
  note:  ['Good to know', 'cal-note']
};
function renderCal(){
  const body = document.getElementById('cal-body');
  if (!body) return;
  body.innerHTML = BPS.days.map(d => {
    const k = CAL_KIND[d.k] || CAL_KIND.note;
    return '<div class="cal-row ' + k[1] + '">'
         + '<span class="cal-when">' + esc(fmtCalDate(d.d, d.to)) + '</span>'
         + '<span class="cal-what">' + esc(d.t) + '</span>'
         + '<span class="cal-kind">' + k[0] + '</span>'
         + '</div>';
  }).join('');
}
function openCal(){
  renderCal();
  document.getElementById('cal-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCal(){
  document.getElementById('cal-modal').classList.remove('open');
  document.body.style.overflow = '';
}
function calOverlayClick(e){ if (e.target.id === 'cal-modal') closeCal(); }
