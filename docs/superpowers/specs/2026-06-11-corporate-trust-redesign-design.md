# ТехноСервіс Redesign — Corporate Trust Direction

**Date:** 2026-06-11
**Status:** Approved (design), pending implementation plan

## Goal

Make the ТехноСервіс landing page feel **more solid** — established, trustworthy, and
professional — by replacing the current playful styling (colored blobs, bright multi-stop
gradients, large pill buttons, orange glows) with a structured, disciplined **navy + teal**
design system.

Scope is a **restyle of the existing single-page landing**. Content, sections, stack, and
hosting stay the same. No new pages, no framework, no build step, no content rewrite.

## Non-Goals / Constraints

- **No fabricated trust signals.** Do not invent years-in-business, repair counts, ratings,
  review counts, certifications, or partnership claims. Trust is built through real guarantees,
  a transparent process, the real brands serviced, free diagnostics, fast turnaround, and
  master call-out — all already true and present on the site.
- No new pages, no JS framework, no bundler/build step.
- Keep the vanilla static stack and GitHub Pages hosting (`.nojekyll`).
- Preserve existing copy (Ukrainian); only light polish allowed, no rewriting.

## Visual System

**Palette**
- Navy backbone: `#13224f` (primary), `#0f1c40` (darker, utility bar / deep panels).
- Teal accent: `#0d9488` (primary action), `#5eead4` (light highlight / on-dark eyebrow).
- Neutrals: `#ffffff` surfaces, `#f4f6fb` paper, `#e7eaf3` hairline borders.
- Text: navy ink for headings, muted slate (`~#4a5578`) for body, lighter mute for meta.
- **Orange is retired** from the palette.

**Shape language**
- Sharper corners: radius drops from 18–26px to **8–12px**. Pill buttons become rounded
  rectangles.
- **Hairline 1px borders** (`#e7eaf3`) replace large colorful glows.
- Shadows become subtle and neutral (low-alpha navy), not colored.

**Typography**
- Keep Rubik (display) + Manrope (body). Tighten weights/letter-spacing. No font swap.

**Texture**
- Subtle technical grid pattern (low-opacity lines) on dark panels, replacing the decorative
  blobs.

**Motion / a11y**
- Keep existing scroll-reveal animations and `prefers-reduced-motion` handling.
- Preserve aria labels and visible focus states; ensure teal-on-navy and teal-on-white meet
  contrast.

## Layout — Section by Section

1. **Utility bar (new):** thin navy strip above the header — address · working hours · phone.
   Collapses/simplifies on mobile.
2. **Header:** sticky, white background, hairline bottom border. Brand + nav links + teal
   "Залишити заявку" CTA. Existing mobile nav-toggle behavior retained.
3. **Hero:** navy panel with subtle grid texture, two-column.
   - Left: eyebrow ("Сервісний центр у Києві"), headline with teal highlight on
     "офісної техніки", lead paragraph, two CTAs (teal "Викликати майстра" + ghost
     "Подивитися ціни"), trust row of three items (guarantee / fast / call-out — **no numbers**).
   - Right: **quick-request card** — name, phone, problem fields + submit, reusing the existing
     mailto form logic. Replaces the decorative SVG illustration so the primary action is
     immediate.
   - Collapses to single column on mobile (card below copy).
4. **Brands:** tidy horizontal logo/name strip with hairline dividers (replaces loose tag chips).
   Same brand list.
5. **Services:** 6 cards — squared, hairline border, teal icon tile, "від X грн" price tag.
   Same content and prices.
6. **Process:** 4-step connected/numbered timeline, more structured than current.
7. **Prices:** keep the 4 price blocks; restyle as clean tables with clearer rows and the
   existing disclaimer note. Same prices.
8. **Why us:** 4 trust points, restyled to match the system.
9. **CTA band:** navy panel with teal primary button + phone.
10. **Contact:** intro + contact list (phones, email, hours) + Google Maps card on one side,
    request form on the other. Same info and form behavior.
11. **Footer:** structured navy footer (brand blurb, services links, contacts, bottom bar with
    year and hours).

## Technical Approach

- Files: `index.html`, `css/styles.css`, `js/main.js` — same three-file static structure.
- **CSS:** rework `:root` design tokens (colors, radii, shadows, gradients) and restyle all
  component classes to the new system. This is the bulk of the work.
- **HTML:** adjust markup only where structure changes — add the utility bar, convert the hero
  visual into the request-card form, convert the brands tags into a divided strip. Other sections
  keep their markup and get new styles.
- **JS:** `js/main.js` keeps its existing responsibilities — nav toggle, scroll reveal, footer
  year injection, and form→mailto submission. The hero request card reuses the same
  `data-mailto` form handler as the contact form.
- **Hosting:** unchanged (GitHub Pages, `.nojekyll`).

## Acceptance Criteria

- Orange is fully removed; navy + teal applied consistently across all sections.
- Corner radii and borders reflect the sharper, hairline-bordered shape language.
- Utility bar, navy hero with grid texture, and hero request-card are present and functional.
- Hero request-card and contact form both submit via the existing mailto logic.
- No invented numbers/ratings/claims anywhere on the page.
- All existing content (services, prices, contacts, brands) is preserved.
- Layout is responsive (hero single-column on mobile; utility bar simplified) and respects
  `prefers-reduced-motion`.
- Focus states visible; color contrast adequate for accent-on-navy and accent-on-white.
```
