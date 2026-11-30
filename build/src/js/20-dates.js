/* ════════ READING DATES OUT OF A CAMP'S DATES LINE ════════ */
const MONTH_MAP = {
  jan:0,january:0,feb:1,february:1,mar:2,march:2,apr:3,april:3,may:4,
  jun:5,june:5,jul:6,july:6,aug:7,august:7,sep:8,sept:8,september:8,
  oct:9,october:9,nov:10,november:10,dec:11,december:11
};

function parseCampDateRanges(dateStr) {
  if(!dateStr) return [];
  const s = dateStr.toLowerCase().replace(/\n/g,' ');
  if(s.includes('check website')||s.includes('to be announced')||s.includes('coming soon')||s.includes('not yet posted')) return [];
  
  const ranges = [];
  // Match: MonthName Day[–Day] or MonthName Day – MonthName Day
  const rx = /(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2})(?:\s*[–\-]\s*(?:(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+)?(\d{1,2}))?/gi;
  
  let m, lastMonth = null;
  while((m = rx.exec(s)) !== null) {
    const sm = MONTH_MAP[m[1].replace(/\.$/,'').toLowerCase()];
    if(sm === undefined) continue;
    const sd = parseInt(m[2]);
    const em = m[3] ? MONTH_MAP[m[3].replace(/\.$/,'').toLowerCase()] : sm;
    const ed = m[4] ? parseInt(m[4]) : sd;
    const start = new Date(2027, sm, sd);
    const end   = new Date(2027, em !== undefined ? em : sm, ed);
    // If end < start (e.g. badly parsed), skip
    if(end >= start) ranges.push({start, end});
    // If only a start date with no explicit end and this looks like a "through summer" camp
    else ranges.push({start, end: start});
  }
  
  // If we found a single open-ended "starting June 22" type, extend to Aug 31
  if(ranges.length === 1 && s.includes('starting') || s.includes('through august') || s.includes('through summer')) {
    ranges[0].end = new Date(2027, 7, 31);
  }
  
  return ranges;
}
