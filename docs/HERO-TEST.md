# Home hero A/B test

The home page carries four heroes and shows each visitor one of them.

| Variant | What it is | Preview |
| --- | --- | --- |
| **a** | The original: the theme's glowing-squares photo, the old headline centred, one button, the green award ribbon and badge across the bottom of the hero, the brag line under it. No Awards & Recognition section (the ribbon carries the award). | `/?hero=a` |
| **b** | "Evidence Report": a deep navy field with a technical grid. "Evidence that holds up in court." on the left with certification chips; on the right an examiner's report card walks the chain of custody (Collect, Process, Review, Present) and the award is a lime seal stamped on its corner. A short scan, tick, and stamp sequence plays once. | `/?hero=b` |
| **c** | "In the Lab": a tall hero over a navy-duotone loop of our own chip-off footage. "From the chip to the courtroom." set large at the bottom left; the award is a slowly turning medallion; a strip closes the hero with a link to chip-off forensics and a Pause motion button. Phones and reduced motion get a still, no video. | `/?hero=c` |
| **d** | "Daylight": the only light hero. Navy nav bar, then "Every case needs a cornerstone." in navy on a white-to-mist field, with the logo's cornerstone and lime and turquoise pixel squares drawn at scale on the right and the award as a placard pinned to the stone. | `/?hero=d` |

## How it works

* A's text is `hero.a` in the front matter of `index.html` and its markup is in `_layouts/home.html` (styles under
  "home hero A/B test" in `_sass/_site.scss`). B, C, and D are `_includes/home-hero/b.html`, `c.html` (plus
  `c-media.html`, its footage layer), and `d.html`, styled in `_sass/_hero-test.scss`, where every rule is scoped to
  its variant with `html[data-hero="…"]`.
* C's footage is `assets/v/lab-loop.mp4` (950 KB) and `.webm` (660 KB), a 9-second grayscale cut of the chip-off
  video, with stills `assets/v/lab-poster.webp` and `lab-poster-phone.webp`. The video loads only on screens 768px
  and wider, only while C is showing, and never under reduced motion.
* On the live site, a script in the `<head>` (`_includes/head.html`, home page only) picks a variant at random on a visitor's
  first visit, remembers it in `localStorage` (`csd-hero`), and sets `html[data-hero]` before the page paints, so
  there is no flash of another variant. Without JavaScript, visitors get **b**.
* `?hero=a` (b, c, d) shows a variant on the live site without remembering or reporting it.
* **Preview and local builds are not random.** They show a **Hero: A B C D** switcher in the bottom-right corner
  (`_includes/hero-switcher.html`), open on A, remember the last pick, and keep it in the URL (`?hero=c`) so a
  link to one variant can be shared. The switcher is never built for the real domain.
* The page's `<h1>` is the first heading of the copy further down, the same for every variant; the hero
  headlines are `<div class="h1">`.

## What is reported to GA4

Analytics load only on the real domain, so nothing is recorded on the github.io preview or locally.

* **User property `hero_variant`** (`a`-`d`), set on every page once a visitor has a variant. This is what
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

Keep the winner (its include, or A's block and front matter), delete the other three and their styles in
`_sass/_hero-test.scss` (and C's files in `assets/v/` if C loses), the `.hv` rules, the `<head>` scripts, `_includes/hero-switcher.html`, the `hero_variant` lines in `_includes/analytics-head.html` and
`assets/js/site.js`, and this file.
