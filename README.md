# TM AC & Heating Solutions — Website

A fast, static, SEO-optimized marketing site for **TM AC & Heating Solutions**, a residential HVAC company serving Mohave Valley, Fort Mohave & Bullhead City, AZ.

- **Stack:** plain semantic HTML5 + CSS + a tiny bit of vanilla JavaScript. **No build step, no backend, no database.**
- The contact form has no server — on submit it composes a WhatsApp message from the field values and opens `wa.me`.

### Two designs, same content, chosen by URL
The project ships **two complete websites** with identical business info but totally different looks:

| URL | Design | Files | CSS / JS |
|---|---|---|---|
| `/` (Home), `/services/`, `/about/`, `/contact/` | **Classic** — clean, professional, brand blue/red | `index.html`, `services/index.html`, `about/index.html`, `contact/index.html` | `css/styles.css`, `js/main.js` |
| `/look/`, `/look/services/`, `/look/about/`, `/look/contact/` | **Futuristic** — dark, neon, glassmorphism, animated | `look/index.html`, `look/services/index.html`, … | `css/look.css`, `js/look.js` |

- **Clean URLs** are achieved with folders (each page is an `index.html` inside its own directory), so `/services/` works on any server — including the local Python one — with no `.html` in the address bar.
- The two sites link to each other (footer of each). The futuristic pages are marked `noindex` so search engines only index the classic site (avoids duplicate-content issues). To make `/look/` the primary public design instead, swap the contents (or move `/look/` files to the root) and flip the `robots` meta tags.

---

## 1. Run it locally

Internal links use **relative `.html` paths**, so it works with any static server — or even by opening `index.html` directly in your browser. Two easy options:

```bash
cd "Heating Solutions"
python3 -m http.server 8765      # then open http://localhost:8765
# or, if you have Node.js:
npx serve .
```

> You can also just double-click `index.html`. All navigation, the interactive map and the WhatsApp links work the same locally and once deployed.

---

## 2. Deploy (pick one — all are free tiers)

This is a static site, so deployment is just "upload the folder." **The only remaining step after deploying is connecting your custom domain.**

### Vercel
1. Push this folder to a GitHub repo (or use the Vercel CLI / drag-and-drop).
2. In Vercel: **New Project** → import the repo.
3. Framework preset: **Other**. Build command: *(leave empty)*. Output dir: `.` (root).
4. Deploy. `vercel.json` already enables clean URLs.
5. **Add your domain:** Project → **Settings → Domains** → add your domain and follow the DNS instructions.

### Netlify
1. Drag-and-drop this folder onto https://app.netlify.com/drop, **or** connect the GitHub repo.
2. Build command: *(empty)*. Publish directory: `.`. (`netlify.toml` already sets this.)
3. **Add your domain:** Site → **Domain management → Add a domain**.

### Cloudflare Pages
1. Connect the repo in the Cloudflare dashboard → **Workers & Pages → Create → Pages**.
2. Framework preset: **None**. Build command: *(empty)*. Output dir: `/`.
3. **Add your domain:** Pages project → **Custom domains → Set up a custom domain**.

---

## 3. Find-and-replace checklist (do these before/after going live)

### (1) ⭐ Replace the placeholder domain
The canonical/base URL is a single placeholder: **`https://EXAMPLE-DOMAIN.com`**.
Find-and-replace it with your real domain (e.g. `https://tmacheating.com`) — **no trailing slash** — in these files:

| File | What uses it |
|---|---|
| `index.html` | `<link rel="canonical">`, Open Graph `og:url` + `og:image`, Twitter `twitter:image`, JSON-LD (`url`, `@id`, `image`) |
| `services.html` | same set as above |
| `about.html` | same set as above |
| `contact.html` | same set as above |
| `robots.txt` | `Sitemap:` line |
| `sitemap.xml` | all four `<loc>` URLs |

Quick way (macOS/Linux, from the project folder):
```bash
grep -rl "EXAMPLE-DOMAIN.com" . | xargs sed -i '' 's|EXAMPLE-DOMAIN.com|YOUR-REAL-DOMAIN.com|g'   # macOS
# Linux: drop the '' after -i
```
Then double-check nothing was missed:
```bash
grep -rn "EXAMPLE-DOMAIN.com" .
```

### (2) Swap the logo & favicon
All placeholders live in `/assets/` (they're currently a copy of your logo image):
- **Logo:** replace `/assets/logo.png`. Used in every page header (`.brand img`) and footer (`.footer-brand img`). The logo has a white outline, so it's shown on a light/white safe-area — keep that in mind if you change colors.
- **Favicon:** replace `/assets/favicon.png` (browser tab icon + Apple touch icon).
- **Social share image:** replace `/assets/og-image.png` — ideally a 1200×630 px image (this is what shows when the site is shared on Facebook/X/WhatsApp).
- **Brand logos:** drop Goodman/Amana logo files into `/assets/brands/` and replace the text boxes in the "Brands band" section of `index.html` (look for `<div class="brand-box">`).

> Filenames are referenced throughout the HTML. Keep the same names (`logo.png`, `favicon.png`, `og-image.png`) and you won't need to touch any code.

### (3) Replace placeholder testimonials & About text
- **Testimonials:** `index.html`, "TESTIMONIALS" section. Three `<article class="t-card">` blocks, each marked with a yellow **"Placeholder"** tag. Replace the quote text and the `who` name/city, then **delete the `<span class="placeholder-tag">Placeholder</span>` line** from each card.
- **About story:** `about.html`, "Our Story" / "Our Mission" sections. The yellow ✏️ note (`<p class="editable-note">…`) marks the editable story — rewrite the paragraphs and **delete that note line** when done.
- **About stats:** the 4 stat boxes (`.stats`) in `about.html` are placeholders (years in business, jobs completed, etc.) — edit the numbers/labels and remove the small footnote below them.

### (4) Update the Google Maps embed
The map is an `<iframe>` centered on Fort Mohave, AZ. It appears in **two** places:
- `index.html` → "SERVICE AREA + MAP" section. **The city chips here are interactive** — clicking "Mohave Valley", "Fort Mohave" or "Bullhead City" moves the map to that city (handled in `js/main.js`, section 4). To change which cities appear, edit the `data-q` / `data-zoom` attributes on the `<button class="chip">` elements.
- `contact.html` → "Serving the Tri-State Area" section (static map)

Current src (no API key needed):
```
https://www.google.com/maps?q=Fort+Mohave,+AZ&z=11&output=embed
```
To use a specific location or a Google Business Profile pin instead:
1. Go to [Google Maps](https://maps.google.com), search your address/business.
2. Click **Share → Embed a map → Copy HTML**.
3. Paste the `src="…"` value from that embed into both iframes (keep the existing `title`, `loading="lazy"` and other attributes for SEO/performance).

---

## 4. Other things you may want to edit

- **Phone / WhatsApp number:** currently `+1 928-768-1300`. It appears as `tel:+19287681300` links, the `wa.me/19287681300` WhatsApp links, and the digits-only constant `WHATSAPP_NUMBER` at the top of `js/main.js`. Update all if the number changes (`grep -rn "9287681300" .`).
  - ⚠️ **WhatsApp "number not found"?** The `wa.me` links are correctly formatted. WhatsApp will say the number is invalid/not found **until that phone line has an active WhatsApp (or WhatsApp Business) account**. Install WhatsApp Business on the (928) 768-1300 line and the links + the chat button will open the chat normally. Nothing in the code needs to change.
- **Hours:** "Open 7 Days a Week · 6AM–8PM" appears in the header top-bar of each page and in the JSON-LD `openingHoursSpecification` (`opens`/`closes`). Update both.
- **Social links:** footer "Follow Us" icons currently point to `#` (placeholders). Add real Facebook/Instagram/Google URLs, and add them to the JSON-LD `sameAs` array in each page for SEO.
- **Hero background:** the hero uses a CSS gradient (fast, no image). To use a real desert/AC photo, see the comment in `css/styles.css` under `.hero` and set a `background-image`.

---

## File structure

```
.
├── index.html          # Home
├── services.html       # Services
├── about.html          # About Us
├── contact.html        # Contact (form → WhatsApp)
├── 404.html            # Not-found page
├── robots.txt
├── sitemap.xml
├── vercel.json         # clean URLs for Vercel
├── netlify.toml        # publish config for Netlify
├── README.md
├── assets/
│   ├── logo.png        # PLACEHOLDER
│   ├── favicon.png     # PLACEHOLDER
│   ├── og-image.png    # PLACEHOLDER (social share)
│   └── brands/         # drop Goodman/Amana logos here
├── css/
│   └── styles.css      # all styling (brand colors as CSS variables at top)
└── js/
    └── main.js         # hamburger menu + contact-form-to-WhatsApp
```

## SEO included
- Semantic HTML5, one `<h1>` per page, clean `h2`/`h3` hierarchy.
- Unique keyword-rich `<title>` + `<meta description>` per page (local terms like "AC repair Bullhead City", "HVAC Fort Mohave").
- Open Graph + Twitter Card tags on every page.
- JSON-LD `HVACBusiness` structured data (phone, area served, geo, opening hours, brands).
- `sitemap.xml` + `robots.txt`.
- Descriptive `alt` text, lazy-loaded map iframes, responsive/mobile-first, accessible focus states & aria labels.
- Brand colors are defined once as CSS variables (`--blue`, `--red`, etc.) at the top of `css/styles.css`.
