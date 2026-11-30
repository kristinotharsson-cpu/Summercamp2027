/* ── export ── */
const PLAN_HEAD = ['Pick','Status','Rating','For which child','Friends going','Family notes'];
const EXP_HEAD = PLAN_HEAD.concat(['Camp','Neighborhood','2027 dates published?','2027 dates','Registration opens','Registration detail','Ages','Cost','Hours','Extended day','Getting there','JQES Family Favorite','Categories','Location','Notes','Website','Last checked']);
function exportRows(){
  return [EXP_HEAD].concat(savedCamps().map(c => [
    '', '', '', '', '', '',                   // the family fills these in
    c.name, c.area || '',
    c.status === 'confirmed' ? 'Yes' : 'Not yet',
    c.dates,
    c.regStatus === 'open' ? 'Open now' : (c.regStatus === 'opens' && c.regDate ? fmtReg(c.regDate) : 'Not announced'),
    c.registration,
    c.ages, c.cost, c.hours, c.extendedDay,
    c.transport || '', c.favorite ? '★' : '',
    (c.categories || []).join(', '), c.location || '',
    c.note || (c.ref2026 ? '2026 for reference: ' + c.ref2026 : ''),
    c.url || '', c.checked || ''
  ].map(v => String(v == null ? '' : v).replace(/\s*\n\s*/g, ' '))));
}
function download(blob, name){
  const a = document.createElement('a');
  const u = URL.createObjectURL(blob);
  a.href = u; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(u); a.remove(); }, 400);
}
function exportCSV(){
  if (!saved.length) return;
  const csv = exportRows().map(r => r.map(v => '"' + String(v).replace(/"/g,'""') + '"').join(',')).join('\r\n');
  download(new Blob(['﻿' + csv], {type:'text/csv;charset=utf-8;'}), 'JQES-summer-camps-2027.csv');
  showToast('CSV downloaded');
}
const XLSX_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js';
function loadExcelJS(){
  return new Promise((res, rej) => {
    if (window.ExcelJS) return res(window.ExcelJS);
    const s = document.createElement('script');
    s.src = XLSX_CDN;
    s.onload = () => window.ExcelJS ? res(window.ExcelJS) : rej();
    s.onerror = rej;
    document.head.appendChild(s);
  });
}

const RED   = 'FFB80620', RED_LT = 'FFFDECEF', CREAM = 'FFFFF8F0';
const GREEN = 'FFD1FAE5', GREEN_T = 'FF065F46';
const AMBER = 'FFFEF3C7', AMBER_T = 'FF92400E';
const BLUE  = 'FFDBEAFE', BLUE_T  = 'FF1E40AF';
const GRAY  = 'FFF1F1F1', GRAY_T  = 'FF6B6B6B';
const GOLD  = 'FFFCD34D';
const fill = c => ({type:'pattern', pattern:'solid', fgColor:{argb:c}});
const thin = {style:'thin', color:{argb:'FFD9D9D9'}};
const box  = {top:thin, left:thin, bottom:thin, right:thin};

function mondaysSpanning(list){
  let min = null, max = null;
  list.forEach(c => parseCampDateRanges(c.dates).forEach(r => {
    if (!min || r.start < min) min = new Date(r.start);
    if (!max || r.end   > max) max = new Date(r.end);
  }));
  if (!min) return [];
  const d = new Date(min);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));   // back up to Monday
  const out = [];
  while (d <= max && out.length < 16){ out.push(new Date(d)); d.setDate(d.getDate() + 7); }
  return out;
}
function campCoversWeek(c, weekStart){
  const wEnd = new Date(weekStart); wEnd.setDate(wEnd.getDate() + 6);
  return parseCampDateRanges(c.dates)
    .filter(r => (r.end - r.start) / 86400000 >= 1)
    .some(r => r.start <= wEnd && r.end >= weekStart);
}

function buildPlannerWorkbook(){
  return loadExcelJS().then(ExcelJS => {
    const rows = exportRows(), head = rows[0], body = rows.slice(1);
    const nCols = head.length, firstDataRow = 5, lastRow = firstDataRow + body.length - 1;
    const col = n => head.indexOf(n) + 1;          // 1-based column for a header
    const idx = n => head.indexOf(n);              // 0-based index into a data row
    const nPlan = PLAN_HEAD.length;

    const wb = new ExcelJS.Workbook();
    wb.creator = 'JQES School Community Council';
    const ws = wb.addWorksheet('Summer 2027 Planner', {
      views: [{state:'frozen', xSplit:PLAN_HEAD.length, ySplit:4}],
      pageSetup: {orientation:'landscape', fitToPage:true, fitToWidth:1, fitToHeight:0,
                  paperSize:1, margins:{left:0.3,right:0.3,top:0.4,bottom:0.4,header:0.2,footer:0.2}}
    });

    const WIDTHS = [7,15,9,18,26,28, 34,24,14,46,18,42,22,34,32,13,46,13,26,28,40,42,13];
    ws.columns = head.map((h,i) => ({header:h, width: WIDTHS[i] || 18}));

    // ── title band ──
    ws.mergeCells(1,1,1,nCols);
    const t = ws.getCell(1,1);
    t.value = 'JQES Summer Camp Planner · Summer 2027';
    t.fill = fill(RED); t.font = {bold:true, size:16, color:{argb:'FFFFFFFF'}};
    t.alignment = {vertical:'middle', horizontal:'left', indent:1};
    ws.getRow(1).height = 32;

    ws.mergeCells(2,1,2,nCols);
    const s2 = ws.getCell(2,1);
    s2.value = body.length + ' saved camp' + (body.length===1?'':'s') + ' · exported '
             + new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})
             + '  —  tick Pick, set Status and Rating, and note who else is going. '
             + 'Green means the camp has published its 2027 dates.';
    s2.fill = fill(CREAM); s2.font = {italic:true, size:10, color:{argb:'FF7B3F00'}};
    s2.alignment = {vertical:'middle', horizontal:'left', indent:1, wrapText:false};
    ws.getRow(2).height = 20;
    ws.getRow(3).height = 6;

    // ── header row ──
    const hr = ws.getRow(4);
    head.forEach((h,i) => {
      const c = hr.getCell(i+1);
      c.value = h;
      c.fill = fill(i < nPlan ? 'FF7B3F00' : RED);
      c.font = {bold:true, size:10, color:{argb:'FFFFFFFF'}};
      c.alignment = {vertical:'middle', horizontal:'center', wrapText:true};
      c.border = box;
    });
    hr.height = 30;

    // ── data ──
    body.forEach((r, ri) => {
      const row = ws.getRow(firstDataRow + ri);
      r.forEach((v, ci) => {
        const c = row.getCell(ci+1);
        c.value = v;
        c.border = box;
        c.alignment = {vertical:'top', wrapText: ci >= nPlan, horizontal: ci < 3 ? 'center' : 'left'};
        c.font = {size:10};
      });
      row.height = 42;
      const camp = row.getCell(col('Camp'));
      camp.font = {size:11, bold:true};
      if (r[idx('JQES Family Favorite')] === '★') { camp.fill = fill(GOLD); camp.font = {size:11, bold:true, color:{argb:'FF5C2E00'}}; }
      else if (ri % 2) { for (let i=nPlan+1;i<=nCols;i++) if (!row.getCell(i).fill) row.getCell(i).fill = fill('FFFAFAFA'); }

      const pub = row.getCell(col('2027 dates published?'));
      if (r[idx('2027 dates published?')] === 'Yes') { pub.fill = fill(GREEN); pub.font = {size:10, bold:true, color:{argb:GREEN_T}}; }
      else { pub.fill = fill(AMBER); pub.font = {size:10, bold:true, color:{argb:AMBER_T}}; }
      pub.alignment = {vertical:'top', horizontal:'center', wrapText:true};

      const opens = row.getCell(col('Registration opens'));
      if (r[idx('Registration opens')] === 'Open now')        { opens.fill = fill(GREEN); opens.font = {size:10, bold:true, color:{argb:GREEN_T}}; }
      else if (r[idx('Registration opens')] === 'Not announced'){ opens.fill = fill(GRAY);  opens.font = {size:10, color:{argb:GRAY_T}}; }
      else                             { opens.fill = fill(BLUE);  opens.font = {size:10, bold:true, color:{argb:BLUE_T}}; }
      opens.alignment = {vertical:'top', horizontal:'center', wrapText:true};

      const site = row.getCell(col('Website'));
      if (r[idx('Website')]) { const u = r[idx('Website')]; site.value = {text:u, hyperlink:u}; site.font = {size:9, color:{argb:'FF118CCD'}, underline:true}; }

      // the family's own columns: roomy, cream, clearly theirs to fill
      for (let i=1;i<=nPlan;i++){ const c=row.getCell(i); c.fill = fill(CREAM); c.border = box; }
    });

    // ── dropdowns so nobody has to remember the words ──
    for (let r = firstDataRow; r <= lastRow; r++){
      // ☐/☑ by Kristin's choice. A native Google Sheets checkbox cannot travel in
      // an .xlsx at all - OOXML has no boolean validation type, and a TRUE/FALSE
      // list imports as a dropdown (tested 29 Nov 2026), so don't try that again.
      ws.getCell(r,1).dataValidation = {type:'list', allowBlank:true, formulae:['"☐,☑"']};
      ws.getCell(r,2).dataValidation = {type:'list', allowBlank:true,
        formulae:['"Not yet,Interested,Applied,Registered,Waitlisted,Passed"']};
      ws.getCell(r,3).dataValidation = {type:'list', allowBlank:true, formulae:['"1,2,3,4,5"']};
    }

    // ── color follows what they type ──
    const rng = `B${firstDataRow}:B${lastRow}`;
    ws.addConditionalFormatting({ref: rng, rules: [
      {type:'containsText', operator:'containsText', text:'Registered', priority:1,
       style:{fill:fill(GREEN), font:{bold:true, color:{argb:GREEN_T}}}},
      {type:'containsText', operator:'containsText', text:'Applied', priority:2,
       style:{fill:fill(BLUE), font:{bold:true, color:{argb:BLUE_T}}}},
      {type:'containsText', operator:'containsText', text:'Waitlisted', priority:3,
       style:{fill:fill(AMBER), font:{bold:true, color:{argb:AMBER_T}}}},
      {type:'containsText', operator:'containsText', text:'Passed', priority:4,
       style:{fill:fill(GRAY), font:{color:{argb:GRAY_T}}}}
    ]});
    ws.addConditionalFormatting({ref:`A${firstDataRow}:A${lastRow}`, rules:[
      {type:'containsText', operator:'containsText', text:'☑', priority:1,
       style:{fill:fill(GREEN), font:{bold:true, color:{argb:GREEN_T}}}}
    ]});
    ws.addConditionalFormatting({ref:`C${firstDataRow}:C${lastRow}`, rules:[
      {type:'colorScale', priority:1, cfvo:[{type:'num',value:1},{type:'num',value:5}],
       color:[{argb:'FFFFE3E3'},{argb:'FF9BE8B4'}]}
    ]});

    ws.autoFilter = {from:{row:4,column:1}, to:{row:lastRow, column:nCols}};

    // ── second tab: every week of the summer against every saved camp ──
    const list = savedCamps().filter(c => c.status === 'confirmed');
    const weeks = mondaysSpanning(list);
    if (weeks.length && list.length){
      const ws2 = wb.addWorksheet('Pick your weeks', {
        views: [{state:'frozen', xSplit:1, ySplit:3}],
        pageSetup: {orientation:'landscape', fitToPage:true, fitToWidth:1, fitToHeight:0}
      });
      ws2.columns = [{width:18}].concat(list.map(() => ({width:22}))).concat([{width:34}]);
      const last = list.length + 2;

      ws2.mergeCells(1, 1, 1, last);
      const t2 = ws2.getCell(1,1);
      t2.value = 'Pick your weeks · summer 2027';
      t2.fill = fill(RED); t2.font = {bold:true, size:14, color:{argb:'FFFFFFFF'}};
      t2.alignment = {vertical:'middle', indent:1};
      ws2.getRow(1).height = 26;

      ws2.mergeCells(2, 1, 2, last);
      const s2 = ws2.getCell(2,1);
      s2.value = 'A tick box means that camp runs that week. Tick the ones you want and the week is covered; a dash means the camp does not run then. Weeks that overlap the BPS school year say so under the date.';
      s2.fill = fill(CREAM); s2.font = {italic:true, size:10, color:{argb:'FF7B3F00'}};
      s2.alignment = {vertical:'middle', indent:1};
      ws2.getRow(2).height = 18;

      const hr2 = ws2.getRow(3);
      ['Week'].concat(list.map(c => c.name)).concat(['Notes']).forEach((h,i) => {
        const c = hr2.getCell(i+1);
        c.value = h; c.fill = fill(i === 0 ? 'FF7B3F00' : RED);
        c.font = {bold:true, size:10, color:{argb:'FFFFFFFF'}};
        c.alignment = {vertical:'middle', horizontal:'center', wrapText:true};
        c.border = box;
      });
      hr2.height = 34;

      weeks.forEach((wk, wi) => {
        const row = ws2.getRow(4 + wi);
        const lbl = row.getCell(1);
        const wkNote = schoolWeekNote(wk);
        const wkLabel = 'week of ' + wk.toLocaleDateString('en-US', {month:'short', day:'numeric'});
        if (wkNote){
          lbl.value = {richText:[
            {text: wkLabel, font:{bold:true, size:10, color:{argb:'FF1F2937'}}},
            {text: '\n' + wkNote, font:{size:8, italic:true, color:{argb:'FF9A3412'}}}
          ]};
        } else {
          lbl.value = wkLabel;
          lbl.font = {bold:true, size:10};
        }
        lbl.fill = fill(CREAM); lbl.border = box;
        lbl.alignment = {vertical:'middle', wrapText:true};
        list.forEach((c, ci) => {
          const cell = row.getCell(ci + 2);
          cell.border = box;
          cell.alignment = {vertical:'middle', horizontal:'center'};
          if (campCoversWeek(c, wk)){
            cell.value = '☐';
            cell.font = {size:12};
            cell.dataValidation = {type:'list', allowBlank:true, formulae:['"☐,☑"']};
          } else {
            cell.value = '—';
            cell.fill = fill('FFF4F4F4');
            cell.font = {size:10, color:{argb:GRAY_T}};
          }
        });
        const n = row.getCell(list.length + 2);
        n.fill = fill(CREAM); n.border = box;
        row.height = schoolWeekNote(wk) ? 32 : 22;
      });

      // a ticked box goes green, so a planned summer reads at a glance
      ws2.addConditionalFormatting({
        ref: `B4:${String.fromCharCode(65 + list.length)}${3 + weeks.length}`,
        rules: [{type:'containsText', operator:'containsText', text:'☑', priority:1,
                 style:{fill:fill(GREEN), font:{bold:true, color:{argb:GREEN_T}}}}]
      });
    }

    return wb;
  });
}

function exportXLSX(){
  if (!saved.length) return;
  showToast('Building your planner…');
  buildPlannerWorkbook()
    .then(wb => wb.xlsx.writeBuffer())
    .then(buf => {
      download(new Blob([buf], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),
               'JQES-summer-camp-planner-2027.xlsx');
      showToast('Planner downloaded');
    })
    .catch(() => showToast('Could not build the Excel file. Try the CSV file.'));
}
