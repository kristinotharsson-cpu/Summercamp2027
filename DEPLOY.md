# Publishing the camp page

The page lives at **https://jqessummercamp2027.netlify.app/**

## Publish
From the project folder:

    python3 -I build/build_page.py
    netlify deploy --prod --dir deploy-folder --site 56719471-7cfa-4b45-946b-8ea8ed1278d2

The Monday job (`build/weekly_update.sh`) does the same thing by itself whenever a
camp record changes.

## Always publish the whole `deploy-folder`
A Netlify deploy **replaces the site with exactly what it is given**. Anything left
out disappears. The folder holds:

| File | What it is |
|---|---|
| `index.html` | the camp list. This is the site's front door |
| `summercamp2027.html` | the same page, at the address already sent out in emails |
| `summercamp2026.html` | last summer's page, kept as an archive |
| `og-summer-camps-2027.jpg` | the picture WhatsApp and iMessage show with the link |
| `apple-touch-icon.png` | the home-screen icon |

`build_page.py` rewrites the first two on every build. Do not edit them by hand.

## The front door has to be the camp list
The SCC Google Site (`sites.google.com/view/jqes-school-community-council`) has a
**Summer Camps 2027** link in its menu. It points at the bare site address, with no
page name. So `index.html` must be the camp list.

On Nov 29, 2026 the folder was published with the old council home page as
`index.html`. For about 12 hours the official link opened a page that never
mentioned camps. After any publish, open the bare address and check that it shows
camps.

## Next year
When the 2028 page gets its own site or file name, that Google Site link has to be
changed by hand: Google Sites → the menu item → change the URL. Until it is, families
land on the old page.

## What updates by itself
The page works out its countdowns in the visitor's browser each time it loads:
"Registration opens Tue, Dec 8, 2026 · in 8 days" counts down, turns orange inside 30
days, and says "Registration should be open now" once the date passes.

What does **not** update by itself is the research: whether a camp has posted its
dates or opened registration. The Monday job re-checks every camp's website. If the
oldest check is more than 45 days old, the header shows a yellow warning telling
families to check with the camp.

## Not on this Netlify login
`jqesscc.netlify.app` (the older council home page and the 2026 camp page) belongs to
a different Netlify account. `netlify deploy` from this Mac cannot reach it.
