/* ════════ START-UP ════════
   Runs last, once everything above exists. */
(function init(){
  // header numbers
  document.getElementById('total-stat').textContent = camps.length;
  document.getElementById('conf-stat').textContent  = camps.filter(c => c.status === 'confirmed').length;
  document.getElementById('reg-stat').textContent   = camps.filter(c => c.regStatus === 'open').length;

  /* How fresh is this page? Read from the data, not a build date. The newest
     check says when the page last moved. The oldest is the real floor and
     drives the warning, because one camp updated today says nothing about the
     other sixty. */
  let newest = null, oldest = null;
  camps.forEach(c => {
    const d = c.checked ? new Date(c.checked) : null;
    if (!d || isNaN(d)) return;
    if (!newest || d > newest) newest = d;
    if (!oldest || d < oldest) oldest = d;
  });
  if (newest){
    const today = new Date(); today.setHours(0,0,0,0);
    const days = d => Math.floor((today - d) / 86400000);
    const fmt  = d => d.toLocaleDateString('en-US', {month:'short', day:'numeric'});
    const n = days(newest);
    const when = n <= 0 ? 'today' : n === 1 ? 'yesterday' : 'on ' + fmt(newest);
    let html = 'We last checked the camps ' + when + '.';
    const stale = days(oldest) > 45;
    if (stale)
      html += ' <span class="stale">Some have not been checked since ' + fmt(oldest) + '. Check with the camp.</span>';
    const fr = document.getElementById('freshness');
    fr.innerHTML = html;
    fr.classList.toggle('is-stale', stale);       // phones show this line only when it is a warning
    document.getElementById('foot-checked').textContent =
      'Camp websites last checked ' + newest.toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'}) + '.';
  }

  // which language pill is lit
  const onProxy = /\.translate\.goog$/.test(location.hostname);
  document.getElementById(onProxy ? 'lang-zh' : 'lang-en').classList.add('on');
  /* Google's translator rewrites every link on the page to stay inside the
     translation, the EN link included. Leaving has to be done by hand. */
  document.getElementById('lang-en').addEventListener('click', e => {
    if (!onProxy) return;
    e.preventDefault();
    (window.top || window).location.href = SITE_URL;
  });
  /* Google also pins its own bar across the top of a translated page. Without
     this the search row and the top of every pop-up sit underneath it. The bar
     can be folded away by the reader, so keep measuring. */
  if (onProxy){
    const measure = () => {
      const g = document.getElementById('gt-nvframe');
      const r = g ? g.getBoundingClientRect() : null;
      const h = r && r.height > 0 && r.top <= 0 && getComputedStyle(g).display !== 'none' ? Math.round(r.bottom) : 0;
      document.documentElement.style.setProperty('--top-bar', Math.max(0, h) + 'px');
    };
    measure(); setInterval(measure, 1200);
  }
  /* The planning sheet link would also open inside the translator, where Google's
     sign-in page breaks and nobody can make a copy. Open the real address. */
  document.getElementById('plan-sheet').addEventListener('click', e => {
    if (!onProxy) return;
    e.preventDefault();
    window.open(PLAN_SHEET, '_blank', 'noopener');
  });
  // and 中文, already on, would be sent to a translation of the translation
  document.getElementById('lang-zh').addEventListener('click', e => { if (onProxy) e.preventDefault(); });

  buildAreaFilter();
  updateListBtn();
  if (lsGet(TIP_KEY) !== '1' && !saved.length) document.getElementById('tip-bar').classList.add('show');

  filter();                 // first paint
  syncSheetToScreen();      // so the browser's own Print has something to print
})();
