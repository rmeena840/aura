# Aura Homoeos Branding and Scroll-Linked Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Use the prescription's sprout-and-bottle mark without its enclosing arch, restore the 3D leafy hero, and make a procedural medicine vial follow native page scrolling.

**Architecture:** Keep the existing Vite/Three.js application and clinic content. Reuse one transparent SVG clinic mark for the header, footer, and favicon. Render the leafy hero and scroll-linked vial in one full-viewport Three.js scene; align the plant to the hero element and map the vial to document scroll progress. Static SVG artwork replaces both objects when motion is reduced or WebGL is unavailable.

**Tech Stack:** Vite, vanilla JavaScript, Three.js, HTML, CSS, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md`

## Global Constraints

- The site must be deployable on GitHub Pages.
- Clinic hours remain every day, 9:30 AM–12:30 PM and 7:00 PM–9:00 PM.
- Preserve the supplied clinic facts and destinations: Dr. Jyoti Kanwat (B.H.M.S.), Reg. No. 8955; 16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur, Rajasthan 302039; 8003510073; `https://maps.app.goo.gl/PMdwdZ1W32cDrYLd8`; `https://www.instagram.com/aurahomoeos/`.
- The prescription provides a black line-art mark at its upper-left: a sprout and medicine bottle inside an arch. Use the sprout and bottle but omit the arch; do not copy the prescription layout or its patient form.
- The site uses an ivory background, deep botanical green, and muted brass. Logo fills/strokes should use these theme colors instead of black.
- Continue with Vite and Three.js; no additional animation library is required for a single scroll-linked object.
- Use one WebGL renderer for the hero plant and scroll-linked vial. Do not pin sections, scroll-jack, block text or actions, or rely on hosted 3D assets.
- The page must remain useful if WebGL is unavailable or motion is reduced.

## Review Focus

- A document shorter than the viewport has no scroll range: progress must stay at `0`; test in `tests/scroll-progress.test.js`.
- Browser overscroll or an out-of-range scroll offset must not move the vial beyond its path: progress must clamp to `[0, 1]`; test the top and bottom clamps in `tests/scroll-progress.test.js`.
- Native scrolling must move only the vial down its rail while the leaf stays aligned to the naturally scrolling hero: verify top, middle, and bottom in the production preview.
- Reduced-motion preference must disable both the leaf sway and vial movement and show both static illustrations: verify with browser media emulation.
- Unsupported WebGL and a 320px-wide viewport must retain visible static art, separated header/navigation, accessible clinic actions, and no horizontal overflow: verify in the browser preview.

---

## File Structure

- Modify `index.html` — use the prescription mark in the header/footer and favicon; provide hero fallback art and the fixed shared-scene container.
- Create `public/aura-mark.svg` — transparent theme-colored clinic mark, traced from the prescription without the enclosing arch.
- Create `public/hero-plant.svg` — static botanical illustration for reduced-motion and WebGL fallbacks.
- Create `public/remedy-vial.svg` — static medicine illustration for reduced-motion and WebGL fallbacks.
- Delete `public/favicon.svg` — remove the obsolete generic icon after switching the page to the clinic mark asset.
- Modify `src/main.js` — initialize and clean up the document-level shared scene using the existing page lifecycle.
- Modify `src/scene.js` — construct and dispose the plant and vial; render on coalesced scroll/resize updates, with the plant's idle sway only while the hero is visible.
- Create `src/scroll-progress.js` — pure, clamped document-scroll progress calculation.
- Modify `src/styles.css` — style the transparent fixed rail, static hero fallbacks, logo mark, responsive header, and reduced-motion behavior.
- Create `tests/scroll-progress.test.js` — Node tests for scroll-range and clamp behavior.
- Modify `tests/build-smoke.test.js` — assert the built page references the shared brand mark and static fallback assets.
- Modify `README.md` — briefly describe the shared 3D scene and static fallbacks.

### Task 1: Replace the monogram with the prescription mark

**Files:**
- Create: `public/aura-mark.svg`
- Modify: `index.html`
- Modify: `src/styles.css`
- Modify: `tests/build-smoke.test.js`
- Delete: `public/favicon.svg`

**Interfaces:**
- `index.html` references `./aura-mark.svg` for the header mark, footer mark, and SVG favicon.
- The decorative logo `<img>` elements have empty alt text; the adjacent clinic name remains the accessible brand label.

- [x] **Step 1: Write the failing production-output assertion**

  Update `tests/build-smoke.test.js` to assert that the built HTML uses `aura-mark.svg` for its favicon and both brand images, and that `dist/aura-mark.svg` exists.

- [x] **Step 2: Run the test to verify it fails**

  Run: `npm run build && npm test`

  Expected: build succeeds; the smoke test fails because the current page and production output still use the old AH/favicon assets.

- [x] **Step 3: Add the shared theme-colored mark**

  Create `public/aura-mark.svg` as a transparent vector of the prescription's sprout-and-bottle silhouette, using `#355545` and `#80633f`. Replace the header/footer AH text in `index.html` with decorative `<img>` elements pointing to this asset, use it for the favicon, and remove the obsolete generic `public/favicon.svg`.

- [x] **Step 4: Run the test to verify it passes**

  Run: `npm run build && npm test`

  Expected: production HTML contains the shared mark references and the smoke test passes.

- [x] **Step 5: Commit the logo change**

  ```bash
  git add index.html src/styles.css public/aura-mark.svg public/favicon.svg tests/build-smoke.test.js
  git commit -m "feat: use prescription mark for clinic branding" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```

### Task 2: Restore the 3D hero and link the vial to page scroll

**Files:**
- Create: `src/scroll-progress.js`
- Create: `tests/scroll-progress.test.js`
- Create: `public/hero-plant.svg`
- Create: `public/remedy-vial.svg`
- Modify: `public/aura-mark.svg`
- Modify: `src/scene.js`
- Modify: `src/main.js`
- Modify: `index.html`
- Modify: `src/styles.css`
- Modify: `tests/build-smoke.test.js`

**Interfaces:**
- `getDocumentScrollProgress(scrollTop, scrollHeight, viewportHeight)` in `src/scroll-progress.js` returns a number from `0` to `1`; it returns `0` when the document has no positive scroll range.
- `initScrollScene(sceneContainer, fallbackContainer)` in `src/scene.js` returns a cleanup function and owns the shared plant/vial scene, scroll listener, resize observer, renderer, resources, and WebGL fallback state.
- `src/main.js` initializes one scene using `[data-scroll-scene]` and the hero's `[data-remedy-fallback]`.

- [x] **Step 1: Write the failing progress tests**

  In `tests/scroll-progress.test.js`, add focused tests asserting:
  - top, half, and bottom offsets produce `0`, `0.5`, and `1`;
  - a short document produces `0`;
  - negative and beyond-bottom offsets clamp to `0` and `1`.

- [x] **Step 2: Write failing production-output assertions**

  Extend `tests/build-smoke.test.js` to assert that the built HTML contains the `[data-scroll-scene]` container and references `remedy-vial.svg`, and that `dist/remedy-vial.svg` exists.

- [x] **Step 3: Run the progress tests to verify they fail**

  Run: `node --test tests/scroll-progress.test.js`

  Expected: FAIL because `src/scroll-progress.js` does not yet export `getDocumentScrollProgress`.

- [x] **Step 4: Implement the scroll-progress helper**

  Add `getDocumentScrollProgress(scrollTop, scrollHeight, viewportHeight)` to `src/scroll-progress.js`. Calculate the maximum scroll range as `scrollHeight - viewportHeight`, return `0` for a non-positive range, otherwise clamp the ratio of `scrollTop` to that range to `[0, 1]`.

- [x] **Step 5: Run the progress tests**

  Run: `node --test tests/scroll-progress.test.js`

  Expected: all progress mapping and clamp tests pass.

- [x] **Step 6: Run the production-output test to verify it fails**

  Run: `npm run build && npm test`

  Expected: progress tests pass, but the smoke test fails because the page does not yet include the scroll-scene container or remedy fallback asset.

- [x] **Step 7: Add a regression assertion for the restored hero fallback**

  Extend `tests/build-smoke.test.js` to assert that the built hero references `hero-plant.svg` and that `dist/hero-plant.svg` exists. Order this assertion before the scroll-scene assertion so the current missing-plant failure is explicit.

- [x] **Step 8: Run the production-output regression test**

  Run: `npm run build && npm test`

  Expected: progress tests and the production smoke test pass after the hero fallback is added.

- [x] **Step 9: Restore the arch-free mark and static hero artwork**

  Remove the enclosing curve from `public/aura-mark.svg` while preserving the sprout and bottle paths. Create `public/hero-plant.svg`; add it to `.hero__visual` with `alt=""` next to the existing remedy fallback image.

- [x] **Step 10: Build the shared Three.js scene**

  In `src/scene.js`, keep `initScrollScene(sceneContainer, fallbackContainer)` as the scene lifecycle boundary. Build the earlier leafy stem/orb composition and the remedy vial in the same Three.js `Scene` and `WebGLRenderer`. Position the plant from the hero element's viewport rectangle so it scrolls naturally with the page; use `IntersectionObserver` to run its subtle idle sway only while the hero is visible. Map `getDocumentScrollProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight)` to the vial's vertical rail path and restrained rotation. Coalesce scroll/resize renders; stop the idle loop for reduced motion, a hidden tab, or an offscreen hero. Keep resource and listener cleanup in the returned disposer.

- [x] **Step 11: Connect static fallbacks and responsive layout**

  Show both static images when reduced motion is requested or WebGL initialization fails. Keep the single fixed canvas pointer-events-none behind interactive page content; reserve the right rail so it cannot cover text/actions. At widths up to 380px, put navigation on a separate header row with at least 8px of separation from the brand.

- [x] **Step 12: Run the production-output test**

  Run: `npm run build && npm test`

  Expected: the smoke test finds the emitted clinic mark, hero plant, and remedy vial assets; all scroll-progress tests pass.

- [x] **Step 13: Verify scroll, fallback, and accessibility behavior**

  Run: `npm run dev -- --host 127.0.0.1`, then inspect the page in a browser at 320px, 375px, and desktop width. Confirm one canvas contains both 3D objects; the leaf stays aligned with the hero and the vial reaches the top, middle, and bottom of its rail without pinning content. Emulate reduced motion and make WebGL context creation fail; both modes must show static hero art. At 320px, confirm the header has at least 8px of brand/navigation separation, no horizontal overflow, and all contact actions remain reachable by keyboard.

- [x] **Step 14: Commit the shared scene**

  ```bash
  git add index.html src/main.js src/scene.js src/scroll-progress.js src/styles.css public/aura-mark.svg public/hero-plant.svg public/remedy-vial.svg tests/scroll-progress.test.js tests/build-smoke.test.js docs/superpowers/plans/2026-11-23-aura-scroll-linked-branding.md
  git commit -m "feat: share hero plant and scroll-linked vial scene" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```

### Task 3: Update documentation and verify the production site

**Files:**
- Modify: `README.md`
- Modify: `docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md`

**Interfaces:**
- `npm test` remains the Node.js built-in test runner.
- The production smoke test checks that emitted assets used by the page exist under `dist/`.

- [ ] **Step 1: Document the new visual behavior**

  Update `README.md` to note that the Three.js leafy hero and scroll-linked medicine vial share one renderer, and that reduced-motion or WebGL fallback uses static hero illustrations.

- [ ] **Step 2: Verify build and tests**

  Run: `npm run build && npm test`

  Expected: Vite builds relative GitHub Pages assets and all Node tests pass.

- [ ] **Step 3: Verify the production preview**

  Run: `npm run preview -- --host 127.0.0.1`, then inspect the production preview at desktop and mobile widths.

  Expected: the arch-free clinic mark loads in the header/footer and favicon; the leafy hero, scroll motion, static fallbacks, clinic facts, and phone/map/Instagram links work as specified.

- [ ] **Step 4: Commit documentation and final checks**

  ```bash
  git add README.md docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md
  git commit -m "docs: describe shared clinic 3d scene" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```
