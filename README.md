# Toothpencil

Marketing site for **Toothpencil** — a sharpenable, plastic-free miswak stick and a fluoride-free charcoal paste, coming to Kickstarter in spring 2027.

**Live site:** [https://toothpencil.com](https://toothpencil.com)

Plain HTML and CSS. Netlify publishes the repository root (`publish = "."`). There is no build step and no package install.

## Pages

- `index.html` — home and waitlist
- `product.html` — starter kit preview
- `about.html` — story, evidence, and sustainability
- `subscribe.html` — waitlist and planned pledge tiers
- `faq.html` — questions
- `privacy.html`, `terms.html`, `accessibility.html` — policies
- `thanks.html` — waitlist confirmation
- `styles.css` — shared design system
- `favicon.svg` — site icon

`Toothpencil/` is an earlier draft and is not linked from the live pages.

## Local preview

From the repository root:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

Waitlist forms are Netlify Forms (`name="waitlist"`) and post to `/thanks.html`. They submit only on Netlify; locally, the form action still navigates to the thank-you page.

`netlify.toml` sets the publish directory and security headers.

## License

[MIT](LICENSE) © 2026 Elliot Roth
