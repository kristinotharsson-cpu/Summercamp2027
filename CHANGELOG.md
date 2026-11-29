# Changelog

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
