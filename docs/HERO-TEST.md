# Home hero A/B test

The home page carries four heroes and shows each visitor one of them.

| Variant | What it is | Preview |
| --- | --- | --- |
| **a** | The original: old headline, one button, the award ribbon and badge across the bottom of the hero, the brag line under it. No Awards & Recognition section (the ribbon carries the award). | `/?hero=a` |
| **b** | Single-source headline, lead line, two buttons, a one-line award link. | `/?hero=b` |
| **c** | Award-forward: headline, lead, and buttons on the left, the badge on the right. | `/?hero=c` |
| **d** | "Find the Evidence. Manage It. Present It in Court.", one button, the four services as tabs along the bottom. | `/?hero=d` |

## How it works

* The text for each variant is `hero.a` to `hero.d` in the front matter of `index.html`; the markup is in
  `_layouts/home.html`; the styles are under "home hero A/B test" in `_sass/_site.scss`.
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

Keep the winner's block in `_layouts/home.html` and its text in `index.html`, delete the other three, the
`.hv` rules, the `<head>` scripts, `_includes/hero-switcher.html`, the `hero_variant` lines in `_includes/analytics-head.html` and
`assets/js/site.js`, and this file.
