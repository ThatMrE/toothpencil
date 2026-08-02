# Toothpencil

Marketing site for **Toothpencil** — the miswak stick pencil and fluoride-free activated charcoal toothpaste.

A static, multi-page site (plain HTML + CSS, no build step).

## Pages
- `index.html` — home
- `product.html` — shop / product detail
- `about.html` — our story, science, sustainability
- `subscribe.html` — subscription plans + demo checkout
- `styles.css` — shared design system

## Hosting (GitHub Pages, custom domain)
This repo is configured to serve at **toothpencil.com**:
- `CNAME` sets the custom domain
- `.nojekyll` disables Jekyll processing so all files serve as-is

After pushing, enable Pages under **Settings → Pages → Build from branch → `main` / root**, then point your DNS at GitHub Pages (see the four A records + `www` CNAME in the deploy notes).

## Local preview
Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000
