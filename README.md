# Surprise!! Gift Shop

Minimalist gifting platform for **Surprise!!** — gift combinations for birthdays and
special occasions, **starting in Ado and delivering nationwide across Nigeria**.
Customers anywhere pick a combo (or shuffle a random one) and order on WhatsApp;
a partner vendor near the recipient supplies and packages the gift locally, so
fresh items stay fresh. Ado is live now (first vendor: Licia Stores); other
cities open as founding vendors join, and each vendor page shows the areas that
vendor delivers to. Gifters can request their city on WhatsApp.

Live: https://usesurprise.cv (also https://surprise-gift-shop-six.vercel.app)

## Pages

- `index.html` — Home (photo-free): typographic hero, featured combos as text cards,
  text shuffle generator, vendor shop cards; does not load the photo bundle
- `landing.html` (also `/landing`) — animated landing page explaining the main goal of
  the platform (CSS/SVG/JS motion graphics, no photo bundle, reduced-motion safe)
- `combos.html` — all gift combinations
- `shuffle.html` (also `/shuffle`) — animated shuffle page: pick a surprise type
  (for her, for him, birthday, self-care, tech, travel, big love, sweet & simple),
  slot-machine photo cycling, confetti reveal, lock items and reshuffle the rest,
  order the exact mix on WhatsApp; ready-made combos listed below
- `shop.html` — catalogue with category filters and search
- `vendors.html` — vendor profile directory (profile cards, search, founding-vendor card)
- `vendor.html?slug=...` (also `/vendors/:slug`) — individual vendor profile page
  (cover, avatar, @handle, founding badge, stats, WhatsApp/share actions,
  Combos / Products / About tabs, sticky mini profile bar);
  Licia Stores lives at `/vendors/licia-stores` with all 44 product photos,
  44 products and 10 combos (old `/vendors/featured-vendor-test` redirects there)
- `how-it-works.html` — ordering, delivery, payment, FAQ
- `christmas.html` (`/christmas`) — Christmas Surprise Week campaign page
- `cards.html` (`/cards`) — intentional occasion cards: occasion, group,
  recipient name, feeling (warm/funny/proud/grateful/romantic), one shared
  memory line, editable words, keepsake download, sent/saved cards kept
- `send-christmas-card.html` (`/send-christmas-card`) — guided card creation:
  who, feeling, memory, editable words, design, exact preview, private
  link `/c/<slug>`; sender account keeps sent cards and opens
- `card-view.html` (`/c/:slug`) — recipient page: envelope, card, memory
  line, date/postmark, keepsake image, keep-on-phone, yearly reminder.
  Sender email is never shown here
- Card typography: Fraunces headlines, Newsreader inside/signature,
  DM Sans UI labels (card pages only; site headings stay Playfair)
- `supabase-card-memory.sql` — optional tone/memory_line columns. The API
  works before it runs by encoding the memory line and decoding on read
- `dashboard.html` — vendor dashboard. Duplicate product/combo names
  auto-save as "Name (2)", "Name (3)" instead of failing;
  `supabase-allow-duplicate-names.sql` optionally drops the old unique
  indexes so exact duplicates save as typed (not required)
- `admin.html` (`/admin`) — locked admin sign-in/sign-up + admin page, not linked
  publicly; includes a Card usage tab (cards created, views, unique senders,
  recent senders) once `supabase-shared-cards.sql` has been run once in the
  Supabase SQL Editor (project `surprise`)

Shared code: `assets/site.css`, `assets/app.js`, `assets/dashboard.js`.
Seed catalogue: `data/seed.js` + `data/images.js` (Licia Stores, 44 product photos).
Backend: Vercel serverless functions in `api/` backed by Supabase.

Colours: white `#FFFFFF`, warm off-white `#FAF7F5`, deep plum-ink `#2B1B2E`,
body `#57465C`, muted `#8D7C92`, rose `#C4577A`, deep rose `#A83E63`,
gold `#C9A24B`. Fonts: Playfair Display headings, DM Sans body.

## Test / demo mode (works right now, no setup)

Until the database env vars below are set, the dashboard runs in a clearly
labelled **local test mode**: data saves only in that browser (localStorage),
and the public pages show the Licia Stores seed catalogue plus any demo changes made
in the same browser.

Demo admin login (test mode only): `admin@surprise.test` / `surprise-admin`

Full test flow: sign up as a vendor at `/dashboard.html` → shop is pending →
log out → log in as demo admin at `/admin` → approve the vendor → log back in
as the vendor → add products and combos → they appear on the vendor's public
page in that browser.

## Switch on live multi-user mode (Supabase)

Do these steps once. Never paste secret values into chat or code.

1. Create a **separate Supabase project** for Surprise!! at supabase.com
   (do not reuse another product's project).
2. In Supabase, open **SQL Editor**, paste the whole `supabase-schema.sql`
   file from this repo, and run it.
3. In Supabase **Authentication → Providers**, keep Email enabled.
   For fastest testing you may turn **off** "Confirm email"; if you leave it
   on, vendors must click the confirmation link in their email before login.
4. In **Vercel → surprise-gift-shop project → Settings → Environment
   Variables**, add these variables (Production, and Preview if you want):
   - `SUPABASE_URL` — your Supabase project URL
   - `SUPABASE_SERVICE_ROLE_KEY` — the service role key from
     Supabase → Settings → API (server-only secret, never expose it)
   - `ADMIN_EMAILS` — comma-separated admin emails, e.g. your own email
5. **Redeploy** the Vercel project (Deployments → ⋯ → Redeploy), or push any
   commit to `main`.
6. Open `/admin` (usesurprise.cv/admin). The "Local test mode" notice should
   be gone. Use **Admin sign up** with the email you put in `ADMIN_EMAILS`.
   Admin sign-up is locked: any email not in `ADMIN_EMAILS` is rejected
   before an account is created, and no shop is created for the admin.
   Vendors sign up and log in only at `/dashboard.html`; admin accounts are
   directed to `/admin` and vendor accounts cannot use the admin page.

The SQL file also seeds Licia Stores as an approved shop with all
44 products and 10 combos (prices empty). It starts unowned: on the admin
page (`/admin`), edit Licia Stores and set **Owner email (for claiming this
shop)** to the owner's email. She then signs up at `/dashboard.html` with
that exact email and business name "Licia Stores", sets her own password,
and the existing approved shop (with its catalogue) links to her account.
Signing up with a different email cannot claim the shop. Re-running the
SQL file is safe and does not overwrite owner, prices or dashboard edits.
Full chunked phone guide: `surprise-database-setup.md` in the project files.

Vendor profiles use optional `tagline` and `cover` fields (dashboard: profile
tagline, cover colour, bio). If Supabase was set up before these existed,
re-run `supabase-schema.sql` once; it adds the columns with
`add column if not exists` and changes nothing else.

How live mode works: vendors sign up with email + password (Supabase Auth,
passwords hashed by Supabase), their shop starts **pending**, an admin
approves it, and the vendor then manages only their own profile, products and
combos. Product photos are compressed in the browser and stored as data URLs
in Postgres for test scale (size-capped server-side); move to Supabase
Storage buckets when catalogue volume grows.

## Notes

- Prices are never invented: empty price shows "Get price on WhatsApp".
- Order buttons go to the vendor's WhatsApp number when set, otherwise the
  Surprise!! line, with the combo/item name and a "Recipient city/area:" line
  prefilled so nationwide orders capture the delivery location.
- Pushes to `main` auto-deploy on Vercel.

## Cache busting after asset changes

HTML pages reference local JS/CSS/SVG with a version query, for example
`assets/dashboard.js?v=141dd03`. Browsers may cache the unversioned asset
URLs, so after changing anything in `assets/` or `data/`, bump the version in
every HTML page before pushing:

```bash
bash scripts/bump-asset-version.sh <new-version>
```

Use a fresh value each time (date plus a letter works, e.g. `20251226a`).
The bump script first runs `node scripts/build-assets.js`, which rebuilds
the served bundles in `assets/bundles/`, `assets/cards-core.js`, and the
per-occasion card library chunks in `assets/card-data/` from the readable
source files. Edit sources, never the generated bundles. Versioned asset
URLs are served immutable for a year; HTML stays no-store so the update
banner still reaches existing users.
Commit the changed HTML files with the asset change; Vercel then serves the
new URLs and phones fetch the fresh files instead of stale cached copies.

## Forgot password

Card sender, vendor and admin logins all have a **Forgot password?**
link. It emails a Supabase recovery link to
`https://usesurprise.cv/reset-password`, where the user chooses a new
password (one account works for cards, vendor shop and admin).

One-time Supabase setup so the email link is allowed to land there:
Supabase dashboard → project `surprise` → **Authentication → URL
Configuration**:

- **Site URL:** `https://usesurprise.cv`
- **Redirect URLs:** add `https://usesurprise.cv/reset-password`
  (and `https://www.usesurprise.cv/reset-password` if www is used)

Without that allowlist entry Supabase refuses the redirect and no
usable reset email arrives. The request endpoint always answers with
the same generic message, whether or not the email has an account,
so it cannot be used to check who is registered.

## Branded auth emails (logo in Supabase emails)

The email-safe logo is hosted at
`https://usesurprise.cv/assets/email-logo.png` (600×264 PNG, white
background; SVG is not used because many email clients block it).

Ready-to-paste templates live in `docs/email-templates/`:
`reset-password.html`, `confirm-signup.html`, `magic-link.html`,
`change-email.html`. Each already contains the logo, Surprise!!
colours/button, footer and the Supabase `{{ .ConfirmationURL }}`
variable.

To apply: Supabase dashboard → project `surprise` →
**Authentication → Email Templates** → choose **Reset password**
(or Confirm signup / Magic link / Change email address), set the
subject (e.g. `Reset your Surprise!! password`), paste the whole
matching HTML file as the message body, and save. Send yourself a
test reset email to confirm the logo renders.

Note: the template controls the email body/logo. The sender name
and avatar shown in the inbox ("Supabase Auth" and the grey icon)
only change with **custom SMTP** under Authentication → SMTP
Settings, using a Surprise!! sending domain/address; inbox avatar
also depends on the mail provider (e.g. BIMI/Gravatar), so it is
not guaranteed by the template alone.
