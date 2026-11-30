/* ════════ COPY AS A TEXT MESSAGE ════════
   What a parent actually sends a friend: camp names, rough dates, and a blank
   to drop in the weeks they are thinking about. */
function shortSpan(c){
  if (c.status !== 'confirmed') return 'dates not posted yet';
  const r = parseCampDateRanges(c.dates);
  if (!r.length) return clipFor(c.dates, 38);
  const f = d => d.toLocaleDateString('en-US', {month:'short', day:'numeric'});
  return f(new Date(Math.min(...r.map(x => +x.start)))) + '–' + f(new Date(Math.max(...r.map(x => +x.end))));
}
function shortReg(c){
  if (c.regStatus === 'open') return 'registration open now';
  if (c.regStatus === 'opens' && c.regDate)
    return 'registration opens ' + new Date(c.regDate + 'T00:00:00')
      .toLocaleDateString('en-US', {month:'short', day:'numeric'});
  return 'registration date not announced';
}
function weekOptions(c){
  if (c.status !== 'confirmed') return null;
  const r = parseCampDateRanges(c.dates);
  if (!r.length) return null;
  const f = d => d.toLocaleDateString('en-US', {month:'short', day:'numeric'});
  const days = x => (x.end - x.start) / 86400000;
  const longest = r.reduce((a, b) => days(b) > days(a) ? b : a);
  // A long continuous season gets broken into weeks. Discrete sessions — including
  // two-week ones — are listed exactly as the camp publishes them.
  if (days(longest) > 20){
    const out = []; const cur = new Date(longest.start);
    while (cur <= longest.end && out.length < 12){
      out.push('week of ' + f(cur));
      cur.setDate(cur.getDate() + 7);
    }
    return out;
  }
  const seen = new Set(), out = [];
  r.forEach(x => {
    if (days(x) < 1) return;
    const label = f(x.start) + '–' + f(x.end);
    if (!seen.has(label)){ seen.add(label); out.push(label); }
  });
  return out.slice(0, 12);
}

function listAsMessage(){
  const list = savedCamps();
  const out = ["Hey, here are the camps I'm looking at for summer 2027:", ''];
  list.forEach(c => {
    out.push(c.name);
    out.push('  ' + shortSpan(c) + ' · ' + shortReg(c));
    const wks = weekOptions(c);
    if (wks && wks.length){
      out.push('  Thinking about these weeks (delete the ones you do not want):');
      wks.forEach(w => out.push('    ' + w));
    } else {
      out.push('  Thinking about these weeks: ____');
    }
    if (c.url) out.push('  ' + c.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''));
    out.push('');
  });
  out.push('Full JQES camp list: ' + SITE_SHORT);
  return out.join('\n');
}
function openMsg(){
  if (!saved.length){ showToast('Save some camps first'); return; }
  document.getElementById('msg-text').value = listAsMessage();
  openDlg('msg-modal');
}
function closeMsg(){ closeDlg('msg-modal'); }
function copyMsgText(){
  const text = document.getElementById('msg-text').value;
  if (!text.trim()) return;
  copyText(text, () => showToast('Copied. Now paste it into a text or email.'));
}
