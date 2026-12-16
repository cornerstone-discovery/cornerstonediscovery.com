# Home hero A/B test

The home page carries six heroes and shows each visitor one of them.

| Variant | What it is | Preview |
| --- | --- | --- |
| **a** | The original: the theme's glowing-squares photo, the old headline centred, one button, the green award ribbon and badge across the bottom of the hero, the brag line under it. No Awards & Recognition section (the ribbon carries the award). | `/?hero=a` |
| **b** | "Index": the light one. A solid navy header over a white field set like an annual report: "From the first device to the final exhibit." in two weights on the left, the four services as a numbered, ruled index on the right, and four facts (#1 Best of 2025, founded 2005, court-tested examiners, two offices) along the foot. No photograph. The service cards under the hero are hidden in B because the index replaces them. | `/?hero=b` |
| **c** | "Courtroom", in the brand guide's colours only (CD_BrandGuide.pdf p. 6). The courtroom photograph (`assets/i/trialsupportbg`) full bleed with the gavel left clear and a navy-to-clear shade only behind the type; the award as a turquoise caps label over a white all-caps headline, a Roboto Condensed Light intro, and the four services in a white panel along the foot of the photo (navy caps, lime, turquoise, cool and slate markers). On tablets and phones: photo band, navy headline band, then white. The service cards under the hero are hidden in C because the panel replaces them. | `/?hero=c` |
| **d** | "On the Bench": a hard split. "We find the evidence. You try the case." in two weights on a solid navy panel, with the button, the phone number, and the award as a small badge and credit; beside it the hard-drive exam photograph (`uploads/2021/04/shutterstock_1508063492`) in its own colours, no tint and no overlay, running to the right edge of the window. On tablets and phones the photograph is a band under the copy. | `/?hero=d` |
| **e** | "The Team": the one about people. A solid navy header over a pale mist field, "The people behind your evidence.", and the staff portraits from `_data/team.yml` as one strip across the full width of the window, in roster order, each linking to that person's profile or their bio on About Us. The portraits are the existing black-and-white banners cropped to the face by CSS; none is re-encoded. Two rows of six on tablets and phones. | `/?hero=e` |
| **f** | "In Their Words": a client's sentence is the headline. "I won't consider going to trial without Cornerstone Discovery on my team." (Joe H. Tucker, from `_data/testimonials.yml`) in Roboto Slab between two turquoise hairlines, as the site's pull quotes are set, on a deep navy field with the Best of 2025 badge at full size beside it. No photograph. | `/?hero=f` |

## How it works

* A's text is `hero.a` in the front matter of `index.html` and its markup is in `_layouts/home.html` (styles under
  "home hero A/B test" in `_sass/_site.scss`). B to F are `_includes/home-hero/b.html` to `f.html`, each styled in its
  own `_sass/_hero-<letter>.scss`, where every rule is scoped to its variant with `html[data-hero="…"]`. Assets that
  belong to one variant live in `assets/hero/<letter>/`.
* The December 14 B, C, and D (Evidence Report, In the Lab, Daylight) were retired on December 16; they are in git
  history at commit 0d558ff.
* On the live site, a script in the `<head>` (`_includes/head.html`, home page only) picks a variant at random on a visitor's
  first visit, remembers it in `localStorage` (`csd-hero`), and sets `html[data-hero]` before the page paints, so
  there is no flash of another variant. Without JavaScript, visitors get **a**.
* `?hero=a` (to f) shows a variant on the live site without remembering or reporting it.
* **Preview and local builds are not random.** They show a **Hero: A B C D E F** switcher in the bottom-right corner
  (`_includes/hero-switcher.html`), open on A, remember the last pick, and keep it in the URL (`?hero=c`) so a
  link to one variant can be shared. The switcher is never built for the real domain.
* The page's `<h1>` is the first heading of the copy further down, the same for every variant; the hero
  headlines are `<div class="h1">`.

## What is reported to GA4

Analytics load only on the real domain, so nothing is recorded on the github.io preview or locally.

* **User property `hero_variant`** (`a`-`f`), set on every page once a visitor has a variant. This is what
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

Keep the winner (its include, or A's block and front matter), delete the other five, their `_sass/_hero-<letter>.scss`
partials and `assets/hero/<letter>/` folders, the `.hv` rules, the `<head>` scripts, `_includes/hero-switcher.html`, the `hero_variant` lines in `_includes/analytics-head.html` and
`assets/js/site.js`, and this file.
