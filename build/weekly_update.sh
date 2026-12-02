#!/bin/zsh
# Weekly maintenance for the JQES summer camp directory.
#
#   1. sweep every camp's website (also stamps each camp's "checked" date)
#   2. rebuild the page and notes so those stamps reach the page
#   3. if anything looks new, hand it to Claude to judge and apply
#   4. commit, push, and publish to Netlify
#   5. tell Kristin what happened
#
# Steps 3 and 4 degrade gracefully: if the claude CLI is not logged in, the
# sweep and the rebuild still run and the findings are left for a person.
# To stop it publishing automatically, set PUBLISH=0 below.
set -u
# launchd starts this with a bare PATH (/usr/bin:/bin:/usr/sbin:/sbin). The netlify
# command is a Node script that looks node up on the PATH, so without this line the
# publish step dies with "env: node: No such file or directory". That is what
# happened on Nov 30, 2026: the page was rebuilt and pushed but never published.
export PATH="/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
PUBLISH=1
DIR="/Users/cseries/projects/summer-camps-2027"
LOG="$DIR/build/weekly-run.log"
PY="/opt/homebrew/bin/python3"
CLAUDE="/opt/homebrew/bin/claude"
NETLIFY="/opt/homebrew/bin/netlify"
SITE="56719471-7cfa-4b45-946b-8ea8ed1278d2"
GITNAME="kristinotharsson-cpu"
GITMAIL="kristin.otharsson@gmail.com"
cd "$DIR" || exit 1
HEAD_BEFORE=$(git rev-parse HEAD)

{
  echo ""
  echo "════════ $(date '+%Y-%m-%d %H:%M') ════════"
  "$PY" -I build/weekly_check.py
} >> "$LOG" 2>&1

SIGNALS=$("$PY" -c "import json;d=json.load(open('build/weekly-findings.json'));print(d['with_signals'])" 2>/dev/null || echo 0)

# the sweep stamps checked dates, so rebuild regardless of what it found
{ cd build && "$PY" -I build_page.py && cd "$DIR" && "$PY" -I build/gen_notes.py; } >> "$LOG" 2>&1

REVIEWED=0
if [ "$SIGNALS" -gt 0 ]; then
  OUT=$("$CLAUDE" -p "$(cat build/weekly_prompt.md)" \
          --allowedTools "Bash,Read,Edit,Write,Glob,Grep" \
          --permission-mode acceptEdits \
          --permission-prompts none 2>&1)
  echo "$OUT" >> "$LOG"
  if echo "$OUT" | grep -qi "Failed to authenticate\|OAuth session expired"; then
    echo "[claude CLI not logged in - findings left for a person]" >> "$LOG"
  else
    REVIEWED=1
  fi
fi

# build_page.py already copies the page into deploy-folder twice: as
# summercamp2027.html and as index.html. Both matter. The SCC Google Site links
# to the bare site address, so index.html has to be the camp list too.
cp summercamp2027.html deploy-folder/summercamp2027.html 2>/dev/null
cp summercamp2027.html deploy-folder/index.html 2>/dev/null

if [ -n "$(git status --porcelain)" ]; then
  git add -A >> "$LOG" 2>&1
  git -c user.name="$GITNAME" -c user.email="$GITMAIL" \
      commit -q -m "Weekly check $(date '+%b %-d, %Y')" >> "$LOG" 2>&1
fi
git push -q origin main >> "$LOG" 2>&1
HEAD_AFTER=$(git rev-parse HEAD)
if [ "$HEAD_BEFORE" != "$HEAD_AFTER" ]; then CHANGED=1; else CHANGED=0; fi

PUBLISHED=0
if [ "$PUBLISH" -eq 1 ] && [ "$CHANGED" -eq 1 ]; then
  # Publish the whole deploy-folder, never a hand-picked set of files. A Netlify
  # deploy replaces the site with exactly what it is given, so anything left out
  # (last year's page, the link-preview image, the icons) would vanish.
  if "$NETLIFY" deploy --prod --dir "$DIR/deploy-folder" --site "$SITE" \
       --message "Weekly check $(date '+%b %-d, %Y')" >> "$LOG" 2>&1; then
    PUBLISHED=1
  fi
fi

DEAD=$("$PY" -c "import json;print(len(json.load(open('build/weekly-findings.json'))['link_problems']))" 2>/dev/null || echo 0)
if [ "$CHANGED" -eq 1 ]; then
  MSG="Page updated"
  [ "$PUBLISHED" -eq 1 ] && MSG="$MSG and published" || MSG="$MSG (publish failed - see the log)"
  [ "$REVIEWED" -eq 0 ] && [ "$SIGNALS" -gt 0 ] && MSG="$MSG - $SIGNALS findings need a person"
else
  MSG="No changes this week"
fi
[ "$DEAD" -gt 0 ] && MSG="$MSG - $DEAD dead link(s)"

echo "RESULT: $MSG" >> "$LOG"
/usr/bin/osascript -e "display notification \"$MSG\" with title \"JQES summer camps\"" 2>/dev/null
