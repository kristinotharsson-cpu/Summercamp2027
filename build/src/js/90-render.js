/* ════════ CAMP CARDS ════════ */
const openIds = new Set();      // cards the reader has opened; kept across re-draws

/* Names that stay in English inside sentences when the page is machine-translated.
   The camp's own name on the card is always kept; this covers the same names where
   they turn up in a description or a note. Longest first, so "Camp Wing Day Camp"
   wins over "Camp Wing". */
const KEEP_ENGLISH = ['United South End Settlements','Spirit of Adventure Council','Boston Chinatown Neighborhood Center',
  'Community Music Center of Boston','Boston Centers for Youth & Families','Buckingham Browne & Nichols',
  'Wheelock Family Theatre','Theatre Design & Tech','Puppet Showplace Theater','Summer Puppet Adventure',
  'Junior Puppet Counselors','Junior Puppet Counselor','UNLMTD Soccer','UNLMTD','New England Base Camp','Boston Outdoor Preschool Network',
  'Boston Ballet School','Boston Ballet','Pedalheads','Boylston Chess Foundation','Preparatory Workshop','Foundations Workshop','Summer Sessions',
  'Boston Music Project','East Boston Social Centers','Bowdoin Street Health Center','Catholic Charities Boston',
  'American Camp Association','Boston Parents Paper','Golden Mountain Camp Jr','Golden Mountain Camp',
  'Camp Wing Day Camp','Camp Cedar Hill','Camp Harborview','Camp Shriver','Camp Hale','Camp Wing','Camp Joy',
  'Hale Education','Urbanity Dance','Boston Explorers','Experience Camps','Agassiz Village','Square Roots',
  'CitySprouts','Crossroads','Kwong Kow','Little Panda','Mass Audubon','Math Masters','PKL Boston','Red Oak',
  'Rock Spot','Steve & Kate\'s','Sunset Point','You Got It Girl','Summer Strings','Warrior Ice Arena',
  'Movers + Makers','Dynamic Designers','Healthy Champions','Harbor Explorers','Science of Sailing',
  'Chess Wizards','Codemoji','CinemaKidz','Alex Makes Art','Periwinkle Junior','Leaders-in-Training',
  'Youth Philanthropy','Teamship','Kiddie Kamp','Hill House','Pack 617','Everwood','Tenacity','Acera','B-SAFE',
  'BCYF','BCNC','CMCB','IDIIL','Ivy Seed','LINX','Nory','Minni','Hale','Mayne','YGIG','BB&N','MFA','USES','JQES'];
const KEEP_RX = new RegExp('(^|[^A-Za-z0-9])(' + KEEP_ENGLISH.slice().sort((a, b) => b.length - a.length)
  .map(n => esc(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z0-9])', 'g');

/* plain text → safe HTML, with names kept in English */
function txt(s){
  return esc(s).replace(/\n/g, '<br>').replace(KEEP_RX, (m, pre, name) => pre + keep(name));
}
/* the same, and emails, phone numbers and web addresses become links */
const LINK_RX = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|((?:\(\d{3}\)\s?|\d{3}[-.])\d{3}[-.]\d{4})|((?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:org|com|edu|gov|net|education|space|us)(?![a-z0-9-])(?:\/[^\s·<)]*)?)/gi;
function rich(s){
  const parts = []; let last = 0, m;
  const str = String(s == null ? '' : s);
  LINK_RX.lastIndex = 0;
  while ((m = LINK_RX.exec(str)) !== null){
    parts.push(txt(str.slice(last, m.index)));
    const shown = m[0].replace(/[.,;:]+$/, '');
    const tail = m[0].slice(shown.length);
    if (m[1]) parts.push('<a href="mailto:' + esc(shown) + '" class="notranslate" translate="no">' + esc(shown) + '</a>');
    else if (m[2]) parts.push('<a href="tel:+1' + shown.replace(/\D/g, '') + '" class="notranslate" translate="no">' + esc(shown) + '</a>');
    else parts.push('<a href="' + esc(/^https?:/i.test(shown) ? shown : 'https://' + shown) + '" target="_blank" rel="noopener noreferrer" class="notranslate" translate="no">' + esc(shown) + '</a>');
    parts.push(esc(tail));
    last = m.index + m[0].length;
  }
  parts.push(txt(str.slice(last)));
  return parts.join('');
}
function mapLink(c){
  if (!c.location || /multiple|several|various|locations|announced/i.test(c.location + ' ' + (c.area || ''))) return '';
  const q = /\d/.test(c.location) ? c.location.split(' · ')[0]
          : c.name.replace(/\s*\(.*?\)\s*/g, ' ').trim() + ', ' + c.location.split(' · ')[0];
  return ' <a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q)
       + '" target="_blank" rel="noopener noreferrer">Map&nbsp;↗</a>';
}
function fixLink(c){
  const sub = encodeURIComponent('Camp list fix: ' + c.name);
  const body = encodeURIComponent('What needs fixing on the ' + c.name + ' card?\n\n');
  return '<p class="fix-link">See a mistake on this card? <a href="mailto:' + SCC_EMAIL + '?subject=' + sub + '&body=' + body + '">Tell us</a></p>';
}

function cardHTML(c){
  const cats = c.categories || [];
  const main = CAT[cats[0]] || {color:'#555', bar:'#888'};
  const open = openIds.has(c.id);
  const confirmed = c.status === 'confirmed';
  const area = knownArea(c);
  const ri = regInfo(c);
  const generic = /not yet posted|check website/i.test(c.dates || '');

  const tags = [
    c.favorite ? '<span class="tag fav-tag">★ JQES Family Favorite</span>' : '',
    isFree(c) ? '<span class="tag free-tag">Free camp</span>' : (hasAid(c) ? '<span class="tag aid-tag">Financial aid</span>' : ''),
    c.extendedDay === 'Yes' ? '<span class="tag ext-tag">Early drop-off or late pick-up</span>' : ''
  ].filter(Boolean).join('');

  const datesLine = confirmed
    ? '<div class="dates-line"><span class="ml">2027 dates</span><span class="mv">' + esc(clipFor(c.dates, 110)) + '</span></div>'
    : '<div class="dates-line tbc"><span class="ml">Dates</span><span class="mv">'
      + (generic ? 'Not posted yet for 2027' : 'Not confirmed for 2027: ' + esc(clipFor(c.dates, 90))) + '</span>'
      + (c.ref2026 && !/^check website/i.test(c.ref2026) && generic ? '<span class="last">Last summer: ' + esc(clipFor(c.ref2026, 90)) + '</span>' : '')
      + '</div>';

  const remind = (c.regStatus === 'opens' && c.regDate && daysUntil(c.regDate) > 0)  // no reminder on the day itself
    ? '<div class="remind-row"><span class="remind-l">Remind me that day:</span>'
      + '<button type="button" class="remind-btn" onclick="addToGoogleCal(event,\'' + c.id + '\')">Google Calendar</button>'
      + '<button type="button" class="remind-btn ics" onclick="downloadIcs(event,\'' + c.id + '\')">Apple or Outlook calendar</button></div>'
    : '';

  const checked = confirmed
    ? '<div class="checked-line"><strong>The summer camp has posted its 2027 dates.</strong>We checked its website on ' + esc(c.checked) + '.</div>'
    : '<div class="checked-line tbc"><strong>The summer camp has not posted its 2027 dates yet.</strong>'
      + (c.note ? rich(c.note) + ' ' : '') + 'We checked its website on ' + esc(c.checked) + '.</div>';

  const mi = (label, html, full) => html ? '<div class="mi' + (full ? ' full' : '') + '"><span class="ml">' + label + '</span><span class="mv">' + html + '</span></div>' : '';

  return '<article class="card' + (c.favorite ? ' is-fav' : '') + (open ? ' open' : '') + '" data-id="' + c.id + '">'
    + '<div class="card-bar" style="background:' + main.bar + '"></div>'
    + '<div class="card-body">'
    +   (cats.length ? '<div class="eyebrow" style="color:' + main.color + '">' + cats.map(k => esc(catLabel(k))).join(' · ') + '</div>' : '')
    +   '<div class="card-top">'
    +     '<h2 class="card-name notranslate" translate="no">' + esc(c.name) + '</h2>'
    +     '<button type="button" class="save-btn' + (isSaved(c.id) ? ' on' : '') + '" data-id="' + c.id + '" aria-pressed="' + (isSaved(c.id) ? 'true' : 'false')
    +       '" onclick="toggleSave(event,\'' + c.id + '\')">' + (isSaved(c.id) ? '★ Saved' : '☆ Save') + '</button>'
    +   '</div>'
    +   (area ? '<div class="where">📍 ' + esc(area) + '</div>' : '')
    +   (tags ? '<div class="tag-row">' + tags + '</div>' : '')
    +   '<div class="facts">'
    +     '<div><span class="ml">Ages</span><span class="mv">' + esc(shortAges(c)) + '</span></div>'
    +     '<div><span class="ml">Price</span><span class="mv">' + esc(shortCost(c)) + '</span></div>'
    +   '</div>'
    +   '<div class="reg-flag ' + ri.cls + '"><span class="dot"></span><span>' + ri.text + '</span>' + (ri.cd ? '<span class="cd">' + ri.cd + '</span>' : '') + '</div>'
    +   remind
    +   (c.favoriteNote ? '<div class="fav-note">' + rich(c.favoriteNote) + '</div>' : '')
    +   datesLine
    +   '<p class="card-desc">' + txt(c.description) + '</p>'
    +   '<div class="details">'
    +     checked
    +     '<div class="meta">'
    +       mi('Ages', txt(c.ages), true)
    +       mi('Price', txt(priceText(c)), true)
    +       mi(confirmed ? '2027 dates' : 'Dates', confirmed || !generic ? txt(c.dates) : 'Not posted yet for 2027', true)
    +       (!confirmed && c.ref2026 ? mi('Last summer', txt(c.ref2026), true) : '')
    +       mi('Camp hours', txt(c.hours), true)
    +       mi('How to sign up', rich(c.registration), true)
    +       (c.location ? mi('Address', txt(c.location) + mapLink(c), true) : '')
    +       (c.transport ? mi('How to get there', txt(c.transport), true) : '')
    +       (c.contact ? mi('Contact person', rich(c.contact), true) : '')
    +     '</div>'
    +     fixLink(c)
    +   '</div>'
    +   '<div class="card-actions">'
    +     '<button type="button" class="card-more" aria-expanded="' + (open ? 'true' : 'false') + '" onclick="toggleCard(\'' + c.id + '\')">'
    +       '<span class="lbl">' + (open ? 'Fewer details' : 'More details') + '</span> <span class="chev" aria-hidden="true">▾</span></button>'
    +     (c.url ? '<a class="site-btn" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">Camp website ↗</a>' : '')
    +   '</div>'
    + '</div>'
    + '</article>';
}

function renderGrid(list){
  const g = document.getElementById('grid');
  if (!list.length){
    const af = activeFilters();
    g.innerHTML = '<div class="no-results"><h2>No summer camps match</h2>'
      + (af.length
          ? '<p>Remove one of the choices above, or clear them all.</p>'
            + '<button type="button" class="btn-add" onclick="clearAllFilters()">Clear all filters</button>'
          : '<p>Try a different search.</p>')
      + '</div>';
    return;
  }
  g.innerHTML = list.map(cardHTML).join('');
}

function toggleCard(id, force){
  const card = document.querySelector('.card[data-id="' + id + '"]');
  if (!card) return;
  const open = force == null ? !card.classList.contains('open') : force;
  card.classList.toggle('open', open);
  if (open) openIds.add(id); else openIds.delete(id);
  const b = card.querySelector('.card-more');
  b.setAttribute('aria-expanded', open ? 'true' : 'false');
  b.querySelector('.lbl').textContent = open ? 'Fewer details' : 'More details';
  if (!open){
    // closing a long card can leave the reader far below it; bring its top back
    const top = card.getBoundingClientRect().top;
    if (top < barBottom()) window.scrollBy({top: top - barBottom() - 8});
  }
}
/* tapping anywhere on a closed card opens it; links and buttons do their own thing */
document.getElementById('grid').addEventListener('click', e => {
  if (e.target.closest('a, button, input, select, textarea, label')) return;
  const card = e.target.closest('.card');
  if (card && !card.classList.contains('open')) toggleCard(card.dataset.id, true);
});
