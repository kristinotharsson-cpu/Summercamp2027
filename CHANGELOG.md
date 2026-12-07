# Changelog

## 2026-11-30 — Weekly check

Swept 62 camps: 0 dead links, 3 unreadable, 1 confirmed camp with new dates on its page,
17 with a signal. The BPS calendar is unchanged.

### Changed
- **Wang YMCA Day Camp** and **YMCA Summer Camps @ Wang YMCA**: now confirmed, with nine
  weekly sessions June 28 – Aug 27, 2027. The Wang camp guide says: "2027 Camp Session
  Dates Session 1 June 28-July 2 Session 2 July 5-July 9 (closed on July 5th) … Session 9
  August 23-August 27". All nine weeks fall Monday to Friday in 2027. The link now goes
  to that guide
  (ymcaboston.org/youth-and-family/camps/day-camps/wang-camp-guide/) instead of the
  general Day Camps page. Registration is still "General Camp Registration Opens January
  23, 2027".
- **Experience Camps (Maine)**: the boys' camp is at a different site. The page says
  "Maine (Boys) August 23-28, 2027 … At Camp Manitou in Oakland, ME" and "Maine (Girls)
  August 23-28, 2027 … At Camp Somerset in Smithfield, ME". We had listed both at Camp
  Somerset. The dates and address now give each site. The other new dates on that page
  are for camps in other states (Georgia, Texas, California, Maryland and others), so
  they are not added.
- **MIT All Sports Summer Day Camp**: wording only. The page now says "2027 Summer Camp
  registration coming soon!" and no longer lists the 2026 sessions. The registration
  line and note now say this. There are still no dates, so it stays to be confirmed.

### Promising, but too unclear to act on
- **Acera**: "Sessions: June 22 – July 17 … July 27 – August 21" has no year. June 22
  is a Monday in 2026 and a Tuesday in 2027, so these are the 2026 sessions we already
  list under 2026.
- **Community Boat Building**: shows the 2026 sessions, and "Registration will open on
  Sunday 2/1/2025", which is an old date.
- **Boston Explorers**: "Our 2027 sessions will be posted soon."
- **LINX**: "Registration is open for 2027!" (we already list this). No 2027 session
  dates on the site yet.
- **Northeastern Math Masters**: "Math Masters will be coming soon in 2027."
- **Boston Ballet, Boston Children's Chorus, Piers Park, BPS 5th Quarter**: 2027 only
  shows up in the menus, a performance season, a kayak pass or the district events
  calendar. Nothing about camp.
- **Rock Spot**: the booking calendar now goes through 2027, but every day says "No
  events available".
- **Boston Children's Museum, Kwong Kow, Steve & Kate's, PKL**: a generic "Register Now",
  a note that 2026 is closed, or a Black Friday sale. No 2027 signal.

### Could not be read this week (links left as they are)
Charles River School (403), New England Base Camp (503), Tenacity (no reply).

## 2026-11-29 — BPS school calendar + real checkboxes in the planner

### The school year is now on the page
Added the Boston Public Schools SY26-27 district calendar (`build/bps_calendar.json`,
read from the district PDF and checked date by date against the weekday grid printed
in that PDF).

What it changes for families:
- The header now says **BPS school year ends Tuesday, June 22**, with a
  **School calendar** button that opens every no-school day, early release and recess.
- **Twelve of the fifteen confirmed camps open before school lets out**, and each of
  those cards now carries a plum "first session starts <date> — BPS is in school
  through Tuesday, June 22" line. Five of them (Hill House ×2, Minni × Urbanity,
  Nike Tennis at MIT, Urbanity) start the week of **June 14**, when school runs
  Monday to Thursday.
- The Excel "Pick your weeks" tab labels the weeks that collide: *BPS still in
  session* (week of June 14), *School until Tue, June 22* (week of June 21) and
  *Snow days could run school to June 29* (week of June 28).

Two facts from the PDF worth keeping straight: **Friday, June 18 is Juneteenth**
(observed, since the 19th falls on a Saturday), so that week is Monday to Thursday
too; and June 22 is the 180th day *only if no days are lost to snow* — five
cancellations would run the year to **Tuesday, June 29**.

### Checkboxes instead of dropdowns
The planner's tick columns were a data-validation list of `☐,☑`, which Google Sheets
renders as a dropdown chip rather than a checkbox. They are now blank cells with a
`TRUE,FALSE` list validation — the format Google Sheets itself writes when it exports
its own checkboxes — and the green highlight is an expression rule on `=TRUE` instead
of a text match. Applies to both the shortlist column on the main tab and every
tickable cell on "Pick your weeks".

### The weekly job watches the calendar too
`build/weekly_check.py` now hashes the district PDF each run and flags it if BPS
revises it, and watches the BPS calendar page for next year's file — that one would
carry the fall 2027 start date, which says how far into August camp has to cover.
`build/weekly_prompt.md` tells the review step what to do with either.

### Changed
No camp records changed. This was the page, the planner and the weekly job.

## 2026-11-17 — weekly check
The weekly check ran but could not reach any camp website: all 51 camps came back unreachable (the environment's egress proxy refused every outbound connection with 403). No camps were changed. No camps were judged ambiguous. Nothing conclusive was found, and camps2027.json and summercamp2027.html are unchanged. The check needs to be re-run from an environment with outbound web access.

## 2026-11-17 — weekly check (re-run with web access)
The sweep reached 51 camp sites. 18 showed a possible 2027 or registration signal and 4 could not be reached. **No camps were changed.** Nothing on any page clearly stated summer 2027 session dates or a 2027 registration opening date that the directory doesn't already have.

### Changed
None.

### Looked promising but too ambiguous to act on
- **Acera:** "Sessions: June 22 – July 17 | Monday – Friday". No year is given. June 22 is a Monday in 2026 but a Tuesday in 2027, so these are 2026 dates.
- **Community Boat Building:** "Session #1 (July 6-10)". No year is given, and July 6–10 is Mon–Fri in 2026, not 2027. The page also still says "Registration will open on Sunday2/1/2025".
- **Boston Children's Museum:** "Registration closed for summer 2026". That isn't a 2027 signal. The stored registration line ("Registration open … early access Jan 12") looks stale and should be checked by a person.
- **Boston Explorers:** "2027 sessions will be posted soon". No dates yet.
- **MFA Summer Art Camp:** "On sale now Winter 2027 … On sale now Summ…" / "On sale December 8". The text is cut off, but it matches the stored "goes on sale Tue, Dec 8, 2026". Left as is.
- **Wang YMCA Day Camp / YMCA Summer Camps @ Wang YMCA:** "From July 7 to August 8 (Sessions 3-7)". No year is given, and the dates don't fit either year cleanly.
- **MIT All Sports Summer Day Camp:** "registration is OPEN". No year is attached, and the stored record already notes 2026 registration.
- **Experience Camps:** "Georgia | August 1-6, 2027 Texas | August 9-14, 2027 …". These are other locations. The Maine dates are already confirmed, and nothing about registration has been published.
- **Kwong Kow, Steve & Kate's, PKL Boston:** generic "Register Now" text, or a November 2026 pickleball tournament. Nothing about 2027 camp.
- **Boston Ballet School, Boston Children's Chorus, Rock Spot Climbing, Northeastern Math Masters, Piers Park Sailing:** "2027" appears on the page, but the sweep found no date or registration sentence around it. A person should look at these.
- **LINX:** "Registration is open for 2027". This is already recorded, and no session dates have been posted.

### Unreachable
New England Base Camp – Cub Scout Day Camp (no response), Charles River School Summer Programs (403), Little Panda Mandarin Immersion Camp (no response), Tenacity – Summer Tennis & Reading Program (no response).

## 2026-11-23 — weekly check
The sweep reached 51 camp sites. 17 showed a possible 2027 or registration signal and 5 could not be reached. I read each page's full text, not only the cut-off snippets. **No camps were changed.** No page clearly stated summer 2027 session dates or a 2027 registration opening date that the directory doesn't already have. The rebuilt summercamp2027.html and RESEARCH-NOTES.md are unchanged.

### Changed
None.

### Looked promising but too ambiguous to act on
- **Wang YMCA Day Camp / YMCA Summer Camps @ Wang YMCA:** "Camp Registration is Currently Closed. Please check back in mid-November for 2027 Camp Information." It is now past mid-November and nothing is posted. A person should phone or email the Y. The "From July 7 to August 8 (Sessions 3-7)" text has no year.
- **Experience Camps:** "Maine (Boys) August 23-28, 2027 … Maine (Girls) August 23-28, 2027". This matches the stored dates. There is a "CAMPER APPLICATION" link, but no sentence says 2027 applications are open, so regStatus stays tbd. Data note for a person: the site puts the boys' session at Camp Manitou, Oakland, ME, while our record names only Camp Somerset, Smithfield, ME (the girls' site).
- **Northeastern Math Masters:** "Math Masters will be coming soon in 2027." No dates are given.
- **Boston Explorers:** "Our 2027 sessions will be posted soon." The dates listed are labeled 2026.
- **Acera:** "Sessions: June 22 – July 17 | Monday – Friday". No year is given. June 22 is a Monday in 2026 but a Tuesday in 2027, so these are 2026 dates.
- **Community Boat Building:** "Session #1 (July 6-10)". No year is given. Mon–Fri fits 2026, and the page still says "Registration will open on Sunday2/1/2025".
- **MFA Summer Studio Art Classes:** "Summer 2027 On sale December 8". This matches the stored "goes on sale Tue, Dec 8, 2026", so no change.
- **LINX:** "Registration is open for 2027!" This is already recorded. No session dates have been posted.
- **Boston Children's Museum:** "Registration closed for summer 2026". Not a 2027 signal.
- **MIT All Sports:** "opens on August 13" comes from site navigation. Not a camp signal.
- **Kwong Kow, Steve & Kate's:** generic "Register Now" with no year.
- **Boston Ballet School, Boston Children's Chorus, Rock Spot Climbing, Piers Park Sailing:** "2027" appears only in season navigation ("2026–2027 Season"), in empty booking-calendar month headers, or in an adult "Kayak Pass … for the 2027 season". None of these are about camp.

### Unreachable
Minni × Urbanity Dance – South End (404: the 2026 program page is gone and needs a new URL), New England Base Camp – Cub Scout Day Camp (no response), Charles River School Summer Programs (403), Little Panda Mandarin Immersion Camp (no response), Tenacity – Summer Tennis & Reading Program (no response).

## 2026-11-28 — weekly check
The sweep checked 62 camp records. It found 0 dead links, 3 sites it could not read, 1 confirmed camp whose page lists dates we don't store, and 17 camps with a possible 2027 or registration signal. I read the full text of each page that mattered, not only the cut-off snippets. **2 camp records changed**, both for the same YMCA announcement. The page and RESEARCH-NOTES.md were rebuilt.

### Changed
- **Wang YMCA Day Camp** and **YMCA Summer Camps @ Wang YMCA**: regStatus tbd → opens, regDate 2027-01-23. ymcaboston.org/youth-and-family/camps/day-camps/ now says: "General Camp Registration Opens January 23, 2027", next to "Explore our 2027 Camp Guides". The old "Camp Registration is Currently Closed … check back in mid-November" notice is gone. Session dates are still tbc. The "From July 7 to August 8 (Sessions 3-7)" text has no year, so `dates` stayed as it was.

### Confirmed camp with dates we don't store
- **Experience Camps:** no change. The dates we don't store ("Georgia | August 1-6, 2027", "Texas | August 9-14, 2027", California, Maryland, Colorado, Pennsylvania, Michigan, Connecticut) belong to the camp's other locations. The Maine dates on the page ("Maine (Girls) | August 23-28, 2027", "Maine (Boys) | August 23-28, 2027") match what we store. A data note is still open for a person: the page puts the boys' session "At Camp Manitou in Oakland, ME", but our record names only Camp Somerset, Smithfield, ME.

### Looked promising but too ambiguous to act on
- **Acera:** "Sessions: June 22 – July 17 | Monday – Friday". No year is given. June 22 is a Monday in 2026 and a Tuesday in 2027, so these are 2026 dates.
- **Community Boat Building:** "Session #1 (July 6-10)". No year is given, and Mon–Fri fits 2026. The page still says "Registration will open on Sunday2/1/2025".
- **Boston Explorers:** "2027 sessions will be posted soon". The dates shown are labeled 2026.
- **Northeastern Math Masters:** "Math Masters will be coming soon in 2027." No dates are given.
- **LINX:** "Registration is open for 2027!" This is already recorded. No session dates have been posted.
- **Boston Children's Museum:** "Registration closed for summer 2026". Not a 2027 signal.
- **MIT All Sports:** "opens on August 13" comes from site navigation. Not a camp signal.
- **BPS 5th Quarter:** the only date found is "Dec 24 - Jan 1 Winter Recess" in the district events calendar.
- **Kwong Kow, Steve & Kate's, PKL Boston:** generic "Register Now", or "On sale now … Black Friday Deals". No year and nothing about camp.
- **Boston Ballet School, Boston Children's Chorus, Rock Spot Climbing, Piers Park Sailing:** "2027" appears only in season navigation ("2026–2027 Season", "MLK 2027 Promo Video"), in empty booking-calendar month headers ("January 2027 … July 2027"), or in an adult "Kayak Pass … for the 2027 season".

### Unreadable (not broken, nobody could verify them this week)
New England Base Camp – Cub Scout Day Camp (503), Charles River School Summer Programs (403), Tenacity – Summer Tennis & Reading Program (no response). Charles River School and Tenacity have now been unreadable for several weeks in a row. A person should open them in a browser.

## 2026-11-30 — usability pass

An audit of the live page on Nov 29 found the problems below. All are fixed and published.

### The front door
The SCC Google Site's "Summer Camps 2027" link opens the bare site address. A publish on
the morning of Nov 29 had put the old council home page there, so the official link showed
a page with no camps on it. The site root is the camp list again, and the Monday job now
publishes the same `deploy-folder` a manual publish does.

### On a phone (measured at 375 x 812)
| | Before | After |
|---|---|---|
| Header height | 549px | 294px |
| Filters pinned over the list | 418px (51% of the screen) | 116px (14%) |
| Where the first camp starts | 1,211px down | 569px down |
| Text under 12px | most of each card | none |
| Text failing contrast (4.5:1) | 11 kinds | none |

The filters open as a full-screen sheet with a live "Show 28 camps" button. Closed cards
now show ages, price and area. Tapping a card opens it; the camp's site has its own button.
My list compares one question at a time with every saved camp under it, so nothing scrolls
sideways.

### Finding a camp
- **Child's age** is a single age. The old "Elementary (5-12)" band matched all 62 camps.
- **Price** is "Free camps" (10) or "Free or financial aid" (37). The old Free / Low-Cost
  filter left out every sliding-scale camp.
- **Search** covers area, address, price and how to get there, and matches whole words, so
  "art" no longer finds "start". "chinatown" finds 8 camps (was 4), "financial aid" 28
  (was 1). "kindergarten", "3rd grade" and "age 6" are read as ages. Common Chinese words
  work: 唐人街, 游泳, 免费, 三年级.
- **Every camp has a category.** Six had none, including both Wang YMCA listings, so no
  camp-type button ever showed them. There is a new "Day camp" type with 20 camps. The
  build now refuses a camp with no category.
- The three header numbers are buttons.

### In Chinese
- A 中文 button, matching the Room Parent Toolkit.
- Camp names stay in English, on the cards and inside sentences.
- Reworded every short label that mistranslated. The table of them is in `build/README.md`.
- The search bar and pop-ups sit below Google's translate banner.

### Camp records
- All 62 descriptions rewritten in plain language: Flesch-Kincaid grade 6.0, down from 9.4.
  Dates and "registration is open" lines were taken out of them, since those go stale.
- Last year's facts relabeled as 2026 on Agassiz, BOPN, Camp Harborview, Camp Shriver,
  French Library, Kwong Kow, New England Base Camp and Tenacity. "BPS 5th Quarter Summer
  2026" is now "BPS 5th Quarter Summer". Everwood's early-bird price, which ended
  Sept 30, 2026, no longer shows as the price.
- Two school-calendar labels reworded ("Last day for 12th graders").

### Smaller
- The browser's own Print now prints the list on screen. It used to print a blank page.
- "Is a camp missing?" replaces the 14-field form: name, website, a note. The email it
  writes no longer says 2026.
- Link preview picture, description and icons for WhatsApp and iMessage.
- A footer with a "See a mistake?" link, the SCC site and a print link.
- Escape closes every pop-up, one at a time.
- The "New this year" tag is off the cards, at Kristin's request.
- Cards no longer say "Camp starts June 21. Boston Public Schools end Tuesday, June 22."
  It was on twelve cards, and families pick their own week. When school ends is said once,
  in the header, with the full calendar behind the School calendar button. Kristin's call.

### How the page is built
`build_page.py` now assembles the page from `build/src/` instead of patching last year's
page. The old build is in `build/retired/`.

### Not checked
Excel, CSV and calendar downloads inside WhatsApp's own browser on a real phone, and
screen readers.

## 2026-12-01 — two camps added, and the Monday publish fixed

### Added
- **UNLMTD Soccer Summer Camp (South Boston)**, 4 Alger St. Their booking page lists
  "50% OFF Summer Camp 2027 · Dates Jun 14 - Sep 3 · Mon-Fri 9:00AM - 3:00PM · Price
  Through Dec 31 $275", with twelve weeks from "WEEK 1 Jun 14 - Jun 18" to "WEEK 12
  Aug 30 - Sep 3". June 14 is a Monday in 2027. Camp information says "Ages: 4 - 14".
  Registration is open.
  The page shows "$275" without saying per week; Kristin confirmed it is $275 a week.
  The price line needs a new look after Dec 31, when the 50% off offer ends.
  The booking page is a frame from bondsports.co, so the weekly sweep cannot read it.
- **Puppet Showplace Theater – Summer Puppet Adventure (Brookline)**. Their site lists
  "Sessions Summer 2027 · Session 1 Aug 16 (Mon) - Aug 20 (Fri) 2027 · Session 2
  Aug 23 (Mon) - Aug 27 (Fri) 2027 · 9:00 am - 3:30 pm · Aftercare available 3:30 pm -
  5:30 pm, Monday - Thursday · Registration Deadline: July 1 · $670 Regular / $620
  Members". Their email gave Session 2 as 2026; that is a typo, since Aug 23 is a Monday
  in 2027 and the site says 2027. The place is "Brookline, details to be announced", so
  the card gives no street address or map.

### Fixed
- **The Monday job could not publish.** On Nov 30 it rebuilt the page with the Wang YMCA
  2027 dates and pushed to GitHub, then failed with "env: node: No such file or
  directory", because launchd starts it with a bare PATH and the netlify command needs
  node. `weekly_update.sh` now sets the PATH. Those Wang YMCA dates went live today.
- **"Session" in notes and prices.** In the Chinese view it came out as 会议 (meeting) or
  疗程 (medical treatment). Reworded on 13 camps to "dates" or "week", and the weekly
  prompt now says to avoid the word.

## 2026-12-02 — MIT All Sports posts its 2027 dates

- **MIT All Sports Summer Day Camp** is confirmed. Kristin spotted it. The page text says
  "2027 Summer Camp registration OPENING MONDAY DECEMBER 14TH!" The weeks and prices are in
  a graphic on the same page, uploaded Nov 20, 2026: "WEEK 1 June 21-25 $567 · WEEK 2
  June 28 - July 2 $567 · WEEK 3 July 6-9 $454 · WEEK 4 July 12-16 $567 · WEEK 5 July 19-23
  $567 · WEEK 6 July 26-30 $567 · WEEK 7 Aug 2-6 $567 · NO CAMP ON JULY 5TH OF WEEK 3". A
  second graphic gives early drop off $147/week, late pick up $226/week and extended day
  $268/week, less in week 3. June 21 and July 5 are both Mondays in 2027 and Sundays in
  2026, so these are 2027 weeks. The weekly sweep missed them because it cannot read images;
  the weekly prompt now warns about that.
- **The list orders itself now.** The build sorts the camps by the rule the list already
  followed, so a camp moves up the week it posts dates. MIT All Sports sits with the other
  dated camps, and so do the two Wang YMCA listings, which Monday's job had confirmed but
  left at the bottom.

## 2026-12-02 — Boston Ballet School posts its 2027 dates

- **Boston Ballet School Summer Camps** is confirmed, and registration is open. Kristin
  sent the link. The summer camps page now says "Ages 9 months–9 years" and "Age as of
  August 31, 2027". The dates are one click in, on the three program pages:
  - Preparatory Workshop, ages 5–6: "Brookline Studio · Session 1: June 28–July 8 ·
    Session 2: July 12–22 · Boston and Newton Studios · August 2–12 · Monday–Thursday
    9 am–3 pm".
  - Foundations Workshop, ages 7–9: "Brookline and Newton Studios · Full-day program from
    9am–3pm Monday–Thursday · Program runs August 2–12".
  - Summer Sessions, ages 9 months–6: "Available in June through August". The sign-up
    portal lists 45-minute classes on Saturdays June 26–July 17, Tuesdays or Thursdays
    from June 29 in Boston, and Monday–Thursday August 2–12.
  Prices are only on the sign-up portal (portal.iclasspro.com/bostonballetschool, type
  "2027 Summer Non-Residential Program"): every workshop is "Class Price: $1,276.00" and
  the Saturday classes are "Class Price: $182". The portal shows every class as open, with
  registration starting Nov 17 or 18, 2026.
- **The year was checked by weekday.** The portal lists each class day, and they run Monday
  to Thursday: Aug 2, 2027 is a Monday. A school email to current families the same day
  gave the Foundations Workshop as "August 3–13". Those are last summer's dates (Aug 3,
  2026 was a Monday), so the card follows the website and the portal.
- **Promo code added, at Kristin's request.** The same email says "Register by February 28,
  2027 with promo code BBSSUMMER27 and save 5% on tuition for our Foundation Workshop", and
  in the fine print "Offer is not applicable to Summer Dance Program or Junior Summer
  Intensive. Offer valid through February 28." The card gives it for the Foundations
  Workshop only, because that is the one the email names. The code is not on the public
  site. The weekly prompt now tells the Monday job to take out an offer once its end date
  has passed.
- **Still left off the card:** the email says current families can register "before the
  public", but gives no public date, and the public pages already link to the open sign-up
  page. The card says open. Nobody has tested a new family's sign-up.
- **The card lists the three two-week dates only.** The short classes are described in
  words. A range like June 26–July 17 would make the week filter show Boston Ballet for a
  45-minute Saturday class, and would replace the real dates in the text-message list.
- **Long date lines end on a whole item now.** A card's date line is cut to fit, and the
  cut used to land mid-item ("· Aug…", "Session 4:…"). It now ends at the last complete
  item. This tidied 18 lines across the list.
- **Translation trap found:** keeping "Isabella Stewart Gardner Museum" in English at the
  end of one sentence, with another kept name starting the next, scrambled both sentences
  in the Chinese view. The museum name is translated now. Camp and program names stay in
  English: Boston Ballet School, Summer Sessions, Preparatory Workshop, Foundations Workshop.
  The promo code is left as plain text for the same reason: marked to stay in English, it
  moved to the wrong place and the sentence read as "register by Feb 28 to get financial aid".

## 2026-12-04 — Wheelock Family Theatre says when its 2027 schedule comes out

- **Wheelock Family Theatre Camp** is still unconfirmed, and its card now says when to look
  again. Kristin sent a reply the WFT Education Team emailed to a parent this week: "Our
  schedule will be announced on December 14th! All pricing remains the same as last year,
  which is $525/week. We group students by the grade they will be entering in Fall 2027 …
  We will have multiple 2-week long offerings for grades 1-3." The parent is not named
  anywhere in this project.
- **The year comes from the camp's website.** The email gives no year. The Summer Classes
  page (changed Dec 3, 2026) says: "For more information on Summer 2027 classes, please
  make sure you are signed up for our emails and/or check back mid-December 2026 for an
  update!" Dec 14, 2026 is a Monday. The program list
  (wheelockfamilytheatre.org/education-classes/) has Winter 2027 and Spring 2027 only, so
  there is nothing to sign up for yet.
- **What the card says now.** The note gives the Dec 14 date and says it came by email,
  because the website only says mid-December. The price line says the camp is keeping last
  summer's prices. The ages line says classes are grouped by the grade a child enters in
  fall 2027. `status` stays "tbc" and `regStatus` stays "tbd": the camp gave a date for its
  schedule, not for registration, and no camp dates exist yet. Nothing changes on the
  closed card except the new tag below; the news is under "More details".
- **The link goes to the Summer Classes page now** (/education/summerclasses/), where the
  camp says the update will appear. It was the general education page.
- **Tuition assistance.** The camp's tuition assistance page says "We encourage families to
  apply for tuition assistance before registering" and "For Summer Programs, tuition
  assistance applications open before registration begins". The sign-up line now says to
  apply first and links to that page.
- **Fixed: Wheelock was missing from the financial aid filter.** The card said "Tuition
  assistance available", but the rule that reads a camp's own words (`AID_RX` in
  `10-core.js`) did not know that phrase. The card had no Financial aid tag, and the "Free
  or financial aid" filter left it out. It was the only card affected. 28 cards carry the
  tag now, up from 27.
- **For the Monday job.** It runs at 7:12am, likely before the camp posts on Dec 14. The
  weekly prompt now says which two pages to read, and what to do with the note if the date
  passes with nothing posted.
- **One extra run is scheduled for that evening.** Kristin asked for it. A new script,
  `build/run_once.sh`, runs the Monday job once at 7:30pm on Dec 14, 2026, then removes its
  own launchd job (`com.jqes.summercamp.once-dec14`). If the Mac is asleep it runs on wake,
  and a second time at 8:00am on Dec 15 covers a Mac that was switched off. It was tested
  with stand-in jobs before the real one was loaded: it fired at the set minute and cleaned
  up after itself, removed a schedule whose date was long past without running, left one
  for a future date alone, and refused a label that is not its own kind. The run will
  publish once, like a Monday run. `build/README.md` says how to set up another.
- The new wording was read in the Chinese view on a draft deploy before it was published.

## 2026-12-04 — "A resource for JQES families"

- Kristin, about the WhatsApp graphic for the camp list: "a list of summer camps for jqes
  families makes it sound like these are just for jqes families. its more of a resource
  for jqes families." She asked for the site to say it the same way.
- Changed in four places: the header line under the title (now "A resource for JQES
  families. We check every camp's website each week."; it shows on computers and tablets,
  not phones), the page description, the link preview text WhatsApp shows under the link
  ("A resource for JQES families. 64 summer camps, updated every week."), and the preview
  image, which said "A camp list for JQES families". Its alt text says "a resource" too.
- The header line was read in the Chinese view on a draft deploy first:
  这是为JQES家庭提供的资源。我们每周都会查看每个夏令营的网站。
- `make_share_images.py` remade the preview image; the icons came out byte-identical.

## 2026-12-04 — Pedalheads added; the add-a-camp button moves to the top

- **Pedalheads Bike Camp** is on the list, at Kristin's request. It is unconfirmed: its
  program finder (pedalheads.com/en/camp) shows no upcoming Massachusetts programs, and its
  registration dates page still holds 2026 ("Summer registration · Opens: Mar 10 ·
  Programs Bike · Camps run Jun 22 to Aug 28"; the page data dates them 2026-03-10,
  2026-06-22 and 2026-08-28, a Tuesday, a Monday and a Friday). The finder lists six
  Massachusetts towns: Belmont, Cambridge, Lexington, Medford, Newton and Wellesley. Its
  bike levels say "age 4 or older by the end of the calendar year" for levels 1–3 and
  "turning 6 by the end of the calendar year" for 4–6, and the site says bike camps are
  for kids 2–12, so the card says 4–12. No prices are posted for 2027, so the card says to
  check the site. Phone: 1-888-886-6464.
- **"Is a camp missing?" is at the top now**, as a button beside School calendar in the
  red band under the header. Before, phones only had it at the very bottom of the page,
  below every camp; computers also had a link next to "Showing 64 of 64", which is gone.
  The footer link stays. In the Chinese view it reads 是否有营地缺失？.
- **Translation trap, again:** "2027 sites not posted yet" came out as 2027 个营地 (2,027
  camps). It now says "The 2027 locations are not posted yet". "The length of the day"
  came out as riding time; the price line now says "full day or part of the day".

## 2026-12-04 — Boylston Chess Foundation summer clinics added

- **Boylston Chess Foundation Summer Clinics** is on the list, confirmed, with registration
  open. Kristin sent the link (boylstonchess.org/clinics). The page says "July Scholastic
  Summer Clinic: July 12 - July 16, 9:00am - 4:00pm" and "August Scholastic Summer Clinic:
  August 9 - August 13", and each event page gives the year: "Monday, July 12, 2027" and
  "Monday, August 9, 2027". Both weeks run Monday to Friday. Prices: "Full Day: $625 per
  week · Half Day: $350 per week · Single Day: $125". Ages: "students from age 7 up to high
  school". Each week's "Register Online Now" form is live. It is at 35 Kingston St, Unit 1,
  near Downtown Crossing, so it sits under Chinatown & Downtown.
- **Translation trap:** an English-kept name inside a sentence broke the Chinese twice.
  "...run by the Boylston Chess Foundation. Beginners..." merged the two sentences, and
  "Downtown Crossing" kept in English cut its sentence in half however it was placed. The
  description now says "run by a chess club that started in 1919" (the club's own header
  says 1919), and the station name is left to translate (市中心十字路口站).

## 2026-12-07 — Weekly check

Swept 66 camps: 1 dead link, 4 unreadable, 1 confirmed camp with new dates on its page,
13 with a signal. The BPS calendar is unchanged. No camp gained 2027 dates or a
registration date this week.

### Changed (notes only; no dates)
- **Kwong Kow Chinese School**: the summer page no longer shows the 2026 program. It now
  says only "Summer Program 2027 Coming Soon!". The note said the 2026 program was still
  listed; it now says the 2027 program is coming soon.
- **Crossroads – Camp Wing**: the page says "Registration for Summer 2027 will open in the
  New Year! More information will become available soon!" It gives no date, so
  registration stays unknown. The note now says this, and that the page still shows
  "Summer 2026 Dates".

### Dead link: needs a person
- **Community Music Center of Boston – SummerARTS & Music**: cmcb.org/programs/summerarts-music/
  returns 404. The site's own menu still links to that address, and its page list and
  program list have no other summer page. The link is left as it is. Someone should ask
  CMCB (registration@cmcb.org, 617-482-7494 ext 54) where the summer program page is now.

### Checked, nothing changed
- **Experience Camps**: the new dates on the page ("Georgia | August 1-6, 2027",
  "Texas | August 9-14, 2027", California, Maryland, Pennsylvania, Colorado, Michigan,
  Connecticut) are other states. "Maine (Boys) | August 23-28, 2027" and "Maine (Girls) |
  August 23-28, 2027" match the card.
- **Boston Ballet School**: the program pages and the sign-up portal (all three studios)
  show the same dates and prices as the card: Preparatory Workshop "Session 1: June
  28–July 8", "Session 2: July 12–22", "August 2–12"; Foundations Workshop "Program runs
  August 2–12"; "Class Price: $1,276.00" for every workshop and "$182" for the Saturday
  classes.
- **Pedalheads**: the registration dates page still holds 2026 (Massachusetts "Opens:
  Mar 10 … Camps run Jun 22 to Aug 28", with page data dated 2026-03-10 and 2026-06-22).
- **Wheelock Family Theatre**: the Summer Classes page still says "check back
  mid-December 2026", and the classes list has no Summer 2027 entry. Expected; the camp
  said December 14.
- **Offers**: UNLMTD Soccer's ends Dec 31, 2026 and Boston Ballet's ends Feb 28, 2027.
  Both are still current.

### Promising, but too unclear to act on
- **Acera**: "June 22 – July 17 … July 27 – August 21" has no year. June 22 is a Monday
  in 2026 and a Tuesday in 2027, so these are the 2026 dates.
- **Community Boat Building**: shows the 2026 camp weeks ("Session #1 (July 6-10)", a
  Monday to Friday in 2026) and "Registration will open on Sunday 2/1/2025", an old date.
- **Boston Explorers**: "Our 2027 sessions will be posted soon."
- **LINX**: "Registration is open for 2027!" (already on the card). No camp dates yet.
- **Northeastern Math Masters**: "Math Masters will be coming soon in 2027."
- **Boston Children's Chorus, Piers Park**: 2027 appears only in "2026-2027 Season",
  "MLK 2027 Promo Video" and an adult "Kayak Pass … for the 2027 season".
- **Rock Spot**: the booking calendar runs through 2027, but shows "No events available".
- **Boston Children's Museum, Steve & Kate's**: "Registration closed for summer 2026" and
  a generic "Register now". No 2027 signal.

### Could not be read this week (links left as they are)
BPS 5th Quarter Summer (403), Charles River School (403), New England Base Camp (503),
Tenacity (no reply). Charles River, New England Base Camp and Tenacity were also
unreadable on Nov 30.
