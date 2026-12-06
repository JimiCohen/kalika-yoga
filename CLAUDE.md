# Kalika Yoga™ website (https://kalika.yoga)

Static site built with Eleventy 3 (Nunjucks + Markdown), hosted on Netlify. Pushing to `main` deploys automatically.

## Hosting and accounts (owner's own)
- Code: GitHub `kalikayoga369/kalika-yoga` (originally forked from JimiCohen/kalika-yoga; the owner's repo is now the source of truth).
- Hosting: Netlify site `kalika-yoga-d5u1` on the owner's Netlify team, with `kalika.yoga` as primary domain and `www.kalika.yoga` redirecting to it. HTTPS is automatic. The site must stay **public** (Netlify visibility setting).
- Domain: registered at Porkbun in the owner's account; its DNS already points to Netlify, so leave Porkbun alone unless Netlify asks for changes.
- Forms: Netlify Forms (enrollment form), with email notifications to Hello@kalika.yoga.
- Blog editor (`/admin`): Decap CMS saving to `kalikayoga369/kalika-yoga`; login uses Netlify's GitHub OAuth provider.

## Run locally
- `npm install`, then `npm start` (http://localhost:8080)
- Blog editor locally: `npm run cms` in a second terminal, then open http://localhost:8080/admin/

## Layout
- `src/index.njk`: home page (hero, mantra, Sadhana programs with Stripe links, testimonial, Reflections, Connect)
- `src/about.njk`: About Satya page at /about/ (hero, portrait, scroll-drawn journey timeline, mantra words lighting up on scroll, lineages orbit, Mandala Light Codes)
- `src/_includes/base.njk`: head (SEO meta, JSON-LD), header, footer (Treegens 8% + Stripe Climate 1.5% giving-back block)
- `src/_includes/post.njk`: blog post layout
- `src/reflections/posts/*.md`: blog posts (front matter: title, seoTitle, date, author, description, image, imageAlt, keywords)
- `src/styles.css`, `src/main.js`: all styling and scroll/parallax effects (vanilla JS, respects prefers-reduced-motion)
- `src/admin/`: Decap CMS (GitHub backend, login via Netlify OAuth provider)
- `src/sitemap.njk`, `src/robots.njk`, `src/llms.njk`: SEO / AI-search files

## Rules
- Every "Kalika Yoga" on HTML pages automatically gets ™ (transform in `eleventy.config.js`); don't add it by hand.
- Brand colors: teal #002E2D, charcoal #1C1D20, plum #2E002A, sage #C5D0AE, parchment #FFF7DE, gold #D9B56A. Fonts: Cormorant Garamond + Jost.
- Keep the giving-back statement (8% Treegens, 1.5% carbon removal via Stripe Climate) in the footer and the Sadhana section.
