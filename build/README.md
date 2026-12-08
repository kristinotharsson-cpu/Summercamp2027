# Rebuilding the 2027 camp page

The page is one self-contained HTML file, put together from the parts in `src/`.

    python3 -I build/build_page.py

That writes `summercamp2027.html` and copies it into `deploy-folder/` twice, as
`summercamp2027.html` and as `index.html`. Both matter: see `../DEPLOY.md`.

## Changing a camp
Edit `../camps2027.json`, then run the build. Never edit the built HTML; the next
build overwrites it.

Fields on a camp:
`status` confirmed|tbc · `dates` · `regStatus` open|opens|tbd · `regDate` (YYYY-MM-DD,
needed when regStatus is opens) · `regTime` (optional: the opening time on regDate,
like 10am or noon; on that day the card says "opens today at 10am", then "opened today
at 10am" once the time has passed) · `note` (why it is flagged) · `ref2026` (last
summer's dates, shown on cards without 2027 dates) · `checked` · `location` · `area` ·
`categories` · `ageRange` [youngest, oldest] · `id` (used by saved lists, so never change it)

Careful with `cost`: if it contains "free" or "no cost" anywhere, the camp counts as free
and shows under the Free filter. Write a free add-on as "$0".

Two rules the build enforces, because breaking them hides a camp from families:
- **Every camp needs at least one category**, from the list at the top of
  `build_page.py`. A camp with none never shows under any camp-type button.
- **`ageRange` must be two numbers.** The "Child's age" filter reads it.

**The list orders itself.** The build sorts the camps, so the order in the JSON does not
matter: camps with 2027 dates come first (JQES Family Favorites, then registration open,
then by the date registration opens), and camps without dates follow, A to Z. A camp
moves up by itself the week it posts its dates.

Keep `description` free of dates and "registration is open" lines. Those belong in
`dates` and `registration`, which the weekly job keeps current. A blurb with last
year's dates in it goes stale and contradicts the card.

## Changing the page
| File | What it holds |
|---|---|
| `src/page.html` | the markup: header, filters, pop-ups, footer |
| `src/styles.css` | all styles. Text colors are checked against WCAG AA (4.5:1) |
| `src/js/10-core.js` | data placeholders, category colors, small helpers |
| `src/js/20-dates.js` | reads date ranges out of a camp's `dates` line |
| `src/js/30-bps.js` | the school calendar pop-up, and the week labels in the Excel planner |
| `src/js/40-list.js` | My list and the compare view |
| `src/js/50-export.js` | CSV and the Excel planner |
| `src/js/60-print.js` | the print sheet |
| `src/js/70-reminders.js` | Google Calendar and .ics reminders |
| `src/js/80-message.js` | the "text these camps" message |
| `src/js/85-filters.js` | search, filters, the phone filter sheet |
| `src/js/90-render.js` | the camp cards |
| `src/js/95-dialogs.js` | pop-ups and the "Is a camp missing?" form |
| `src/js/99-init.js` | start-up |

The scripts are joined in file-name order into one `<script>`. The build runs
`node --check` on the result and stops if it does not parse.

`make_share_images.py` makes the link-preview image and icons (needs Pillow, so
run it with `/usr/bin/python3`). Re-run it when the year changes.

## Wording has to survive Google Translate
Many families read this through the 中文 button, which is Google Translate. Short
labels are where it goes wrong, and the wrong ones are not obvious from the English.
Found the hard way on this page:

| English | Came out as | Use instead |
|---|---|---|
| Free | 自由的 (at liberty) | "Free camp", "Free ($0)" |
| Suggest a camp | 建议去露营 (suggest going camping) | "Is a camp missing? Tell us" |
| Before or after care | 护理前或护理后 (nursing care) | "Early drop-off or late pick-up" |
| Contact | 接触 (touch) | "Contact person" |
| have 2027 dates | 有 2027 个日期 (has 2,027 dates) | "have dates for 2027" |
| Filters | 过滤器 (a filter device) | "Filter", "Filter the list" |
| First session starts | 第一学期 (first semester) | "Camp starts" |
| 4 camps saved | 4个营地获救 (4 camps rescued) | "4 camps on your list" |
| Send these camps | 把这些营地送走 (send them away) | "Share these camps" |
| The camp has posted… / The camp will… | 该训练营 (a training camp) | "The summer camp has posted…" |
| Families who apply by then | 届时申请 (apply at that time) | "on or before January 4" |

To test new wording, open the live page through the 中文 button and read it. Camp
names stay in English on purpose (`translate="no"`), and `KEEP_ENGLISH` in
`src/js/90-render.js` does the same for names inside sentences.

Kept names have their own trap. One at the very end of a sentence, with another starting
the next sentence, can scramble both in Chinese ("...with the Isabella Stewart Gardner
Museum. The Foundations Workshop..." came out with the museum in the wrong sentence). Keep
only camp and program names in English, let other proper names translate, and read any
sentence that holds two kept names. Leave a promo code as plain text too. Google does not
translate a code like BBSSUMMER27 anyway, and marking it moved it to the wrong place.

## Re-checking camp websites
- `weekly_check.py` sweeps every camp's site and writes `weekly-findings.json`
- `weekly_update.sh` is the Monday job: sweep, rebuild, review, commit, publish
- `fetch.sh <index> <url>`, `digest.py <indices…>` and `grab.py` dig into one page by hand
- `run_once.sh` runs the Monday job one extra time on a set day (see below)

### An extra check on a set day
When a camp says which day its dates come out, the page should not wait for the next
Monday. `run_once.sh <label> <YYYY-MM-DD>` runs `weekly_update.sh` and then removes its
own schedule, because launchd has no way to say "once": a job set for Dec 14 fires every
Dec 14. To set one up:

1. Copy `~/Library/LaunchAgents/com.jqes.summercamp.weekly.plist` to
   `com.jqes.summercamp.once-<name>.plist` in the same folder. The label has to start
   with `com.jqes.summercamp.once-`, or the script refuses to run.
2. In the copy, change the `Label`, add the label and the date after `run_once.sh` in
   `ProgramArguments`, and set `StartCalendarInterval` to the `Month`, `Day`, `Hour` and
   `Minute`. Give it a second time the next morning (an array of two) in case the Mac is
   switched off that evening. Only the first one to fire does anything.
3. Load it: `launchctl bootstrap gui/$(id -u) <the new plist>`.

`launchctl print gui/$(id -u)/<label>` shows it waiting. If the Mac is asleep at the set
time, it runs on wake. It writes to `weekly-run.log` like the Monday job. Count on it to
publish once, which costs 15 Netlify credits: the review step adds a changelog entry even
when no camp changed, and any commit sets off a publish. To cancel one:
`launchctl bootout gui/$(id -u)/<label>`, then delete its plist.

`retired/` holds the old build, which patched last year's page. Nothing uses it.
