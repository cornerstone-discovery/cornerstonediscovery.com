# Contact-form worker

The only dynamic piece of cornerstonediscovery.com. A Cloudflare Worker that takes the contact form POST,
verifies Cloudflare Turnstile server-side, and emails the inquiry to **info@cornerstonediscovery.com** through
Mailgun (Reply-To = the sender). It stores nothing. Same job as the old `web/simple-submit.php`.

## Where the keys go

| Value | Public? | Lives in |
|---|---|---|
| Turnstile **site** key | yes | `_config.yml` → `contact_form.turnstile_site_key` |
| Worker URL | yes | `_config.yml` → `contact_form.endpoint` |
| Turnstile **secret** key | **no** | `form-worker/secrets.json` → pushed to Cloudflare |
| Mailgun sending API key | **no** | `form-worker/secrets.json` → pushed to Cloudflare |
| To/From address, Mailgun domain, allowed origins | yes | `form-worker/wrangler.toml` `[vars]` |

`secrets.json` is git-ignored. Never commit it — the old site's Mailgun password and reCAPTCHA secret were
committed and must be treated as burned.

## First deploy

Needs Node 20+ and a login to the Cloudflare account that hosts cornerstonediscovery.com.

First create the Turnstile widget: Cloudflare dashboard → **Turnstile** → **Add widget**. Name it (e.g.
"Website forms"), add the hostnames `cornerstonediscovery.com`, `cornerstone-discovery.github.io` (preview) and
`localhost`, and pick widget mode **Managed**. It shows a **site key** (public, goes in `_config.yml`) and a
**secret key** (goes in `secrets.json`).

```bash
cd form-worker
npm install
npm run login            # opens a browser to authorize wrangler
cp secrets.example.json secrets.json   # then paste the real values in
npm run deploy           # prints https://cornerstone-contact.<account>.workers.dev
npm run secrets          # uploads secrets.json to the worker
```

Then in `_config.yml`:

```yaml
contact_form:
  endpoint: https://cornerstone-contact.<account>.workers.dev
  turnstile_site_key: <site key>
```

Push that, wait for the Pages build, then send a test inquiry from the preview site and check it reaches info@.
To rehearse without sending mail, set `DRY_RUN = "true"` in `wrangler.toml`, deploy, and watch `npm run tail`.

**After the DNS cut-over** uncomment the `routes` block in `wrangler.toml`, `npm run deploy` again, and set
`contact_form.endpoint: /api/contact` — the form then posts same-origin.

## Mailgun

Old site used the `mg.cornerstonediscovery.com` Mailgun domain. Create a new **sending API key** for it
(Mailgun → Sending → Domain settings → Sending API keys) and delete the old SMTP credential. If the account is
in Mailgun's EU region set `MAILGUN_REGION = "eu"`. `MAIL_FROM` must be an address on the Mailgun domain.

## Local testing

```bash
npm test        # unit tests (Turnstile, honeypot, validation, CORS, Mailgun errors)
npm run dev     # http://localhost:8787 in DRY_RUN mode: prints the email instead of sending
```

`npm run dev` uses Cloudflare's public Turnstile *test* secret (always passes). Build the site against it with
`contact_form.endpoint: http://localhost:8787` and the test site key `1x00000000000000000000AA` as
`contact_form.turnstile_site_key` in a local config override (`bundle exec jekyll serve --config _config.yml,_config.local.yml`).

`npm run tail` streams the live worker's logs (Mailgun failures are logged there).

## Spam handling

Cloudflare Turnstile (usually invisible to real visitors: no checkbox puzzle), a hidden honeypot field, origin
allow-list, field length limits and header-injection checks. Turnstile needs JavaScript, so a visitor with
scripts off is sent back to the contact page with a message asking them to call or email. If spam still gets through, add a Cloudflare rate-limiting rule on the worker route.
