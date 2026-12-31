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

## 2026-12-07 — Wheelock Family Theatre gives its registration date

Wheelock sent its families a "Summer Classes!" email on Dec 7, 2026. Its website does not
show these dates yet, so the email is the source.

### Changed
- **Wheelock Family Theatre Camp**: registration now shows as opening **Wed, Jan 20, 2027
  at noon** (`regStatus` "opens", `regDate` 2027-01-20), so the card gets a countdown and a
  calendar reminder, and the camp now appears under "has a sign-up date". The email: "Summer
  2027 class registration will officially open on Wednesday, January 20, 2027", and "before
  summer class registration opens on January 20th at 12 pm noon, ET".
- The tuition assistance line now gives the **priority deadline, Mon, Jan 4, 2027**. The
  email: "applications submitted on or before this date will receive priority
  consideration", and the goal is to tell those families before registration opens.
- The note now says the camp will post a **tentative** class calendar on Mon, Dec 14, 2026,
  with show titles and dates, and that registration does not open that day. Dates and
  `status` are unchanged (no dates yet; still "tbc").
- All three weekdays checked against 2027: Dec 14, 2026 is a Monday, Jan 4, 2027 a Monday,
  Jan 20, 2027 a Wednesday.
- `build/weekly_prompt.md`: the Wheelock paragraph now holds all three dates, says to keep
  Dec 14's dates marked "Tentative" and the camp "tbc" until Jan 20, and says to change the
  tuition sentence after the Jan 4 deadline passes.

### Chinese
Two first drafts broke in Google Translate. "Families who apply by then" became 届时申请
("apply at that time"); it now says "on or before January 4" (在 1 月 4 日或之前). "The
camp will post" became 该训练营 (a training camp); it now says "The summer camp will post"
(夏令营).
- The status line on every card said "The camp has posted its 2027 dates." or "The camp
  has not posted 2027 dates yet." In Chinese "The camp" came out as 该训练营, a training
  camp, on all 66 cards. Both now start "The summer camp" (夏令营). Added both to the
  table in `build/README.md`.

## 2026-12-07 — Hale Day Camp is no longer a Family Favorite

- **Hale Day Camp (Westwood)**: Kristin asked to take it off the JQES Family Favorites.
  `favorite` is now false, and its `favoriteNote` is gone with it. That note said Hale's
  buses don't stop in Chinatown or downtown and asked families to email the parent council
  if they wanted a school pickup (it needed 10 JQES kids). The card's own "Getting there"
  line still lists every Hale bus stop. Seven favorites remain.

## 2026-12-07 — Kwong Kow Chinese School is a Family Favorite

- **Kwong Kow Chinese School Summer Program**: Kristin asked to add it to the JQES Family
  Favorites. `favorite` is now true, with no favorite note. Eight favorites now.

## 2026-12-07 — Boston Ballet School is no longer a Family Favorite

- **Boston Ballet School Summer Camps**: Kristin asked to take it off the JQES Family
  Favorites. `favorite` is now false. It had no favorite note. Seven favorites now.

## 2026-12-07 — Boston Ballet: where and when each camp is; Minni Beacon Hill off Favorites

- **Boston Ballet School Summer Camps**: Kristin asked for the card to say where and when
  each camp is. The sign-up portal lists every class by studio, and all of it matched the
  card, so this is layout, not new facts. `dates` now has one line per program:
  - Jun 28–Jul 8 and Jul 12–22 in Brookline · Aug 2–12 in Boston, Brookline or Newton
    (the summary the closed card shows)
  - Ages 5–6, Preparatory Workshop: Jun 28–Jul 8 or Jul 12–22 in Brookline, or Aug 2–12
    in Boston or Newton
  - Ages 7–9, Foundations Workshop: Aug 2–12 in Brookline or Newton
  - Both summer camps run for two weeks, Mon–Thu, 9am–3pm ("Each workshop" came out as
    研讨会, a seminar, in Chinese)
- The Summer Sessions now say where and when, in the description: four Saturdays, June 26
  to July 17, in Boston or Brookline (portal: "Saturday, June 26-July 17", 45 minutes, by
  age). Ages 3 and 4 can also take four Tuesdays (June 29 to July 20) or four Thursdays
  (July 1 to July 22) in Boston, 4:15 to 5pm, or Monday to Thursday afternoons, August 2 to
  August 12, in Boston (3:15 to 4pm) or Newton (3:30 to 4:15pm). Every weekday checked
  against 2027. They stay out of `dates` so the week filter only shows the workshops.
- The lines are separated by a blank line, so on a phone each camp reads as its own block.
- `clipFor` (the short form on a closed card and in the print view) now turns a line break
  into " · ", so a field written one line per program does not run together there. The
  card details and the compare view already showed line breaks as new lines. Only Boston
  Ballet's `dates` and one `ref2026` use line breaks.
- **Minni Summer Program – Beacon Hill**: Kristin asked to take it off the JQES Family
  Favorites. `favorite` is now false. It had no favorite note. Minni × Urbanity Dance –
  South End is still a favorite. Six favorites now.

## 2026-12-07 — Cub Scout Day Camp: Pack 617's 2027 weeks

Kristin sent a photo of a Pack 617 slide, "Summer Is Coming!": "All Cubs (K-8 welcome):
Day Camp at Base Camp -Week of 8/9 -Week of 8/16 -Bus to/from JQES to camp in Milton", and
"Current AOLs: Overnight Camp at Wanocksett 7/4 week with Troop 617".

### Changed
- **New England Base Camp – Cub Scout Day Camp (JQES Pack 617 Bus)**: `dates` is now
  "Week of Aug 9 and week of Aug 16, 2027". The slide gives no year. Aug 9 and Aug 16 are
  Mondays in 2027 and Sundays in 2026 (last summer's camp ran Aug 10–14 and 17–21), and the
  slide is about the coming summer, so the dates are 2027. The camp's own website,
  newenglandbasecamp.org, was still in maintenance mode on Dec 7, 2026, so `status` stays
  "tbc": the closed card reads "Not confirmed for 2027: Week of Aug 9 and week of Aug 16,
  2027", and the week filter leaves the camp out until it is confirmed. The note says the
  weeks came from Pack 617.
- The description now says Pack 617 plans to run the bus from JQES to Milton again in 2027,
  for both weeks. Last summer's bus times are marked as 2026, in the description and in
  `hours`.
- Added: fifth graders in their last year of Cub Scouts (Arrow of Light) can go to
  overnight camp at Camp Wanocksett with the older Scouts of Troop 617 the week of July 4.
- Left as it was: the ages. The slide says "K-8 welcome"; the card says Cub Scouts K–5th
  grade. That needs Pack 617 to say what it means before the card changes.
- Left off: the slide's "NEEDED: Summer Camp Roster Manager" is a pack volunteer job.
- **Chinese.** Tested in the translated page itself. A kept English name only holds when it
  opens a sentence ("In 2027, Pack 617 plans…" is fine); in the middle or at the end it
  comes loose and lands in the next sentence. The card already had several of those, from
  before tonight: "Contact Victoria Chan at Pack 617" ran the name into the pack, "…run by
  the Spirit of Adventure Council" and "register with New England Base Camp, and fill out
  Pack 617's separate bus sign-up form" were scrambled, and "council" came out as 市政厅
  (city hall). Those sentences now say "the local Scout council", "the camp", "the pack"
  and "the Scout council"; the camp's and the pack's names are still in the card's title
  and contact line. "Troop 617" is left to translate: inside the sentence it comes out as
  617 童子军团, a Scout troop.
- Google translates the description as one block, so a sentence that reads right alone can
  change next to another. "In 2027, Pack 617 plans to run a school bus…" followed by "In
  2026 the bus left…" came out as "plans to run the bus again in 2026". Last summer's bus
  times now start "Last summer", and the whole paragraph was checked as one block.
- `build/weekly_prompt.md` says to confirm the weeks against the camp's site when it is back.

## 2026-12-08 — MFA: "Registration opens today at 10am"

- On the day a camp's registration opens, its card now says so in words: "Registration
  opens today", plus the time when the camp gives one. Before, the card showed the full
  date with a small "today" tag. Once the time has passed it says "Registration opened
  today at 10am" in green. This runs on each reader's own clock, so the card changes on
  its own; the next day it says "Registration should be open now", as before.
- New optional field `regTime` ("10am", "9:30am", "noon"). Set for the MFA (10am, from the
  catalogue on Nov 28), BB&N (noon, opens tomorrow) and Wheelock (noon, Jan 20). Left off
  Girl Scouts and Hill House, whose times are for one group only. The build stops if a
  `regTime` is written any other way.
- The "Remind me that day" calendar buttons no longer show on the day itself.
- The MFA's kids page still lists Summer 2027 as "On sale December 8"; its checked date is
  now Dec 8, 2026. The catalogue page refused automated reading, so the price and weeks
  were not rechecked.
- Chinese: the line reads 注册将于今天上午10点开始 (registration starts today at 10am); "opened
  today at 10am" comes out the same way.

## 2026-12-08 — Everwood Day Camp: its 2027 prices

- The card said "Check website for current 2027 rates" and gave only the Early Bird prices,
  which ended Sept 30, 2026. Everwood's Dates & Enrollment page (updated November 2026)
  now lists "2027 Pricing": "1 Session (2 Weeks) $1995 … 2 Sessions (4 Weeks) $3945 …
  3 Sessions (6 Weeks) $5710 … 4 Sessions (8 weeks) $7120 … Full Summer (9 weeks) $7640",
  with daily swim lessons included. The card now gives those five prices, so the closed card
  shows "$1,995 for one 2-week session" where it said "Ask the camp".
- The same page lists extended day: "AM Care: 7:15am-8:45am $105/Week", "PM Care:
  4:00pm-6:00pm $135/Week", "BOTH AM AND PM: $215/Week", and "Daily rates are not
  available." These are on the card as before camp / after camp, and `extendedDay` is now
  "Yes", so Everwood shows under the early drop-off or late pick-up filter.
- The Early Bird line is gone from the registration line. The deposit ($150 per week) and
  the April 1, 2027 balance date are unchanged.
- Not added: bus prices (the page shows them only as a picture), the Post Week price (not
  listed apart from the 9-week total), and the discounts page, which is still headed 2026.
- Chinese: "care" came out as 护理 (nursing care), and "early drop-off" and "late pick-up"
  came out as dropping off a rental car and picking someone up at the airport. "Before camp"
  and "after camp" read as 营前 and 营后.

## 2026-12-08 — The Robo Hub Summer Camp added

- **The Robo Hub Summer Camp** (86A Sherman St, Cambridge) is on the list, at Kristin's
  request. Its page, therobohub.com/summer-camp-2027/, says "Summer Camp 2027 Registration
  Now Open" and lists 29 one-week programs, all in Cambridge: a Pre-K camp for ages 3–5,
  then programs by the grade a child starts in September (1st; 2nd–3rd; 4th–6th; 4th–8th;
  8th–12th). The weeks run Jun 14–17 to Aug 30–Sep 3, 2027. Jun 14–17 and Jul 6–9 are four
  days; in 2027 Juneteenth is observed Friday, June 18, and July 4 on Monday, July 5. Every
  grade group from Pre-K to 8th–12th has a program every week.
- Full weeks cost $849–$1,259 (most programs for younger children are $895) and four-day
  weeks $679–$1,007. From the sign-up page for one program (Video Game Designers, Gr. 2–3,
  Jul 19–23): "9:00 am - 4:00 pm", lunch and snack "$100 / week", extended day "4:00 -
  5:30 PM" at "$55 / day", early drop-off "starting at 8:30 AM" at "$0 / day". The 10%
  deposit is not refundable; the rest is refundable before May 1, 2027; registration
  closes the Thursday before each program.
- Chinese: "Extended day, 4–5:30pm" came out as 4:30 to 5:30, and "early drop-off" as an
  airport or rental-car drop-off. The card says "Before camp, from 8:30am" and "After camp,
  4:00–5:30pm", and the hours line says children "can arrive at 8:30am at no extra cost".
- The before-camp time is in the hours line only. In the price line, written "free", it made
  the page count the camp as free (any "free" in `cost` does; `build/README.md` now says
  so). Written "$0", Google merged it with the next item into "before camp, 8:30am to
  5:30pm: free". "Every grade group has a program every week" came out as a different
  program every week, and some programs repeat; it now says "Every grade group can come
  any week of the summer". The price line, description and sign-up line were checked as
  blocks on the Chinese page.
- `build/weekly_prompt.md` says where each detail lives on its pages.

## 2026-12-08 — Community Boating Junior Program added

- **Community Boating Junior Program** (21 David G Mugar Way, on the Charles River) is on
  the list, at Kristin's request. Its junior welcome page says: "2027 Registration: Opens
  December 1st, 2026 at 12:00 pm EST", "Any child aged 10 – 17 who can swim 50 yards",
  "Generous sliding-scale from $1 – $550; all classes included in membership (monthly
  payment plans available prior to May 1)", "June 14 – August 20, 2027", "8:30AM – 3:00PM",
  and "2027 Class Enrollment: Opens December 7th, 2026". June 14, 2027 is a Monday and
  August 20, 2027 a Friday. The FAQ adds that children must "turn 10 before August 31", that
  there is no busing or parking, and that it is a four-minute walk from Charles/MGH on the
  Red Line. The classes page gives the beginner class as two weeks of mornings or
  afternoons, or one week of full days, and says CBI does not provide lunch.
- Categories: Sports, Nature and Community. The sliding scale puts it under "Free or
  financial aid".
- Not used: the FAQ's "Closed weekends and July 4th". July 4, 2027 is a Sunday, and the
  page does not say whether it closes Monday, July 5.
- Chinese: "all classes" came out as 所有舱位 (cabin classes, as on a plane), and "Junior
  Membership" as a beginner's membership. The card says "all lessons" and "a summer
  membership for your child". "(two lengths of a pool)" came out as two round trips, so the
  ages line now says "swim 50 yards without stopping", as the FAQ does. "No bus" came out
  as no public bus; it now says "no camp bus". "Sliding scale" stays in the price line: it
  is what puts the card under "Free or financial aid", and it reads as 阶梯式收费标准.
  Every field was checked as a block on the Chinese page.

## 2026-12-08 — Courageous Sailing added, with its 2027 dates

- **Courageous Sailing Summer Youth Program** (Pier 4, Charlestown Navy Yard, and the
  Jamaica Pond Boathouse) is on the list, at Kristin's request. Its sign-up page has a "2027
  Youth Program Courses and Dates" table: Step 1 (Sailing 101) in Charlestown Aug 2–6,
  Aug 9–13 and Aug 17–20; Steps 2–5 Jul 6–23 and Jul 27 – Aug 13; Jamaica Pond JP1, JP2 and
  JP3 Jul 6–16, Jul 19–30 and Aug 2–13; "no program" on July 5, July 26 and August 16. All
  three are Mondays in 2027 (Sundays in 2026), and every start and end date falls on a
  weekday in 2027, so the table is this coming summer's.
- Registration: "2027 Summer Youth Program lottery registration is open February 1st -
  15th", confirmation letters March 1; returning students, then their siblings, then new
  students. The card's sign-up date is Feb 1, 2027.
- Fees are the 2026 table, labeled as 2026 on the card. Scholarships and "no child will be
  turned away for financial reasons" put it under "Free or financial aid".
- Left off: Swim Sail Science, which is only for students at ten partner schools (JQES is
  not one; the description says so), and the Instructor-in-Training job program (ages 15+).
  Step 2 is "not available to the general public", so the dates line groups Steps 2–5 as
  for sailors who have taken classes there before or have experience.
- Not used: the swim distance (the sign-up page says 75 yards, the FAQ 25 yards), the FAQ's
  2026 lottery dates and income limits, and the course pages, which still show 2025 dates.
- Chinese: "returning students" came out as 回国 (back from abroad), "Steps 2–5" as walking
  steps, "no program" as no TV show, "extended day … stay until 5pm" as staying overnight,
  and "half-price scholarships for household incomes below $160,000" as a garble. The card
  says "past students", "levels 2 to 5", "no classes", "before and after camp" and
  "Families earning less than $160,000 a year can get a half-price scholarship".
  "…and JQES is not one of them" came out as "JQES does not include this item"; it now says
  "JQES is not a partner school". "Families get an email on March 1" read as only lottery
  winners hearing back; it now says every family gets an email saying if their child has
  a spot. The whole card was checked on the Chinese page.

## 2026-12-10 — Group planning sheet

A "📋 Group planning sheet" button now sits in the header strip, next to School calendar.
It opens Google's "make a copy" page for a view-only template in Kristin's Google Drive
(JQES Summer Camp Planning Sheet 2027), so each group gets its own copy. The template is
the Dec 9 planning-party sheet made generic: a Start here tab that explains it, Our summer
(one row per child, a camp dropdown for each week, and a "(tentative)" choice that turns the
box yellow), Who goes where (fills itself), and Camps (all 69 camps on this list as of
Dec 10, 2026, with only area, ages, hours and website, since dates and prices would go stale
in people's copies). It's built by `planning_sheet.py --generic` in the camp-planning-party folder
on her Desktop.

Google Translate rewrites links to stay inside the translation, and Google's sign-in page
breaks there, so in the Chinese view a click handler (`PLAN_SHEET` in 10-core.js,
99-init.js) opens the real docs.google.com address, the same way the EN switch leaves.
The button reads 小组计划表 in Chinese.

## 2026-12-10 — Boston String Academy

Added Boston String Academy Summer Camp at Kristin's request (70 camps now). It's a strings
camp for ages 4–18 at 33 Harrison Ave in Chinatown, run by a nonprofit music school. The
2027 weeks aren't posted, so the card is tbc and shows the 2026 details: two weeks, Aug 17–28,
9am–3pm, $300 for one week or $550 for both, plus a $50 registration fee. The link is the
academy's Join Us page, which the academy asked her to share and which holds its sign-up
forms. Its 2026 sign-up was a Google Form titled for 2026, and a Forms link would also need
the Chinese-view click handler. In the Chinese check, "BSA Music Center" came out as
"Boston College Music Center" and "middle and high school students" as "primary and
secondary students", so the address drops the center's name and the ages line says
"grades 6–12". The group planning sheet template got the camp too, in its A to Z place.

## 2026-12-10 — Little Panda: its 2027 summer camp

Kristin sent the camp's 2027 page (littlepandachildcare.com/enrollment_summercamp.shtml),
which is now the card's link. It says "June 28 to August 27, 2027 (9 weeks, Monday to
Friday; closed Monday, July 5)". June 28 and July 5, 2027 are Mondays and August 27, 2027
is a Friday, so the card lists the nine weeks (Jul 6–9 is four days). The card is now
confirmed, with registration open through the camp's interest form, which the page says
doesn't hold a spot.

- **Name:** the page calls it "2027 Little Panda Summer Camp", so the card now says Little
  Panda Summer Camp (it was Little Panda Mandarin Immersion Camp). The id is unchanged, so
  saved favorites still work.
- **Ages and hours changed from 2026:** ages 4–7 (was 4–8), 8am–5pm (was 8:30am–5:30pm).
- **Price:** $650/week if you sign up and pay the deposit by March 31, 2027, with no
  registration fee; $680/week from April 1, 2027, plus a $100 registration fee; $200 off for
  all nine weeks; a $300/week deposit that isn't refunded.
- **Where:** 322 Tremont Street, Boston, MA 02116, on the Chinatown and South End border,
  so it moves from "Location not listed" to Chinatown & Downtown. Contact 617-304-3201.
- **What they do:** the old description (martial arts, two four-week sessions) was from
  2026. The new one uses the 2027 activities list.

Chinese check: "It doesn't hold a spot" came out as "it has no place", and "No camp on
Monday, July 5" as "no camping". Both are reworded.

## 2026-12-14 — Weekly check (7:12am run)

Swept 70 camps: 1 dead link, 4 unreadable, 2 confirmed camps with dates on their page that
we don't store, 14 with a signal. The BPS calendar is unchanged. One camp gained its 2027
dates, and three registration lines were brought up to date.

### Changed
- **Boston Outdoor Preschool Network (BOPN)**: now confirmed. The page says "Summer 2027
  schedules are live! Dates and details for Summer 2027 by location" and lists "Week 1:
  June 28 - July 2 Week 2: July 6 - July 9* … Week 9: August 23 - August 27" at all three
  locations, plus "Week 10: August 30 - September 3" at Arnold Arboretum only. June 28,
  2027 is a Monday. Price is "$400/week" with the short week "prorated to $320" (the card
  said $420 from 2026). Ages are "2.9 through 7 years". The 2027 page lists only Arnold
  Arboretum, Pine Banks Park and Milton Eustis Estate, so Forbes House is out of the
  description, ages and price, and the note says it isn't on the 2027 page. The page gives
  no sign-up date ("Inquire NOW!"), so registration stays unknown.
- **MFA Summer Art Camp**: registration is open. The page says "Summer 2027 On sale now".
  The Dec 8 date and time are gone.
- **Summer at BB&N**: registration is open. The dates page says "December 9th :
  Registration opens at noon", and the How to Register page says "Select the Registration
  Button to Register at any time after Opening Day!" The card now says it opened Dec 9.
- **MIT All Sports Summer Day Camp**: the page now gives the time: "2027 Summer Camp
  registration OPENING MONDAY DECEMBER 14TH at 8:00 am!" The card says 8am. It stays
  "opens" today. Next week's run should set it to open.

### Dead link: needs a person (second week)
- **Community Music Center of Boston – SummerARTS & Music**: cmcb.org/programs/summerarts-music/
  still returns 404. The home page menu still links to it, and a search of the site's pages
  finds no other summer program page. The link is left as it is. Someone should ask CMCB
  (registration@cmcb.org, 617-482-7494 ext 54).

### Checked, nothing changed
- **Wheelock Family Theatre**: at 7:13am there was no calendar yet. The Summer Classes
  page now lists the same three dates as the camp's email: "December 14, 2026 – Summer
  2027 class schedule sneak peek", "January 4, 2027 – Priority Deadline for tuition
  assistance applications", "January 20, 2027 – Summer 2027 class registration opens at
  12pm noon ET". The classes list's Session filter has only Winter 2027 and Spring 2027.
  Neither page links to a calendar. The 7:30pm run will look again.
- **Experience Camps**: the dates we don't store ("Aug 1–6", "Aug 9–14" and others) are the
  camp's other states. Maine still matches the card.
- **Courageous Sailing**: the one date we don't store, "Swim Sail Science … July 6 -
  August 6", is for students at ten named partner schools only, and JQES isn't one of them.
  The fee table is still "2026 Youth Program Fees".
- **Boston Ballet School**: the program pages and the sign-up portal (all three studios)
  match the card: Preparatory Workshop Jun 28–Jul 8 and Jul 12–22 (Brookline) and Aug 2–12
  (Boston, Newton); Foundations Workshop Aug 2–12 (Brookline, Newton); "Class Price:
  $1,276.00"; Saturday classes $182. The portal also shows "Class Price: $361.00" for the
  Newton ages 3–4 class "Monday-Thursday, August 2-12, 3:30-4:15 pm". The Boston class
  gives no price, so the card's price line was left as it is.
- **Pedalheads**: the registration dates page still holds 2026 data (Massachusetts
  "Opens: Mar 10 … Camps run Jun 22 to Aug 28", ISO dates in 2026).
- **The Robo Hub**: Lexington and Brookline appear only in the page's filter.
- **Community Boating, Little Panda**: unchanged.
- **Offers**: UNLMTD Soccer's ends Dec 31, 2026, Little Panda's Mar 31, 2027 and Boston
  Ballet's Feb 28, 2027. All are still current.

### Promising, but too unclear to act on
- **Acera**: new dates this week, "Sessions: June 28 – July 23 … August 2 – August 27 …
  $1,000/4-week session", with no year. They fit 2027 (June 28, 2027 is a Monday), but they
  sit under the teen counselor-in-training (CIT) program. The page gives no dates for the
  children's weekly camps, and no year anywhere. Left as tbc. A person could ask Acera
  (enrichment@aceraschool.org) if the children's 2027 weeks are posted.
- **Boston Explorers**: "Our 2027 sessions will be posted soon."
- **Crossroads – Camp Wing**: "Registration for Summer 2027 will open in the New Year!"
  No date.
- **Kwong Kow**: "Summer Program 2027 Coming Soon!"
- **Northeastern Math Masters**: "Math Masters will be coming soon in 2027."
- **LINX**: "Registration is open for 2027!" (already on the card). No camp dates yet.
- **Boston Children's Chorus, Piers Park**: 2027 appears only in "2026-2027 Season", "MLK
  2027 Promo Video" and adult sailing and kayak passes "for the 2027 season".
- **Community Boat Building**: still the 2026 weeks and "Registration will open on Sunday
  2/1/2025".
- **Rock Spot, Boston Children's Museum, Steve & Kate's**: no 2027 signal ("Registration
  closed for summer 2026", a generic "Register now").

### Data note for a person
- **Summer at BB&N**: the camp's dates page gives week 8 as "08/08/27 08/13/27", and the
  card copies it ("Aug 8"). August 8, 2027 is a Sunday, so it is probably August 9–13.
  The card was not changed. Someone could check with the camp.

### Could not be read this week (links left as they are)
BPS 5th Quarter Summer (403), Charles River School (403), New England Base Camp (503),
Tenacity (no reply). Charles River School's card says registration opens tomorrow,
Dec 15, and nobody could confirm that this week. New England Base Camp is still in
maintenance, so the Cub Scout weeks can't be checked yet.

## Dec 17, 2026 — weekly check

The website sweep could not run: the sandbox proxy refused every camp site and the BPS calendar (HTTP 403 / 000). Nothing was verified on the web this week, so no website-based changes were made. The BPS calendar check also failed.

Changed (from an email, not a website):
- Boston String Academy Summer Camp: 2027 prices, ages, hours and scholarship deadline from the camp's email to the JQES School Community Council (Andrew Gretzinger, Operations Manager): "$600 for two weeks, $350 for one week, $56 registration fee, non refundable"; "Priority scholarship deadline by April 1"; "Registration: Coming soon in the next few days"; "Ages 4-18. No experience necessary"; "Camp Hours 9:00am - 3:00pm. Monday-Friday at 33 Harrison Ave". The email gave no camp dates, so `status` stays tbc and `regStatus` stays tbd. Bass: the camp only has faculty for violin, viola and cello and will say if advanced bass students can join.

Too ambiguous / not checked: all other camps (sites unreachable).

## Dec 30, 2026 — weekly check

The website sweep could not run: the sandbox proxy refused every camp site and the BPS calendar (HTTP 403 / 000). All 70 pages came back unreadable, so nothing was verified on the web this week. No camps were changed, and `camps2027.json` and `summercamp2027.html` were not touched. The BPS calendar check also failed.

Checked by hand: no offer has expired yet. UNLMTD Soccer's "through Dec 31, 2026" offer ends tomorrow, so remove it in the next run (Jan 6, 2027) if the sweep works then.

Too ambiguous / not checked: every camp (sites unreachable). Wheelock Family Theatre's tentative calendar and Charles River School's registration status could not be checked.

### Dec 30, 2026 — addition (from an email, not a website)
- Kwong Kow Chinese School Summer Program (KKCS): `regStatus` "opens", `regDate` 2027-01-11. Source: email from Boming Zhou to Kristin, Dec 22, 2026: "KKCS plans to open registration for our summer program on January 11th, 2027". The website could not be reached this week, so the date is not backed by the site. `status` stays tbc because the email gives no camp dates. Needs a person: confirm the date on kwongkowschool.org/summer or by phone (617-426-6716), and check for 2027 camp dates and the early bird deadline.

### Dec 30, 2026 — second run, after the network was opened

The sweep ran properly this time: 65 of 70 pages read, 16 with possible 2027 signals, 2 confirmed camps flagged as changed, 1 dead link. The BPS calendar check passed.

Changed:
- Camp Hale (United South End Settlements): `status` confirmed, new `dates` and `cost`. The page has a tab titled "2027 Dates" with a table: "All Gender Camp June 28 – July 9 · Boys Camp July 14 – July 30 · Girls Camp August 4 – August 20". Sliding scale table: "2-Week Session Rate $199.00 $449.00 $899.00 $1,599.00 $2,999.00 · All Gender Session Rate $199.82 $449.00 $899.39 $1,399.00 $2,240.00". Family Camp is no longer listed.
- Boston Children's Museum Summer Camp: `regStatus` opens, `regDate` 2027-01-20. "Registration opens January 20, 2027 Early Registration available for camp alumni families and Boston Children's Museum members will open January 19". No camp dates yet.
- French Library Summer in French: `regStatus` opens, `regDate` 2027-01-09. "Summer in French 2027 For Kids & Teens Begins on June 21 ... Enrollment for Summer in French opens on January 9th, 2027!" Only a start date is given, so `status` stays tbc and the start date is in the note.
- Wheelock Family Theatre Camp: tentative weeks added to `dates` ("Tentative: ..."), `status` stays tbc, note replaced. Source: the image "Wheelock Family Theatre Summer 2027 Schedule" on the summer classes page (wp-content/uploads/2026/12/summer-2027-program-planning-for-marketing-2-2.pdf.jpeg), which heads eight weeks "June 28 - July 2, 2027" through "August 16 - 20, 2027". The page text still lists "December 14, 2026 – Summer 2027 class schedule sneak peek" and "January 20, 2027 – Summer 2027 class registration opens at 12pm noon ET".
- Northeastern University – Math Masters: not running. "The Math Masters program is not being offered for Summer 2027. Please check back next year for more information about Summer 2028 offerings." `dates`, `registration` and `note` now say so. The card is still on the page.
- Girl Scouts Day Camp (Camp Cedar Hill): `registration` wording only. "Girl Scout summer camp registration opens at noon on January 11, 2027 for Girl Scouts with a membership as of December 31, 2026."
- Kwong Kow Chinese School: note only. The site says "Summer Program 2027 Coming Soon!" and gives no registration date, so January 11, 2027 still rests on the school's email.

Looked promising, left alone:
- Acera: "Sessions: June 28 – July 23 | Monday – Friday ... August 2 – August 27" with no year. The weekdays fit 2027, but these are the teen Counselor-in-Training dates, not the camp weeks.
- LINX: "Registration is open for 2027!" (already stored as open); no dates in the page text.
- Boston Explorers: "Our 2027 sessions will be posted soon."
- Crossroads Camp Wing: "Registration for Summer 2027 will open in the New Year!" No date.
- Community Boat Building: still 2026 ("Register (Opens 2/1/2026)").
- Boston Children's Chorus, Piers Park Sailing, PKL Boston, Rock Spot, Steve & Kate's: "2027" appears only in menus, season names, adult passes or an empty booking calendar.
- Experience Camps and Courageous Sailing (flagged as changed): the Maine dates are the same; the Courageous date not stored is Swim Sail Science, which is limited to named schools that do not include JQES. Courageous fees are still headed 2026.
- Pedalheads: the registration-dates page still carries 2026 ISO dates.

Dead link:
- Community Music Center of Boston – SummerARTS & Music: cmcb.org/programs/summerarts-music/ returns 404, and the center's own menu still points to it. No replacement page found, so the url is unchanged. Needs a person.

Could not be read (links left as they are): New England Base Camp (503), BPS 5th Quarter (403), Charles River School (403), Tenacity (no reply).

### Dec 30, 2026 — Math Masters removed
- Northeastern University – Math Masters taken off the page at Kristin's request. Its site says: "The Math Masters program is not being offered for Summer 2027. Please check back next year for more information about Summer 2028 offerings." The page now lists 69 camps. The record is in git history (and in `build/retired/live-summercamp2026.html`) if it returns for 2028.

### Dec 30, 2026 — Boston String Academy dates (from an email, not a website)
- Boston String Academy Summer Camp: `status` confirmed, `dates` "Week 1: Aug 16–20 · Week 2: Aug 23–27, 2027". Source: email from Andrew Gretzinger (Operations Manager) to Kristin, Dec 17, 2026: "See below for the confirmed dates for the BSA 2027 Summer Camp: Dates: August 16-27 (Monday- Friday)". Aug 16, 2027 is a Monday and Aug 27 a Friday. The email gives one two-week span; the split into two weeks follows the camp's "$350 for one week" price. The website (bostonstringacademy.org/join-us/) shows no 2027 camp dates or camp registration yet, so `regStatus` stays tbd.

## Dec 31, 2026 — camp added

- Added: Boys & Girls Clubs of Boston – Edgerley Family South Boston Club Summer Camp (230 West Sixth St, South Boston), at Kristin's request. Everything on the card is 2026 information, from the club's email to its families of Feb 25, 2026 ("Summer Camp 2026 Update", Jordan Gallen, Membership Manager), forwarded by a parent on Dec 30, 2026: "The Club is open for 7 weeks of summer starting July 6th- August 21st"; "children 6 years old entering the 1st grade in September 2026 ... to 12 years old"; "Summer Camp hours are 8:30am-3:30pm, There are no extended hours"; "Summer camp fee is $100 a week. You must sign up for a minimum of 3 consecutive week"; "We offer a sibling discount as well as income-based scholarship"; "On Monday, March 2nd, registration for summer camp will open to families whose children are current members and have attended at least 20 times"; non-members "can register starting on 4/1". `status` tbc, `regStatus` tbd, `dates` "2027 dates not yet posted". The club's page (bgcb.org/find-your-club/edgerley-family-south-boston-club/) says nothing about summer 2027 yet. Contact is the club's phone only; the staff member's own email address is not on the card. The page now lists 70 camps.
