# SK Ellahi Tyre Shop — sk-gth

Website for SK Ellahi Tyre Shop: authorised dealer of Servis, GTR and Panther tyres.
React + Vite, no other runtime dependencies. The build saves every page as its own HTML file, so Google can read them all.

## Run

```bash
nvm use        # Node 26 (see .nvmrc)
npm install
npm run dev    # local dev server
npm run build  # production build in dist/
```

## Own domain

The live site is at `/sk-ght/` on GitHub Pages. For the shop's own domain, build with
`BASE_PATH=/ SITE_ORIGIN=https://the-domain npm run build` (set both in `.github/workflows/deploy.yml`).

## Where to change things

- **All content** (phone, WhatsApp, address, hours, brands, tyre sizes, services, FAQ, blog posts): `src/data/site.js`. Items still waiting on the client are marked `TODO`.
- **Theme / colours / animations**: `src/index.css` (variables at the top).
- **Logo**: `public/logo-mark.svg` (wheel used in the header/footer) and `public/favicon.svg` (same wheel on a square tile).
- **Pages**: `src/pages/` — Home, Tyres, Brands (+ brand detail), Services, About, Blog (+ post), Contact.

The contact form and every "Get a quote" button open WhatsApp with a pre-filled message to the number in `site.js`.
