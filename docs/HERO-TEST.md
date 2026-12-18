# Home hero A/B test

The home page carries eleven heroes and shows each visitor one of them.

| Variant | What it is | Preview |
| --- | --- | --- |
| **a** | The original: the theme's glowing-squares photo, the old headline centred, one button, the green award ribbon and badge across the bottom of the hero, the brag line under it. No Awards & Recognition section (the ribbon carries the award). | `/?hero=a` |
| **b** | "Index": the interior page header on the home page, value for value (`.interior-header`): the home photograph with the dot screen in the 190/220/240px band behind the nav, then on white "From the first device to the **final exhibit.**" in the interior headline style (light navy caps, lime bold emphasis, rule with the lime accent). Below: a bold caps subhead, the intro, the lime button and phone, the four services in the "Additional Services" card look (pale panel, corner pattern, icon, slate light title), and the About page's "At a Glance" panel on the right. The service cards under the hero are hidden in B because the hero lists them. | `/?hero=b` |
| **c** | "Courtroom": hero A's own treatment (photo under the theme's dot screen, white type with the theme's hard shadow, no added colour fields or gradients) with the courtroom photograph the Trial Support page uses (`assets/i/trialsupportbg`). The award line in turquoise caps, "Built for the day it goes **to trial.**" with the key words in lime bold, the intro, a lime Contact button and a turquoise Trial Support button. The site's service cards run underneath, as with A. | `/?hero=c` |
| **d** | "On the Bench": hero A's own header with a different photograph. The theme's photo header, dot screen, nav and top bar untouched; "We find the evidence. You try the case." in the theme's white `.homeheadline` type on the left, the lime button under it, and the hard-drive exam photograph (`uploads/2021/04/shutterstock_1508063492`) behind, drive on the right. The only addition is a shade on the left in the colour the theme already uses behind the nav, so the headline reads. | `/?hero=d` |
| **e** | "The Data Within the Data": the home page in the interior pages' format. The photo band with the dot screen holding the nav (the Digital Forensics header photograph, `uploads/2021/02/digitalforensicsbg`), then "We find the data **within the data**" on white in the interior headline style (light, key words bold lime, hairline rule with the lime accent), a bold h2 line, one sentence, and the lime button. The CSS repeats `.interior-header` value for value. | `/?hero=e` |
| **f** | "The Trace": hero A's own layout with a different photograph. The theme's photo header, dot screen, nav and top bar untouched; "Every device leaves a trace." centred in the theme's white `.homeheadline` type, the lime button, and the lifted-fingerprint photograph (`uploads/2021/02/immo-wegmann-5PqBCWUtYbo-unsplash-1568x1039-1.jpg`, the original file, already on the blog) behind. Under the hero, the pale `.component` panel hero A uses for its brag line carries F's two sentences (it is in `_layouts/home.html`, `.hv-f`). | `/?hero=f` |
| **g** | "At a Glance": phone first, laid out like a weather app. Hero A's photo header, dot screen, nav and top bar untouched. At the top, where the temperature would be, a giant thin "#1" with "In Digital Forensics" in lime bold caps and "The Legal Intelligencer, Best of 2025" under a hairline; above it a "location" line (Philadelphia; PA, NJ, NY, DE, nationwide). Then one line of what we do, two thumb-sized buttons (lime Call, turquoise Send a Message), and the four services as a row of quick links split by hairlines, like the next few hours (on screens 992px and wider they stand in a column on the right with a short line each, like the ten-day list). Under the hero, the pale `.component` panel holds four detail tiles (Founded, Also Ranked, Offices, Testimony), pulled up over the bottom of the photo the way hero A's ribbon overlaps it (`_layouts/home.html`, `.hv-g`). | `/?hero=g` |
| **h** | "Evidence Tag": no photograph. Near-black navy with a faint turquoise blueprint grid; the dot screen is off. "Logged. Examined. **Ready to testify.**" in condensed caps beside a white chain-of-custody tag drawn in CSS (grommet and lime string, navy EVIDENCE band, Case / Item / Examined by / Status fields in Roboto Slab, Criminal and Civil ticked, a perforated stub, and a lime "#1 Digital Forensics" stamp that lands on load). On phones the tag becomes a compact strip under the headline so the Call and Contact buttons stay above the fold. | `/?hero=h` |
| **i** | "Recovery Scan": a forensic tool's screen. Black under a navy wash with a faint turquoise hex dump (real JPEG, ZIP, PDF, and Office file signatures picked out in lime); a scan line sweeps once while "> recovering deleted evidence" fills a lime progress bar to "100% recovered". "Deleted isn't **gone.**" in heavy white Roboto, then the four services as a console window of "[ OK ]" lines (a column on the right from 992px). Reduced motion shows the finished state. | `/?hero=i` |
| **j** | "Find. Preserve. Prove.": a typographic poster, no photograph. Flat lime under a navy nav band, with FIND. / PRESERVE. / PROVE. in giant navy condensed caps (PRESERVE. outlined), each sized to nearly fill a phone's width. One line, navy Call and white Contact buttons, and a navy ticker along the bottom listing the awards, services, and offices (still under reduced motion). | `/?hero=j` |
| **k** | "Bento": app-style rounded tiles on a pale background under a navy nav band. A navy headline tile ("Evidence, **handled.**", Call and Contact pills), a lime "#1 Digital Forensics" tile, and four service tiles with each service page's own header photograph under a navy gradient. On phones the headline and #1 tiles stack first and the services become a horizontal swipe row with scroll-snap. | `/?hero=k` |

## How it works

* A's text is `hero.a` in the front matter of `index.html` and its markup is in `_layouts/home.html` (styles under
  "home hero A/B test" in `_sass/_site.scss`). B to K are `_includes/home-hero/b.html` to `k.html`, each styled in its
  own `_sass/_hero-<letter>.scss`, where every rule is scoped to its variant with `html[data-hero="…"]`. Assets that
  belong to one variant live in `assets/hero/<letter>/`.
* The December 14 B, C, and D (Evidence Report, In the Lab, Daylight) were retired on December 16; they are in git
  history at commit 0d558ff.
* On the live site, a script in the `<head>` (`_includes/head.html`, home page only) picks a variant at random on a visitor's
  first visit, remembers it in `localStorage` (`csd-hero`), and sets `html[data-hero]` before the page paints, so
  there is no flash of another variant. Without JavaScript, visitors get **a**.
* `?hero=a` (to k) shows a variant on the live site without remembering or reporting it.
* **Preview and local builds are not random.** They show a **Hero: A B C D E F G H I J K** switcher in the bottom-right corner
  (`_includes/hero-switcher.html`), open on A, remember the last pick, and keep it in the URL (`?hero=c`) so a
  link to one variant can be shared. The switcher is never built for the real domain.
* The page's `<h1>` is the first heading of the copy further down, the same for every variant; the hero
  headlines are `<div class="h1">`.

## What is reported to GA4

Analytics load only on the real domain, so nothing is recorded on the github.io preview or locally.

* **User property `hero_variant`** (`a`-`k`), set on every page once a visitor has a variant. This is what
  splits leads, calls, and everything else by variant.
* **Event `hero_view`** (parameter `hero_variant`) each time the home page is shown.
* **Event `hero_click`** (parameters `hero_variant`, `link_text`, `link_url`) for a click on a hero button,
  link, or tab.

## Reading the results

One-time setup in GA4: **Admin > Data display > Custom definitions > Create custom dimension**, scope
**User**, name "Hero variant", user property `hero_variant`. GA4 only fills a custom dimension from the day it
is created, so do this at launch.

Then **Explore > Free form**: rows = Hero variant; values = Total users, Key events (or Event count filtered to
`generate_lead`, `click_to_call`, `click_to_email`). Leads divided by users is each variant's conversion rate.
Give it enough traffic before calling it: a few hundred users per variant at the least.

## Ending the test

Keep the winner (its include, or A's block and front matter), delete the others, their `_sass/_hero-<letter>.scss`
partials and `assets/hero/<letter>/` folders, the `.hv` rules, the `<head>` scripts, `_includes/hero-switcher.html`, the `hero_variant` lines in `_includes/analytics-head.html` and
`assets/js/site.js`, and this file.
