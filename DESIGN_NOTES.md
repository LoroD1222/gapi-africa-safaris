# GAPI Safari + Zanzibar landing page — design notes

## Source and scope

- Figma file: `n2F0ulCvBn3zcQsEscwcHm`
- Desktop frame: `4:38`, **GAPI — Safari + Zanzibar Offer · Desktop 1440**
- Reference size: **1440 × 10,165 px**
- Route: `/`
- The supplied file contains one 1440px desktop landing page. There are no tablet or mobile variants, so the responsive layouts at 1024, 768, and 375px are inferred from the desktop hierarchy while preserving its content, colors, imagery, and interaction intent.
- The Figma file has no published variable definitions. The tokens below are extracted from the rendered frames and design context.

## Design tokens

### Color palette

| Token | Value | Usage |
| --- | --- | --- |
| `--ink` | `#2A2119` | Primary text, footer-adjacent dark accents |
| `--night` | `#231B14` | Why-GAPI section and footer |
| `--paper` | `#F7F4EF` | Main warm-white background and light text |
| `--surface` | `#FBF9F5` | Offer card surface |
| `--sand` | `#EDE4D6` | Alternating warm section background |
| `--line` | `#D9CDBB` | Dividers and borders |
| `--muted` | `#6E6255` | Body text |
| `--terracotta` | `#B65A2B` | Primary CTA and promotional highlight |
| `--gold` | `#B8924A` | Eyebrows and warm accents |
| `--gold-light` | `#E6CB92` | Dark-section highlights |
| `--olive` | `#5E6B3A` | Serengeti/day and included states |
| `--ocean` | `#3E7C82` | Zanzibar/day states |
| `--blush` | `#F5E3D8` | Selected choice background |

Opacity variants used by the design include light text at 60%, 65%, 75%, 85%, and 90%; borders at 14%, 20%, 25%, 35%, 45%, 60%, and 70%.

### Typography

- Display/headings: **Playfair Display**, medium (`500`), with medium italic for editorial emphasis.
- UI/body: **DM Sans**, regular (`400`), medium (`500`), semibold (`600`), and bold (`700`).
- Hero display: 76px / 1.02, `-1.14px` tracking.
- Section display: 54px / 1.10, `-0.54px` tracking.
- Story title: 46px / 1.10, `-0.368px` tracking.
- Quote title: 36px / 1.12.
- Card title: 30–32px / 1.15.
- Small title: 22–24px.
- Body: 15–18px / 1.55–1.60.
- Eyebrow: 13px, semibold, uppercase, `2.86px` tracking.
- Small uppercase badge: 11–12px, semibold/bold, `1.44–1.68px` tracking.

### Layout and spacing

- Desktop maximum content width: **1200px** with **120px** page gutters.
- Key horizontal gaps: 12, 16, 20, 24, 32, 56, 80, and 96px.
- Key vertical spacing: 14, 18, 20, 22, 24, 28, 32, 40, 56, 96, 104, 112, and 128px.
- Major section heights in the reference: hero 838, offer 1282, experience 1736, stay 1222, Kilimanjaro 861, why GAPI 1418, inclusions 727, quote 958, FAQ 983, footer 140px.

### Radius, border, and shadow

- Buttons and fields: 4px radius.
- Choices and timeline blocks: 6px radius.
- Images and content cards: 8px radius.
- Large panels: 10px radius.
- Badges and icon circles: fully rounded (`999px`).
- Default border: 1px warm line; highlighted offer card and selected choices use 1.5px terracotta.
- Quote card shadow: `0 24px 60px rgba(42, 33, 25, 0.08)`.

## Page inventory, top to bottom

1. **Hero** (`#hero`): split Serengeti/Zanzibar photography, logo/header actions, offer eyebrow, two-line title, supporting copy, two CTAs, three trust items, and two photo labels.
2. **Offer explanation** (`#offer`): headline, three visual step cards, and a two-row six-versus-seven-day comparison panel.
3. **The experience** (`#experience`): section intro plus alternating Serengeti and Zanzibar story rows with highlights and CTAs.
4. **Stay somewhere special** (`#stay`): accommodation-style selector and paired Serengeti/Zanzibar accommodation cards.
5. **Optional Kilimanjaro extension** (`#kilimanjaro`): mountain image, paid-add-on badge, three points, two real trek photos, and an inquiry CTA.
6. **Why travel with GAPI** (`#why-gapi`): local-expert intro, four advantages, guide image, four company facts, and four guide profiles.
7. **What’s included** (`#included`): three columns for included, quote-confirmed, and excluded items.
8. **Get your free quote** (`#quote`): offer recap image and a working two-step lead form.
9. **FAQ** (`#faq`): six accessible accordion rows with the first open initially and a WhatsApp prompt.
10. **Footer**: compact logo/company block and phone/email links.

## Reusable components

- `Button`: primary terracotta, light outline, and dark outline variants.
- `Eyebrow` and `SectionHeading`.
- `CheckItem` for light/dark surfaces.
- `ChoiceGroup` / `ChoiceButton` for accommodation and Kilimanjaro selections.
- `OfferCard`, `StoryRow`, `AccommodationCard`, `Advantage`, `GuideCard`, and `InclusionCard`.
- `QuoteForm`: real labels, native fields, validation, two-step state, and an honest confirmation state.
- `FaqAccordion`: native buttons with `aria-expanded` and keyboard behavior.
- Shared contact links for WhatsApp, phone, and email.

## Interactions and states

- Primary CTA scrolls to `#quote`; the secondary hero CTA scrolls to `#included`.
- Header WhatsApp, FAQ WhatsApp, footer phone, and email are real links.
- Buttons use a slightly darker terracotta hover, visible keyboard focus ring, and pressed-state translation.
- Accommodation controls update their selected state in both the accommodation section and quote form.
- The quote form moves from travel details to contact details, validates required data, supports Back/Submit, and ends in a local confirmation state. No backend or lead-delivery service is shown or supplied in Figma, so the implementation does not claim external delivery.
- FAQ rows expand/collapse independently; the first row starts open as shown.
- Motion is limited to short hover/focus/accordion transitions and respects `prefers-reduced-motion`.

## Asset and implementation notes

- All visible photographs, the GAPI logo, full-page render, and per-section renders were downloaded from the Figma MCP source into `public/` and `design-refs/`.
- The design’s custom vectors were exported from Figma into `public/icons/`; no third-party icon package is used.
- Figma has no mobile references. Responsive behavior is implemented as stacked content at narrow widths, with preserved reading order, touch targets, and image crops. This is the only consequential inferred part of the implementation.

