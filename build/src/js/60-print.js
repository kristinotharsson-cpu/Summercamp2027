/* ════════ PRINT ════════
   The print stylesheet hides the whole page and shows only #print-sheet, a
   plain table. So that sheet has to hold something before any print:
     - Print in My list fills it with the saved camps
     - "Print this list", or the browser's own Print, uses the camps on screen
       (all of them, or whatever the filters leave)
   Before this, the browser's own Print gave a blank page.

   The sheet is kept in step with the screen a moment after each filter change
   rather than only at print time, so that it is already there (and, in the
   Chinese view, already translated) when someone presses Print. */
let printReady = false;      // a button has already filled the sheet for this print
let printSig = '';           // which list the sheet holds right now
let printTimer = null;

function sigOf(list, kind){ return kind + ':' + list.map(c => c.id).join(','); }

function buildPrintSheet(list, title, sub, kind){
  let el = document.getElementById('print-sheet');
  if (!el){ el = document.createElement('div'); el.id = 'print-sheet'; document.body.appendChild(el); }
  const when = new Date().toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'});
  el.innerHTML =
    '<div class="ps-head">'
    + '<div><h1>' + esc(title) + '</h1>'
    + '<p>Summer 2027 &middot; ' + list.length + ' camp' + (list.length===1?'':'s')
    + (sub ? ' &middot; ' + esc(sub) : '')
    + ' &middot; printed ' + when + '</p></div>'
    + '<div class="ps-key"><span><i class="ok"></i>has dates for 2027</span>'
    + '<span><i class="tbc"></i>dates not posted yet</span></div></div>'
    + '<table class="ps-table"><colgroup><col class="c-tick"><col class="c-camp"><col class="c-area">'
    + '<col class="c-dates"><col class="c-reg"><col class="c-ages"><col class="c-cost"><col class="c-notes"></colgroup>'
    + '<thead><tr><th class="tick"></th><th>Camp</th><th>Area</th><th>2027 dates</th>'
    + '<th>Registration</th><th>Ages</th><th>Price</th><th>Notes / friends going</th></tr></thead><tbody>'
    + list.map(c =>
        '<tr class="' + (c.status === 'confirmed' ? 'ok' : 'tbc') + '">'
        + '<td class="tick"></td>'
        + '<td class="camp">' + keep(esc(c.name)) + (c.favorite ? ' &#9733;' : '')
        + '<div class="url notranslate" translate="no">' + esc((c.url || '').replace(/^https?:\/\//, '')) + '</div></td>'
        + '<td>' + esc(clipFor(c.area || '—', 30)) + '</td>'
        + '<td>' + esc(c.status === 'confirmed' ? clipFor(c.dates, 130)
                       : 'Not posted yet' + (c.ref2026 ? '. Last summer: ' + clipFor(c.ref2026, 90) : '')) + '</td>'
        + '<td>' + esc(regOpens(c)) + '</td>'
        + '<td>' + esc(clipFor(c.ages, 55)) + '</td>'
        + '<td>' + esc(clipFor(priceText(c), 80)) + '</td>'
        + '<td></td></tr>').join('')
    + '</tbody></table>'
    + '<p class="ps-foot">We checked each camp\'s own website on ' + esc(list[0] ? list[0].checked : '')
    + '. Check dates and prices with the camp before you sign up. '
    + 'Questions, or a camp to add: ' + keep(SCC_EMAIL) + ' &middot; ' + keep(SITE_SHORT) + '</p>';
  printSig = sigOf(list, kind);
}
function syncSheetToScreen(){
  if (sigOf(currentList, 'screen') === printSig) return;
  buildPrintSheet(currentList, 'JQES Summer Camps 2027', activeFilters().length ? 'filtered list' : '', 'screen');
}
function queuePrintSync(){
  clearTimeout(printTimer);
  printTimer = setTimeout(syncSheetToScreen, 1200);
}
function printList(){
  if (!saved.length){ showToast('Save some camps first'); return; }
  buildPrintSheet(savedCamps(), 'JQES Summer Camp Planner', 'my list', 'saved');
  printReady = true;
  setTimeout(() => window.print(), 60);
}
function printAll(){
  if (!currentList.length){ showToast('There are no camps to print.'); return; }
  syncSheetToScreen();
  printReady = true;
  setTimeout(() => window.print(), 60);
}
window.addEventListener('beforeprint', () => { if (!printReady) syncSheetToScreen(); });
window.addEventListener('afterprint',  () => { printReady = false; queuePrintSync(); });
