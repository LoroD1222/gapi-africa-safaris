# GAPI Africa Safaris

Next.js website for the Serengeti safari and Zanzibar offer, implemented from the GAPI Figma design.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production

```sh
npm run build
npm start
```

The homepage is statically generated. The Next.js server provides image optimization and metadata routes. Fonts and source images are included in this repository.

The canonical origin defaults to `https://gapiafricasafaris.com`. If the deployed origin differs, set `NEXT_PUBLIC_SITE_URL` before building and update the business URLs in the homepage structured data to match.

## Validation

```sh
npm run lint
npm run build
npx playwright install chromium
BASE_URL=http://localhost:3000 MAX_DIFF=2 npm run compare:all
BASE_URL=http://localhost:3000 node scripts/verify-responsive.mjs
```

Start the website before running browser checks. The immutable Figma references are in `design-refs/`. Generated comparison screenshots stay local; final JSON reports are retained in Git.

## Project notes

- [Design notes](DESIGN_NOTES.md)
- [Final audit](FINAL_AUDIT.md)
- [Final production report and launch checklist](FINAL_REPORT.md)
- [Icon sources](ICON_SOURCES.md)

The quote form validates details and prepares a prefilled WhatsApp request. An approved backend or CRM integration is required for direct lead submission.
