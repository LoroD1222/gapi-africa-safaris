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

## Resend enquiry delivery

All homepage and itinerary enquiry forms submit to `/api/enquiry`, which validates the request and delivers it by email through Resend. Copy `.env.example` to `.env.local` and provide:

```sh
RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL=GAPI Africa Safaris <enquiries@gapiafricasafaris.com>
GAPI_ENQUIRY_EMAIL=info@gapiafricasafaris.com
```

The domain used by `RESEND_FROM_EMAIL` must be verified in Resend. `GAPI_ENQUIRY_EMAIL` is optional and defaults to `info@gapiafricasafaris.com`. If Resend is not configured, forms show an honest delivery error and retain WhatsApp/email fallbacks instead of displaying a false success message.

## Validation

```sh
npm run lint
npm run build
npx playwright install chromium
BASE_URL=http://localhost:3000 MAX_DIFF=2 npm run compare:all
BASE_URL=http://localhost:3000 node scripts/verify-responsive.mjs
BASE_URL=http://localhost:3000 npm run test:interactions
BASE_URL=http://localhost:3000 npm run test:itineraries
BASE_URL=http://localhost:3000 npm run test:itinerary-enquiry
```

Start the website before running browser checks. The immutable Figma references are in `design-refs/`. Generated comparison screenshots stay local; final JSON reports are retained in Git.

## Project notes

- [Design notes](DESIGN_NOTES.md)
- [Final audit](FINAL_AUDIT.md)
- [Final production report and launch checklist](FINAL_REPORT.md)
- [Icon sources](ICON_SOURCES.md)

Accommodation preferences update the stay descriptions and stay synchronized with the quote form. The quote form validates details, submits the lead through the Resend-backed API, and shows loading, success and error states. It also prepares a complete prefilled WhatsApp request as an optional fallback.

Development and production both use webpack; this avoids the mixed Pages/App Router middleware-manifest MIME error in the installed Turbopack development server.

## Itinerary collection

`/itineraries` contains six filterable journeys: a ten-day Kilimanjaro trip, six-day safari, one-day Machame hike, seven-day Zanzibar escape, and two safari/beach combinations (seven and ten days). Each has a statically generated `/itineraries/[slug]` detail page with an interactive OpenStreetMap route, expanded map dialog, destination gallery, day accordions, contextual activity icons, day photography, accommodation and meal information, FAQ, print layout and an enquiry review/edit flow. Itinerary enquiries submit through the same Resend-backed API, with WhatsApp and email-app fallbacks available to guests.

Content is maintained in `content/itineraries.ts`, including source URLs and notes for customizable sample schedules. New photography was downloaded from the existing GAPI site and optimized locally; original URLs are recorded in `content/itinerary-source-assets.json`. The requested `gapisafaris.com` did not resolve; the matching source was `gapiafricasafaris.com`. Prices and named stays are confirmed by quote, not invented. The Golden Dream project shown in the user's screenshot supplied the detail-page layout reference, adapted to GAPI's existing colors and fonts without modifying that project.

The offer homepage retains its lightweight inline interactions. New itinerary pages use the normal React runtime. Both are covered in `app/sitemap.ts`; unknown itinerary slugs return 404.
