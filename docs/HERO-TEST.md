# Home hero A/B test

The home page carries six heroes and shows each visitor one of them.

| Variant | What it is | Preview |
| --- | --- | --- |
| **a** | The original: the theme's glowing-squares photo, the old headline centred, one button, the green award ribbon and badge across the bottom of the hero, the brag line under it. No Awards & Recognition section (the ribbon carries the award). | `/?hero=a` |
| **b** | "Index": the interior page header on the home page, value for value (`.interior-header`): the home photograph with the dot screen in the 190/220/240px band behind the nav, then on white "From the first device to the **final exhibit.**" in the interior headline style (light navy caps, lime bold emphasis, rule with the lime accent). Below: a bold caps subhead, the intro, the lime button and phone, the four services in the "Additional Services" card look (pale panel, corner pattern, icon, slate light title), and the About page's "At a Glance" panel on the right. The service cards under the hero are hidden in B because the hero lists them. | `/?hero=b` |
| **c** | "Courtroom": hero A's own treatment (photo under the theme's dot screen, white type with the theme's hard shadow, no added colour fields or gradients) with the courtroom photograph the Trial Support page uses (`assets/i/trialsupportbg`). The award line in turquoise caps, "Built for the day it goes **to trial.**" with the key words in lime bold, the intro, a lime Contact button and a turquoise Trial Support button. The site's service cards run underneath, as with A. | `/?hero=c` |
| **d** | "On the Bench": a hard split. "We find the evidence. You try the case." in navy and slate caps on a white panel, with the lime button, the phone number, and the award as a small badge and credit; beside it the hard-drive exam photograph (`uploads/2021/04/shutterstock_1508063492`) in its own colours, no tint and no overlay, running to the right edge of the window. Solid navy header band. On tablets and phones the photograph is a band under the copy. | `/?hero=d` |
| **e** | "The Data Within the Data": the one built on the logo. "We find the data within the data." (what the Brand Guide says the logo's folded corner stands for) on white, beside the circuit-board photograph (`uploads/2021/02/digitalforensicsbg`, untouched) running to the right edge of the window. The photograph's edge breaks into white, lime, turquoise and cool squares toward the headline, as the logo's corner does. The squares are a CSS grid drawn from two short pattern strings at the top of `_includes/home-hero/e.html`. On tablets and phones the photograph is a band under the copy and its top edge breaks up instead. | `/?hero=e` |
| **f** | "The Trace": the typographic one with a photograph. "Every device leaves a trace." across the top of a white field at full size; under it a narrow column (services line, two sentences, button, phone) beside a wide black-and-white photograph of a lifted fingerprint (`uploads/2021/02/immo-wegmann-5PqBCWUtYbo-unsplash-1568x1039-1.jpg`, the original file, already on the blog) that runs off the right edge of the window. On tablets and phones the photograph is a band under the copy. | `/?hero=f` |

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
