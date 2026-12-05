# SK Ellahi Tyre Shop — sk-gth

Website for SK Ellahi Tyre Shop, Gujrat: authorised dealer of Servis, GTR and Panther tyres.
React + Vite, no other runtime dependencies. Hash routing (`/#/brands`), so it works on any static host.

## Run

```bash
nvm use        # Node 26 (see .nvmrc)
npm install
npm run dev    # local dev server
npm run build  # production build in dist/
```

## Where to change things

- **All content** (phone, WhatsApp, address, hours, brands, tyre sizes, services, FAQ, blog posts): `src/data/site.js`. Items still waiting on the client are marked `TODO`.
- **Theme / colours / animations**: `src/index.css` (variables at the top).
- **Logo**: `public/logo-mark.svg` (wheel used in the header/footer) and `public/favicon.svg` (same wheel on a square tile).
- **Pages**: `src/pages/` — Home, Tyres, Brands (+ brand detail), Services, About, Blog (+ post), Contact.

The contact form and every "Get a quote" button open WhatsApp with a pre-filled message to the number in `site.js`.
