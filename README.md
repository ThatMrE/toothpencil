# Toothpencil

Marketing site for **Toothpencil** — a sharpenable, plastic-free miswak stick, coming to Kickstarter on October 5, 2027. Final pricing and reward tiers will be announced with the campaign. The current delivery estimate for the first run is February 2028.

**Live site:** [https://toothpencil.com](https://toothpencil.com)

Plain HTML and CSS. Netlify publishes the repository root (`publish = "."`). There is no build step and no package install.

## Pages

- `index.html` — home and waitlist
- `product.html` — product preview (contents can still change)
- `about.html` — story, claim limits, and sustainability
- `subscribe.html` — waitlist; pricing and tiers are not listed
- `faq.html` — questions
- `privacy.html`, `terms.html`, `accessibility.html` — policies
- `thanks.html` — waitlist confirmation
- `success.html` — immediate redirect to `thanks.html`
- `styles.css` — shared design system
- `favicon.svg` — site icon
- `ks.js` — points “Follow on Kickstarter” at the waitlist until a campaign URL is set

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
