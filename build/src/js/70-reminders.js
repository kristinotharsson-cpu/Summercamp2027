/* ════════ REGISTRATION REMINDERS ════════ */
function dayAfter(iso){
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0,10);
}
function stamp(iso){ return iso.replace(/-/g, ''); }

function reminderTitle(c){ return c.name + ' — camp registration opens'; }
function reminderBody(c){
  return 'Registration opens today for ' + c.name + '.\n\n'
       + (c.registration || '') + '\n\n'
       + 'Register: ' + (c.url || '') + '\n'
       + (c.dates ? '2027 dates: ' + c.dates + '\n' : '')
       + '\nSaved from the JQES summer camp directory.';
}

function addToGoogleCal(ev, id){
  ev.preventDefault(); ev.stopPropagation();
  const c = camps.find(x => x.id === id);
  if (!c || !c.regDate) return;
  const u = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text='    + encodeURIComponent(reminderTitle(c))
    + '&dates='   + stamp(c.regDate) + '/' + stamp(dayAfter(c.regDate))
    + '&details=' + encodeURIComponent(reminderBody(c))
    + '&location=' + encodeURIComponent(c.location || '');
  window.open(u, '_blank', 'noopener');
  showToast('Opening Google Calendar…');
}

function icsEscape(s){
  return String(s == null ? '' : s).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
}
function icsEvent(c){
  const uid = c.id + '-reg@jqes-summer-2027';
  const now = new Date().toISOString().replace(/[-:]/g,'').split('.')[0] + 'Z';
  return ['BEGIN:VEVENT',
    'UID:' + uid,
    'DTSTAMP:' + now,
    'DTSTART;VALUE=DATE:' + stamp(c.regDate),
    'DTEND;VALUE=DATE:' + stamp(dayAfter(c.regDate)),
    'SUMMARY:' + icsEscape(reminderTitle(c)),
    'DESCRIPTION:' + icsEscape(reminderBody(c)),
    c.url ? 'URL:' + icsEscape(c.url) : null,
    c.location ? 'LOCATION:' + icsEscape(c.location) : null,
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY',
    'DESCRIPTION:' + icsEscape(c.name + ' registration opens tomorrow'),
    'END:VALARM', 'END:VEVENT'].filter(Boolean).join('\r\n');
}
function icsFile(list){
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//JQES SCC//Summer Camps 2027//EN',
          'CALSCALE:GREGORIAN','METHOD:PUBLISH']
         .concat(list.map(icsEvent))
         .concat(['END:VCALENDAR']).join('\r\n');
}
function downloadIcs(ev, id){
  ev.preventDefault(); ev.stopPropagation();
  const c = camps.find(x => x.id === id);
  if (!c || !c.regDate) return;
  download(new Blob([icsFile([c])], {type:'text/calendar;charset=utf-8'}),
           'registration-' + c.id + '.ics');
  showToast('Calendar file downloaded');
}
function icsForSavedList(){
  const dated = savedCamps().filter(c => c.regStatus === 'opens' && c.regDate);
  if (!dated.length){ showToast('None of your saved camps has a dated opening yet'); return; }
  download(new Blob([icsFile(dated)], {type:'text/calendar;charset=utf-8'}),
           'JQES-camp-registration-dates.ics');
  showToast(dated.length + ' reminder' + (dated.length>1?'s':'') + ' downloaded');
}
