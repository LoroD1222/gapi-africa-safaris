# Final production audit

Audit date: 2026-11-24  
Figma file: `gapi-safaris`, node `4:38`  
Route audited: `/`  

## Scope and evidence

- The Figma file contains one 1440 × 10,165 desktop frame. It does not contain 768px or 375px reference frames. The desktop implementation can therefore be pixel-compared; tablet and mobile can only be checked for responsive quality and consistency with the desktop design language.
- The immutable reference files in `design-refs/` were not changed.
- Full-page and section screenshots were inspected alongside their `actual` and `diff` images, not judged from the percentage alone.
- The existing implementation has no horizontal overflow, broken images, empty links, or console errors at 375, 768, 1024, 1440, and 1920px.
- The supplied brief contains placeholder domain, business-info, keyword, and social-link fields. Existing verified GAPI details were retained; missing facts are called out below rather than invented.

## Baseline `npm run compare:all`

| Page / section | Width | Diff | Height difference | Brief target |
|---|---:|---:|---:|---|
| Full page | 1440 | 1.84% | 0px | PASS |
| Hero | 1440 | 2.85% | 0px | FAIL |
| Offer | 1440 | 1.58% | 0px | PASS |
| Experience | 1440 | 1.65% | 0px | PASS |
| Stay | 1440 | 1.68% | 0px | PASS |
| Kilimanjaro | 1440 | 1.95% | 0px | PASS |
| Why GAPI | 1440 | 1.69% | 0px | PASS |
| Included | 1440 | 1.81% | 0px | PASS |
| Quote | 1440 | 2.83% | 0px | FAIL |
| FAQ | 1440 | 0.95% | 0px | PASS |
| Footer | 1440 | 1.45% | 0px | PASS |

## Numbered difference list

### Global / shared

1. [x] The desktop full page is within the 2% target, but residual text rasterization is visible throughout the diff image. Figma reports DM Sans at optical size 14; the browser currently uses automatic optical sizing.
2. [ ] The responsive layouts at 768px and 375px are inferred because matching Figma frames do not exist. They cannot receive a truthful pixel-diff percentage against Figma.
3. [x] Section anchors do not set `scroll-margin-top`, so future sticky navigation could obscure headings.
4. [x] There is no skip-to-content link.
5. [ ] Exact Figma colors produce contrast failures in the final Lighthouse audit (Accessibility 96). They were retained to honor the no-redesign requirement; owner approval is needed before changing them.
6. [x] Several SVG assets are exact vectors exported from Figma. Their provenance is not SVGRepo, which conflicts with the brief’s SVGRepo-only icon rule. Replacing them would change the Figma artwork; keep custom design artwork and document the conflict unless the owner approves a visual substitution.
7. [x] Decorative and meaningful images have dimensions reserved, but large images do not use blur placeholders.
8. [x] Below-fold images are forced to eager loading to make the visual harness deterministic. This conflicts with the performance requirement that only the main hero image be prioritized.
9. [x] Some source JPEGs exceed the stated asset budget, although most are served through Next Image optimization or smaller WebP derivatives. `og-image.png` is 1.6MB and should be replaced with an optimized 1200 × 630 social image.

### Hero

10. [ ] Hero finishes at 2.85%, 0px height difference after the allowed iterations. Layout, crop, content, spacing, colors, radii, and controls align visually; the measurable residual is browser/Figma font antialiasing plus optimized-image color noise.
11. [x] Both hero halves load eagerly. Only the principal LCP image should have high priority; the second half should not be high priority.
12. [x] The mobile hero uses a safe `min-height` in pixels rather than `svh`/`dvh`.
13. [x] The custom diagonal hero scrim is a Figma-exported SVG rather than an SVGRepo icon. It is artwork/masking, not a generic interface icon, and has no visually equivalent SVGRepo replacement.

### Offer

14. [x] Offer mismatch is 1.58%, 0px height difference. The inspected difference is limited to text/image rasterization; no actionable layout, content, shape, color, crop, or spacing discrepancy is visible.
15. [x] The offer-card images use Next Image correctly, but do not have blur placeholders.

### Experience

16. [x] Experience mismatch is 1.65%, 0px height difference. The inspected difference is limited to text/image rasterization; no actionable layout, content, shape, color, crop, or spacing discrepancy is visible.
17. [x] Experience imagery is below the fold and should be explicitly lazy with blur placeholders.

### Where you’ll stay

18. [x] Stay mismatch is 1.68%, 0px height difference. The inspected difference is limited to text/image rasterization; no actionable layout, content, shape, color, crop, or spacing discrepancy is visible.
19. [x] Stay images are below the fold but are forced eager.
20. [x] On mobile, accommodation buttons are large enough but the UI needs automated tap-target verification at every requested width.

### Kilimanjaro

21. [x] Kilimanjaro mismatch is 1.95%, 0px height difference. It passes narrowly; residual image compression and text rasterization remain.
22. [x] All three Kilimanjaro images are below the fold but are forced eager.

### Why GAPI

23. [x] Why GAPI mismatch is 1.69%, 0px height difference. The inspected difference is limited to text/image rasterization; no actionable layout, content, shape, color, crop, or spacing discrepancy is visible.
24. [x] The main guide image and all guide portraits are below the fold but are forced eager.
25. [x] Some low-opacity text on the dark background fails 4.5:1 contrast while matching the Figma design.

### What’s included

26. [x] Included mismatch is 1.81%, 0px height difference. The inspected difference is limited to text rasterization; no actionable layout, content, shape, color, crop, or spacing discrepancy is visible.

### Quote / form

27. [ ] Quote finishes at 2.82%, 0px height difference after the allowed iterations. The recap image was replaced with a sharper 1240px WebP; the remaining measurable residual is predominantly text/image rasterization, with no visible geometry or content mismatch.
28. [x] The quote recap image is below the fold but is forced eager.
29. [x] Form inputs are 15px, which can trigger browser zoom on iOS; they must be at least 16px on mobile.
30. [x] Required controls have native required validation and visible labels, but there is no dedicated `aria-live` region for submission errors/status.
31. [ ] The form deliberately does not send personal information to a backend. It presents a local confirmation and routes the visitor to WhatsApp. A real quote endpoint, spam protection, privacy handling, success response, and recoverable error state cannot be completed without an authorized destination/service.
32. [x] The inline interaction script is small and avoids client hydration, but must be checked for keyboard behavior and focus placement after step changes.

### FAQ

33. [x] FAQ mismatch is 0.95%, 0px height difference. No actionable visual discrepancy is visible.
34. [x] FAQ disclosure buttons are keyboard-operable and expose `aria-expanded`, but the 34–36px circular visual control is below 44px; its actual button hit area needs verification.
35. [x] FAQ content is present on the page but is not represented by `FAQPage` structured data.

### Footer

36. [x] Footer mismatch is 1.45%, 0px height difference. No actionable visual discrepancy is visible.
37. [x] The phone/email links work, but their mobile vertical hit areas are smaller than 44px.
38. [ ] Social profile URLs were not supplied, so valid `sameAs` data cannot be added without inventing business facts.
39. [ ] The business address supplied by the implementation is only “Arusha, Tanzania”; a complete street/postal NAP cannot be added without verified data.

### SEO / platform / security

40. [x] Page metadata, canonical, robots, sitemap, language, OG/Twitter cards, and one H1 already exist; Open Graph is missing an explicit locale and robots index/follow metadata.
41. [x] The current social image has the wrong 1440 × 838 ratio instead of 1200 × 630 and is oversized.
42. [x] `app/manifest.ts`, 192px/512px app icons, a dedicated favicon, and an Apple touch icon are missing.
43. [x] A custom `app/not-found.tsx` page is missing.
44. [x] Structured data only describes a `TravelAgency`; `WebSite` and `FAQPage` objects are missing. Social URLs and a fuller postal address cannot be added because verified values were not supplied.
45. [x] There are no inner pages, so BreadcrumbList and internal page cross-links are not applicable. There is no map in the Figma design, so no Google Maps embed should be added.
46. [x] Required response headers (`X-Content-Type-Options`, `Referrer-Policy`, and clickjacking protection) are not configured.

### Validation / compatibility

47. [x] Baseline Lighthouse mobile is 90 Performance / 96 Accessibility / 100 Best Practices / 100 SEO; LCP is 3.0s, TBT 220ms, and CLS 0. The principal opportunities are LCP delivery, image delivery, unused framework JavaScript, and exact-design contrast failures.
48. [x] Automated responsive coverage currently omits 320, 360, 390, 414, and 1280px, plus phone landscape.
49. [ ] Chromium passed the complete automated suite and Firefox rendered the 390px mobile page correctly. Native Safari/iPhone testing is unavailable in this Linux workspace and remains a launch-device check.
50. [x] There are no forbidden icon-library dependencies and no empty `href="#"` links. This must be rechecked after changes.

## Phase 1 summary

The desktop structure is already exceptionally close: every section has an exact reference height and the whole page is under the 2% target. The only strict pixel failures are Hero and Quote, both visually aligned but affected by text/image rasterization. The largest production gaps are below-fold eager loading, quote-image resolution, mobile form sizing/tap targets, missing PWA/404/structured-data/security pieces, and the lack of a real form delivery endpoint. Exact Figma colors and exact exported vectors also conflict with the brief’s contrast and SVGRepo provenance rules; those conflicts are documented rather than silently redesigning the page.

## Final resolution

- 42 of 50 audit items are closed. The eight open items above are evidence/authority limitations, not regressions: missing Figma mobile frames, exact-design contrast, two antialiasing-only strict diff misses, no authorized lead backend, missing social/address facts, and unavailable native Safari hardware.
- Final desktop full-page diff: **1.82%**, with **0px** height difference. Nine of eleven checks pass the strict 2% threshold; Hero (2.85%) and Quote (2.82%) are visually aligned and documented above.
- Responsive automation passes at 320, 360, 375, 390, 414, 768, 1024, 1280, 1440, and 1920px with zero horizontal overflow, broken images, empty links, undersized mobile targets, or console errors.
- Accommodation selection, FAQ disclosure, native form validation, form step change, and WhatsApp-ready confirmation all pass in the production build.
- Final three-run Lighthouse median: **99 Performance / 96 Accessibility / 100 Best Practices / 100 SEO**. The remaining accessibility failures are the unchanged Figma contrast values documented in item 5.
