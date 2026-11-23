# Aura Homoeos Website Design

## Intent

Create a polished, mobile-friendly website for Aura Homoeos that helps prospective patients understand the clinic's homeopathic care, see its daily hours, and reach the clinic by phone, map, or Instagram. The site is a static website for GitHub Pages.

The brand should use the sprout-and-bottle mark on the supplied prescription, without its enclosing arch and recolored in the website palette. Keep the 3D leafy hero, remove the vial that follows page scroll, and add unlabelled 3D medicine illustrations to the care and practitioner sections.

## Goals

- Present Dr. Jyoti Kanwat's credentials and clinic information clearly.
- Explain that the clinic offers homeopathic consultation and treatment without inventing a detailed treatment catalog or making efficacy claims.
- Make the daily hours, phone number, address, map, and Instagram easy to find and use.
- Reuse the prescription's sprout-and-bottle logo mark in the header, footer, and favicon, omit its enclosing curve, and recolor it to the site's botanical green and muted brass.
- Keep the procedural 3D leafy hero composition and add an unlabelled, gently rotating medicine illustration to the care section.
- Replace the practitioner's JK monogram card with a second unlabelled homeopathic medicine illustration.
- Place the rotating Our Approach medicine illustration to the left of the care copy on wide screens.
- Show only the unlabelled practitioner medicine illustration, without an enclosing card or frame.
- Increase the clinic logo's display size in the header and footer.
- Keep the existing general care copy; do not add a disease list or promise that conditions can be resolved.
- Keep the page usable on mobile, with reduced motion, and when WebGL is unavailable.
- Build and deploy as static files suitable for GitHub Pages.

## Non-goals

- Online appointment booking, patient accounts, payments, or a backend.
- A diagnosis or condition-by-condition treatment list, testimonials, or claims of guaranteed outcomes.
- An embedded map or third-party tracking.
- Pinning sections, scroll-jacking, replacing the browser's native scrollbar, or moving an illustration along the scrollbar.

## Anti-goals

- Medical promises, unsupported treatment claims, or content implying that homeopathy replaces urgent or conventional medical care.
- Heavy continuous animation that interferes with reading, navigation, battery life, or accessibility.
- A scroll-following object that blocks text or calls to action.
- Requiring a server at runtime or relying on a hosted 3D asset.

## Constraints and source information

- The site must be deployable on GitHub Pages.
- Clinic details come from the supplied prescription image and user message:
  - **Clinic:** Aura Homoeos
  - **Practitioner:** Dr. Jyoti Kanwat (B.H.M.S.), Reg. No. 8955
  - **Address:** 16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur, Rajasthan 302039
  - **Phone:** 8003510073
  - **Hours:** Every day, 9:30 AM–12:30 PM and 7:00 PM–9:00 PM. The user confirmed the morning session ends at 12:30 PM.
  - **Map:** https://maps.app.goo.gl/PMdwdZ1W32cDrYLd8
  - **Instagram:** https://www.instagram.com/aurahomoeos/
- The prescription provides a black line-art mark at its upper-left: a sprout and medicine bottle inside an arch. Use the sprout and bottle but omit the arch; do not copy the prescription layout or its patient form.
- The site uses an ivory background, deep botanical green, and muted brass. Logo fills/strokes should use these theme colors instead of black.
- The existing implementation uses Vite and Three.js. Continue with those dependencies; no additional animation library is required for the small number of procedural objects.
- Do not display medicine/remedy names or a condition list; keep the care copy general and avoid outcome guarantees.
- The page must remain useful if WebGL is unavailable or motion is reduced.

## Approaches considered

### Logo

1. **Trace only the sprout and bottle into a transparent SVG and apply the theme palette. Selected by the user.** This keeps the clinic mark crisp at every size, omits the enclosing curve as requested, and reuses one source for the header, footer, and favicon.
2. **Crop and colorize the prescription bitmap.** This preserves the pixels exactly, but the small raster mark and white paper background are harder to use cleanly at different sizes.
3. **Keep the current "AH" monogram.** It is the simplest option, but does not meet the request to use the logo from the prescription.

### Scroll-linked motion

1. **One shared Three.js scene for the leafy hero and two medicine illustrations. Selected by the user.** Keep one renderer, align each object to its content section, rotate the care-section medicine gently only while visible, and remove all scroll-following movement.
2. **Separate Three.js renderers for the hero and each medicine illustration.** This keeps the card scenes independent, but adds WebGL contexts and lifecycle/performance costs.
3. **Static medicine illustrations.** This is lighter, but does not meet the request for a rotating 3D medicine view.

## Proposed design

- Keep the one-page Vite site and one Three.js renderer/context for the leafy hero and both medicine illustrations.
- Replace the "AH" marks with a transparent SVG of only the sprout and bottle from the supplied prescription. Recolor its paths with the deep green and muted brass; use the same arch-free mark as the favicon.
- Keep the logo mark arch-free and increase its size in the header and footer while preserving responsive spacing.
- Keep the original procedural leafy hero composition with its subtle orbs/rings and gentle idle sway. Align it to the hero visual as that section moves with the page; stop its idle loop when the hero is offscreen or motion is reduced.
- Remove the fixed medicine rail and all scroll-progress-driven vial movement.
- Add one unlabelled, procedural glass medicine bottle with globules to the left of the care/Our Approach copy on wide screens. It rotates gently in place only while that section is visible and motion is not reduced.
- Replace the JK practitioner-card monogram with a second unlabelled homeopathic medicine illustration, shown by itself without an enclosing card or frame, and stationary unless the user prefers otherwise.
- Keep content above the decorative layer, preserve comfortable card layouts on mobile, and ensure the 3D visuals never block text or actions.
- For `prefers-reduced-motion`, stop idle/rotation animation and show static leaf and medicine illustrations. When WebGL is unavailable, use the same illustrations and retain all page content.
- Preserve the existing clinic sections and their factual, restrained copy. Keep the phone as a tap-to-call link and use the exact supplied map and Instagram destinations.
- Continue to use semantic headings, visible keyboard focus, sufficient contrast, and relative Vite asset URLs for GitHub Pages.

### Visual sequence

```text
Header:           larger sprout-and-bottle mark, no enclosing curve
Top of page:      [headline] [leafy 3D hero]
Care section:     general care copy + gently rotating medicine illustration
Doctor section:   practitioner details + second medicine illustration (no JK monogram)
Visit section:    clinic hours, address, phone, map and Instagram links
```

## Builder decisions

- The exact SVG path geometry may be traced from the supplied crop, while preserving its sprout-and-bottle silhouette, omitting the arch, and using only the two theme colors.
- Medicine illustrations are generic and carry no remedy/product labels. The rotating care-section object should be understated and stop when offscreen or reduced motion is requested.
- The shared scene should use on-demand rendering for layout changes and run idle/rotation animation only while the relevant section is visible and reduced motion is not requested.
- Responsive thresholds and the low-cost WebGL rendering strategy are left to the builder within the accessibility and performance constraints.
- No custom domain or repository name is specified; deployment must remain compatible with GitHub Pages project subpaths.
