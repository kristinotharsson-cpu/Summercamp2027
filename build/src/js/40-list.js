/* ════════ MY LIST · COMPARE ════════ */
const LS_KEY = 'jqes-summer-2027-list';
const HINT_KEY = 'jqes-summer-2027-save-hint';
let saved = [];
try { const r = JSON.parse(lsGet(LS_KEY) || '[]'); if (Array.isArray(r)) saved = r; } catch(e) { saved = []; }

function persistList(){ lsSet(LS_KEY, JSON.stringify(saved)); }
function isSaved(id){ return saved.indexOf(id) !== -1; }
function savedCamps(){ return saved.map(id => camps.find(c => c.id === id)).filter(Boolean); }

/* Saving only repaints that one button. Redrawing the whole list here used to
   close every open card and, in Chinese, flash the page back to English. */
function paintSaveBtns(id){
  document.querySelectorAll('.save-btn[data-id="' + id + '"]').forEach(b => {
    const on = isSaved(id);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = on ? '★ Saved' : '☆ Save';
  });
}
function toggleSave(ev, id){
  if (ev){ ev.preventDefault(); ev.stopPropagation(); }
  const i = saved.indexOf(id);
  if (i >= 0){ saved.splice(i,1); showToast('Removed from your list'); }
  else {
    saved.push(id);
    if (lsGet(HINT_KEY) !== '1'){
      showToast('Saved. Open My list to compare camps or text them to a friend.');
      lsSet(HINT_KEY, '1');
    } else showToast('Added to your list');
  }
  persistList(); updateListBtn(); paintSaveBtns(id);
  if (document.getElementById('list-modal').classList.contains('open')) renderCompare();
  return false;
}
function removeSaved(id){
  const i = saved.indexOf(id);
  if (i >= 0){ saved.splice(i,1); persistList(); updateListBtn(); paintSaveBtns(id); renderCompare(); }
}
function clearList(){
  if (!saved.length) return;
  const was = saved.slice();
  saved = []; persistList(); updateListBtn(); was.forEach(paintSaveBtns); renderCompare();
  showToast('List cleared');
}
function updateListBtn(){
  const b = document.getElementById('list-btn');
  if (!b) return;
  b.innerHTML = saved.length
    ? '★ My list <span class="pip">' + saved.length + '</span>'
    : '☆ My list';
  b.classList.toggle('has-items', saved.length > 0);
}

function openList(){ renderCompare(); openDlg('list-modal'); }
function closeList(){ closeDlg('list-modal'); }

/* the questions a family compares on, most useful first */
const CMP_ROWS = [
  ['2027 dates',     c => c.status === 'confirmed' ? c.dates : 'Not posted yet' + (c.ref2026 ? '. Last summer: ' + c.ref2026 : '')],
  ['Ages',           c => c.ages],
  ['Price',          c => priceText(c)],
  ['Camp hours',     c => c.hours],
  ['Early drop-off or late pick-up', c => c.extendedDay === 'Yes' ? 'Yes' : c.extendedDay === 'No' ? 'No' : 'Ask the camp'],
  ['Registration opens',   c => regOpens(c)],
  ['How to sign up', c => c.registration],
  ['Area',           c => c.area || '—'],
  ['Address',        c => c.location || '—'],
  ['How to get there', c => c.transport || '—'],
  ['Type of camp',   c => (c.categories || []).map(catLabel).join(', ') || '—'],
  ['JQES Family Favorite', c => c.favorite ? '★ Yes' : '—'],
  ['Notes',          c => c.note || '—'],
  ['Website',        c => c.url || '—'],
  ['Last checked',   c => c.checked || '—']
];
function cmpCell(label, c){
  if (label === 'Website' && c.url)
    return '<a href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer" class="notranslate" translate="no">'
         + esc(c.url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'').slice(0,42)) + ' ↗</a>';
  const fn = CMP_ROWS.find(r => r[0] === label)[1];
  return esc(fn(c) || '—').replace(/\n/g,'<br>');
}

function renderCompare(){
  const list = savedCamps();
  const body = document.getElementById('cmp-body');
  const bar  = document.getElementById('cmp-count');
  document.querySelectorAll('#export-row .exp-btn').forEach(b => b.disabled = !list.length);
  bar.textContent = list.length ? list.length + (list.length === 1 ? ' camp on your list' : ' camps on your list') : 'Nothing saved yet';
  if (!list.length){
    body.innerHTML = '<div class="cmp-empty"><h3>Your list is empty</h3><p>Tap ☆ Save on any camp to add it here. Then you can compare your camps and text them to a friend.</p></div>';
    return;
  }
  /* wide screens: one column per camp */
  const head = '<thead><tr><th></th>' + list.map(c =>
      '<th scope="col">' + keep(esc(c.name)) + '<button type="button" class="rm" aria-label="Remove ' + esc(c.name) + '" onclick="removeSaved(\'' + c.id + '\')">✕</button></th>').join('') + '</tr></thead>';
  const rows = CMP_ROWS.map(([label]) =>
      '<tr><th scope="row">' + esc(label) + '</th>' + list.map(c => '<td>' + cmpCell(label, c) + '</td>').join('') + '</tr>').join('');
  const table = '<div class="cmp-scroll"><table class="cmp">' + head + '<tbody>' + rows + '</tbody></table></div>';

  /* phones: one question at a time, with every saved camp answering it, so
     the camps really do sit next to each other */
  const picks = '<div class="cmp-picks">' + list.map(c =>
      '<button type="button" class="cmp-pick" aria-label="Remove ' + esc(c.name) + '" onclick="removeSaved(\'' + c.id + '\')">'
      + keep(esc(c.name)) + '<span class="x" aria-hidden="true">✕</span></button>').join('') + '</div>';
  const blocks = CMP_ROWS.map(([label]) =>
      '<section class="cmp-block"><h3>' + esc(label) + '</h3>' + list.map(c =>
        '<div class="cmp-item"><span class="who">' + keep(esc(c.name)) + '</span><span class="val">' + cmpCell(label, c) + '</span></div>').join('')
      + '</section>').join('');
  body.innerHTML = table + '<div class="cmp-blocks">' + picks + blocks + '</div>';
}
