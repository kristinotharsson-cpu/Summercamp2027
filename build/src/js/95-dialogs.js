/* ════════ POP-UPS ════════
   One set of rules for all four: Escape or a tap outside closes the top one,
   focus moves in when it opens and goes back where it was when it closes. */
const dlgStack = [];

function openDlg(id){
  const ov = document.getElementById(id);
  if (!ov || ov.classList.contains('open')) return;
  ov._opener = document.activeElement;
  ov.classList.add('open');
  dlgStack.push(id);
  document.body.style.overflow = 'hidden';
  const m = ov.querySelector('.modal');
  m.scrollTop = 0;
  const first = m.querySelector('[data-autofocus]') || m;
  try { first.focus({preventScroll:true}); } catch(e) {}
}
function closeDlg(id){
  const ov = document.getElementById(id);
  if (!ov || !ov.classList.contains('open')) return;
  ov.classList.remove('open');
  const i = dlgStack.lastIndexOf(id);
  if (i >= 0) dlgStack.splice(i, 1);
  if (!dlgStack.length && !filtersSheetOpen()) document.body.style.overflow = '';
  const o = ov._opener;
  if (o && o.focus && document.contains(o)){ try { o.focus({preventScroll:true}); } catch(e) {} }
}
document.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('modal-overlay')) closeDlg(e.target.id);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape'){
    if (dlgStack.length) closeDlg(dlgStack[dlgStack.length - 1]);
    else if (filtersSheetOpen()) closeFilters();
    return;
  }
  if (e.key !== 'Tab') return;
  // keep Tab inside whatever is open on top
  const box = dlgStack.length ? document.querySelector('#' + dlgStack[dlgStack.length - 1] + ' .modal')
            : (filtersSheetOpen() ? document.getElementById('filters-panel') : null);
  if (!box) return;
  const f = [...box.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')]
            .filter(el => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (!box.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

/* ════════ SUGGEST A CAMP ════════
   A parent knows the camp's name and maybe its website. That is all we ask
   for; the council looks up the rest. There is no server behind this page, so
   the message goes out through the parent's own email. */
function openModal(){
  ['f-name','f-url','f-note'].forEach(id => { document.getElementById(id).value = ''; });
  suggestError(false);
  const done = document.getElementById('sg-done'); done.hidden = true; done.textContent = '';
  openDlg('modal');
}
function closeModal(){ closeDlg('modal'); }
function suggestError(on){
  document.getElementById('f-name').classList.toggle('bad', on);
  document.getElementById('f-name-err').hidden = !on;
}
function suggestion(){
  const name = document.getElementById('f-name').value.trim();
  if (!name){ suggestError(true); document.getElementById('f-name').focus(); return null; }
  suggestError(false);
  const url  = document.getElementById('f-url').value.trim();
  const note = document.getElementById('f-note').value.trim();
  return {
    subject: 'Camp suggestion: ' + name,
    body: 'Camp name: ' + name + '\n'
        + 'Website: ' + (url || '(not given)') + '\n'
        + (note ? '\n' + note + '\n' : '')
        + '\nSent from the JQES Summer Camps 2027 list.'
  };
}
function sendSuggestion(){
  const s = suggestion();
  if (!s) return;
  window.location.href = 'mailto:' + SCC_EMAIL + '?subject=' + encodeURIComponent(s.subject) + '&body=' + encodeURIComponent(s.body);
  const done = document.getElementById('sg-done');
  done.textContent = 'Your email app should open with the message ready. Press send there. If nothing opened, tap "Copy the message" and email it to us yourself.';
  done.hidden = false;
}
function copySuggestion(){
  const s = suggestion();
  if (!s) return;
  copyText('To: ' + SCC_EMAIL + '\nSubject: ' + s.subject + '\n\n' + s.body, () => {
    const done = document.getElementById('sg-done');
    done.textContent = 'Copied. Paste it into an email to ' + SCC_EMAIL + '.';
    done.hidden = false;
  });
}
document.getElementById('f-name').addEventListener('input', () => suggestError(false));

/* ════════ FIRST-VISIT TIP ════════ */
const TIP_KEY = 'jqes-summer-2027-tip-dismissed';
function dismissTip(){
  document.getElementById('tip-bar').classList.remove('show');
  lsSet(TIP_KEY, '1');
}
