"""Build the camp page.

    python3 -I build/build_page.py

Puts the page together from its parts and writes three copies:

    ../summercamp2027.html                  the page
    ../deploy-folder/summercamp2027.html    the address already shared in emails
    ../deploy-folder/index.html             the site root, which the SCC Google
                                            Site links to as "Summer Camps 2027"

Parts, all under src/:
    page.html      the markup, with {{PLACEHOLDERS}}
    styles.css     the stylesheet
    js/*.js        the scripts, joined in file-name order into one <script>
    logo.txt       the header logo as a data URI
    favicon.txt    the tab icon as a data URI (made by make_share_images.py)

Data: ../camps2027.json and bps_calendar.json.

The weekly job runs this unattended, so it stops with a message instead of
writing a half-built page: on a camp record that is missing a field the page
needs, on a placeholder nothing filled, or on a script that does not parse.
"""
import glob, json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)

SITE_URL = 'https://jqessummercamp2027.netlify.app/'
ZH_URL   = ('https://jqessummercamp2027-netlify-app.translate.goog/'
            '?_x_tr_sl=en&_x_tr_tl=zh-CN&_x_tr_hl=zh-CN')
CATEGORIES = {'Day Camp', 'Arts & Creative', 'Sports & Athletics', 'Nature & Outdoor', 'Performing Arts',
              'Dance & Movement', 'STEM', 'Academic', 'Cultural & Language', 'Community/Free'}

def stop(msg):
    print('!! BUILD STOPPED — ' + msg)
    sys.exit(1)

def read(path):
    return open(path, encoding='utf-8').read()

# ── data ──────────────────────────────────────────────────────────────────
camps = json.load(open('../camps2027.json', encoding='utf-8'))
bps   = json.load(open('bps_calendar.json', encoding='utf-8'))

NEED = ['id', 'name', 'description', 'ages', 'ageRange', 'cost', 'dates', 'hours', 'registration',
        'categories', 'status', 'regStatus', 'checked', 'url']
seen = set()
for c in camps:
    who = c.get('name') or c.get('id') or '(unnamed camp)'
    for k in NEED:
        if k not in c or c[k] is None:
            stop(f'"{who}" has no {k}')
    if c['id'] in seen:
        stop(f'two camps share the id "{c["id"]}"')
    seen.add(c['id'])
    if not (isinstance(c['ageRange'], list) and len(c['ageRange']) == 2):
        stop(f'"{who}" needs ageRange as [youngest, oldest]')
    if c['status'] not in ('confirmed', 'tbc'):
        stop(f'"{who}" has status "{c["status"]}"; use confirmed or tbc')
    if c['regStatus'] not in ('open', 'opens', 'tbd'):
        stop(f'"{who}" has regStatus "{c["regStatus"]}"; use open, opens or tbd')
    if c['regStatus'] == 'opens' and not re.fullmatch(r'\d{4}-\d{2}-\d{2}', str(c.get('regDate') or '')):
        stop(f'"{who}" has regStatus opens but no regDate (YYYY-MM-DD)')
    if c.get('regTime') and not re.fullmatch(r'(?i)noon|\d{1,2}(:\d{2})?(am|pm)', str(c['regTime'])):
        stop(f'"{who}" has regTime "{c["regTime"]}"; write it like 10am, 9:30am or noon')
    if not c['categories']:
        stop(f'"{who}" has no category, so no camp-type button would ever show it. '
             'Add one of: ' + ', '.join(sorted(CATEGORIES)))
    for cat in c['categories']:
        if cat not in CATEGORIES:
            stop(f'"{who}" has the category "{cat}", which the page does not know. '
                 'Use one of: ' + ', '.join(sorted(CATEGORIES)))

# ── list order ────────────────────────────────────────────────────────────
# The page shows camps in this order, whatever order the JSON is in, so a camp
# moves up by itself the week it posts its dates:
#   1. dates posted, JQES Family Favorite            (A to Z)
#   2. dates posted, registration open               (A to Z)
#   3. dates posted, registration opens on a date    (soonest first)
#   4. dates posted, registration date not announced (A to Z)
#   5. no dates yet: favorites, then registration open, then everyone else (A to Z)
def list_order(c):
    name = c['name'].lower()
    fav, reg = bool(c.get('favorite')), c['regStatus']
    if c['status'] == 'confirmed':
        if fav:            return (0, '', name)
        if reg == 'open':  return (1, '', name)
        if reg == 'opens': return (2, c['regDate'], name)
        return (3, '', name)
    if fav:           return (4, '', name)
    if reg == 'open': return (5, '', name)
    return (6, '', name)
camps.sort(key=list_order)

conf = sum(1 for c in camps if c['status'] == 'confirmed')
free = sum(1 for c in camps if c.get('free') or 'free' in c['cost'].lower() or 'no cost' in c['cost'].lower())
ext  = sum(1 for c in camps if c.get('extendedDay') == 'Yes')

def js_json(obj):
    # "</" inside a <script> would end it early
    return json.dumps(obj, ensure_ascii=False).replace('</', '<\\/')

# ── scripts ───────────────────────────────────────────────────────────────
parts = sorted(glob.glob('src/js/*.js'))
if not parts:
    stop('no scripts found in src/js')
js = '\n\n'.join(read(p).rstrip() for p in parts)

camp_lines = 'let camps = [\n' + '\n'.join('  ' + js_json(c) + ',' for c in camps) + '\n];'
for token, value in [
    ('let camps = /*{{CAMPS}}*/[];', camp_lines),
    ('const BPS = /*{{BPS}}*/{};',   'const BPS = ' + js_json(bps) + ';'),
    ("'/*{{SITE_URL}}*/'",           "'" + SITE_URL + "'"),
]:
    if js.count(token) != 1:
        stop(f'the scripts should contain {token!r} exactly once; found {js.count(token)}')
    js = js.replace(token, value)

node = shutil.which('node') or ('/opt/homebrew/bin/node' if os.path.exists('/opt/homebrew/bin/node') else None)
if node:
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write(js); tmp = f.name
    r = subprocess.run([node, '--check', tmp], capture_output=True, text=True)
    os.unlink(tmp)
    if r.returncode != 0:
        stop('the scripts do not parse:\n' + r.stderr.strip()[:900])

# ── page ──────────────────────────────────────────────────────────────────
page = read('src/page.html')
fill = {
    '/*{{CSS}}*/':    read('src/styles.css').rstrip(),
    '/*{{JS}}*/':     js,
    '{{LOGO}}':       read('src/logo.txt').strip(),
    '{{FAVICON}}':    read('src/favicon.txt').strip(),
    '{{SITE_URL}}':   SITE_URL,
    '{{ZH_URL}}':     ZH_URL.replace('&', '&amp;'),
    '{{BPS_SOURCE}}': bps['source'],
    '{{N_CAMPS}}':    str(len(camps)),
}
# the two big blocks go in last, so a "{{…}}" inside the scripts or styles is left alone
for token in ['{{LOGO}}', '{{FAVICON}}', '{{SITE_URL}}', '{{ZH_URL}}', '{{BPS_SOURCE}}', '{{N_CAMPS}}']:
    if token not in page:
        stop(f'src/page.html has no {token}')
    page = page.replace(token, fill[token])
left = re.findall(r'\{\{[A-Z_]+\}\}', page)
if [t for t in left if t not in ('{{CSS}}', '{{JS}}')]:
    stop('placeholders nothing filled: ' + ', '.join(sorted(set(left))))
for token in ['/*{{CSS}}*/', '/*{{JS}}*/']:
    if page.count(token) != 1:
        stop(f'src/page.html should contain {token} exactly once')
    a = page.index(token)
    page = page[:a] + fill[token] + page[a + len(token):]

open('../summercamp2027.html', 'w', encoding='utf-8').write(page)
if os.path.isdir('../deploy-folder'):
    shutil.copy('../summercamp2027.html', '../deploy-folder/summercamp2027.html')
    shutil.copy('../summercamp2027.html', '../deploy-folder/index.html')
print(f'✓ built summercamp2027.html — {len(camps)} camps ({conf} confirmed, {free} free, '
      f'{ext} extended day), {len(parts)} scripts, {len(page)/1024:.0f} KB')
