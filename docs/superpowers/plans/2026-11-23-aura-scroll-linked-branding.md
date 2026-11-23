# Aura Homoeos Branding and Scroll-Linked Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the temporary AH monogram with the prescription's theme-colored clinic mark and make a procedural 3D remedy vial follow native page scrolling.

**Architecture:** Keep the existing Vite/Three.js application and clinic content. Reuse one transparent SVG clinic mark for the header, footer, and favicon; render a procedural vial in a fixed decorative canvas whose position is mapped from document scroll progress, with a static SVG fallback for reduced motion or unavailable WebGL.

**Tech Stack:** Vite, vanilla JavaScript, Three.js, HTML, CSS, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md`

## Global Constraints

- The site must be deployable on GitHub Pages.
- Clinic hours remain every day, 9:30 AM–12:30 PM and 7:00 PM–9:00 PM.
- Preserve the supplied clinic facts and destinations: Dr. Jyoti Kanwat (B.H.M.S.), Reg. No. 8955; 16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur, Rajasthan 302039; 8003510073; `https://maps.app.goo.gl/PMdwdZ1W32cDrYLd8`; `https://www.instagram.com/aurahomoeos/`.
- The prescription provides a black line-art mark at its upper-left: an arch around a sprout and medicine bottle. Use that mark only; do not copy the prescription layout or its patient form.
- The site uses an ivory background, deep botanical green, and muted brass. Logo fills/strokes should use these theme colors instead of black.
- Continue with Vite and Three.js; no additional animation library is required for a single scroll-linked object.
- The page must remain useful if WebGL is unavailable or motion is reduced.
- Do not pin sections, scroll-jack, block text or actions, or rely on hosted 3D assets.

## Review Focus

- A document shorter than the viewport has no scroll range: progress must stay at `0`; test in `tests/scroll-progress.test.js`.
- Browser overscroll or an out-of-range scroll offset must not move the vial beyond its path: progress must clamp to `[0, 1]`; test the top and bottom clamps in `tests/scroll-progress.test.js`.
- Native scrolling must move the vial from the top to the bottom of its rail without pinning a section: verify at top, middle, and bottom in the production preview.
- Reduced-motion preference must show the static hero vial and disable scroll-following movement: verify with browser media emulation.
- Unsupported WebGL and a 320px-wide viewport must retain a visible static medicine visual, accessible clinic actions, and no horizontal overflow: verify in the browser preview.

---

## File Structure

- Modify `index.html` — use the prescription mark in the header/footer and favicon; add the static medicine fallback and fixed scroll-scene container.
- Create `public/aura-mark.svg` — transparent theme-colored vector clinic mark, traced from the supplied prescription emblem.
- Create `public/remedy-vial.svg` — static, accessible-hidden medicine illustration used for reduced-motion and WebGL fallbacks.
- Delete `public/favicon.svg` — remove the obsolete generic icon after switching the page to the clinic mark asset.
- Modify `src/main.js` — initialize and clean up the document-level scroll scene using the existing page lifecycle.
- Modify `src/scene.js` — construct and dispose the procedural 3D remedy vial; render on coalesced scroll/resize updates, not an idle animation loop.
- Create `src/scroll-progress.js` — pure, clamped document-scroll progress calculation.
- Modify `src/styles.css` — style the transparent fixed rail, static hero fallback, logo mark, and responsive/reduced-motion behavior.
- Create `tests/scroll-progress.test.js` — Node tests for scroll-range and clamp behavior.
- Modify `tests/build-smoke.test.js` — assert the built page references the shared brand mark and static fallback assets.
- Modify `README.md` — briefly describe the scroll-linked vial and reduced-motion/static fallback.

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

- [ ] **Step 1: Write the failing production-output assertion**

  Update `tests/build-smoke.test.js` to assert that the built HTML uses `aura-mark.svg` for its favicon and both brand images, and that `dist/aura-mark.svg` exists.

- [ ] **Step 2: Run the test to verify it fails**

  Run: `npm run build && npm test`

  Expected: build succeeds; the smoke test fails because the current page and production output still use the old AH/favicon assets.

- [ ] **Step 3: Add the shared theme-colored mark**

  Create `public/aura-mark.svg` as a transparent vector of the prescription's arch, sprout, and vial silhouette, using `#355545` and `#80633f`. Replace the header/footer AH text in `index.html` with decorative `<img>` elements pointing to this asset, use it for the favicon, and remove the obsolete generic `public/favicon.svg`.

- [ ] **Step 4: Run the test to verify it passes**

  Run: `npm run build && npm test`

  Expected: production HTML contains the shared mark references and the smoke test passes.

- [ ] **Step 5: Commit the logo change**

  ```bash
  git add index.html src/styles.css public/aura-mark.svg public/favicon.svg tests/build-smoke.test.js
  git commit -m "feat: use prescription mark for clinic branding" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```

### Task 2: Make the 3D remedy vial follow native scroll

**Files:**
- Create: `src/scroll-progress.js`
- Create: `tests/scroll-progress.test.js`
- Create: `public/remedy-vial.svg`
- Modify: `src/scene.js`
- Modify: `src/main.js`
- Modify: `index.html`
- Modify: `src/styles.css`
- Modify: `tests/build-smoke.test.js`

**Interfaces:**
- `getDocumentScrollProgress(scrollTop, scrollHeight, viewportHeight)` in `src/scroll-progress.js` returns a number from `0` to `1`; it returns `0` when the document has no positive scroll range.
- `initScrollScene(sceneContainer, fallbackContainer)` in `src/scene.js` returns a cleanup function and owns the scroll listener, resize observer, renderer, scene resources, and WebGL fallback state.
- `src/main.js` initializes one scene using `[data-scroll-scene]` and the hero's `[data-remedy-fallback]`.

- [ ] **Step 1: Write the failing progress tests**

  In `tests/scroll-progress.test.js`, add focused tests asserting:
  - top, half, and bottom offsets produce `0`, `0.5`, and `1`;
  - a short document produces `0`;
  - negative and beyond-bottom offsets clamp to `0` and `1`.

- [ ] **Step 2: Write failing production-output assertions**

  Extend `tests/build-smoke.test.js` to assert that the built HTML contains the `[data-scroll-scene]` container and references `remedy-vial.svg`, and that `dist/remedy-vial.svg` exists.

- [ ] **Step 3: Run the progress tests to verify they fail**

  Run: `node --test tests/scroll-progress.test.js`

  Expected: FAIL because `src/scroll-progress.js` does not yet export `getDocumentScrollProgress`.

- [ ] **Step 4: Implement the scroll-progress helper**

  Add `getDocumentScrollProgress(scrollTop, scrollHeight, viewportHeight)` to `src/scroll-progress.js`. Calculate the maximum scroll range as `scrollHeight - viewportHeight`, return `0` for a non-positive range, otherwise clamp the ratio of `scrollTop` to that range to `[0, 1]`.

- [ ] **Step 5: Run the progress tests**

  Run: `node --test tests/scroll-progress.test.js`

  Expected: all progress mapping and clamp tests pass.

- [ ] **Step 6: Run the production-output test to verify it fails**

  Run: `npm run build && npm test`

  Expected: progress tests pass, but the smoke test fails because the page does not yet include the scroll-scene container or remedy fallback asset.

- [ ] **Step 7: Replace the idle hero scene with a scroll-scrubbed vial**

  Implement `initScrollScene(sceneContainer, fallbackContainer)` in `src/scene.js`. Build the vial and visible globules from local Three.js geometry/materials. Map `getDocumentScrollProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight)` to a top-to-bottom rail position and subtle rotation. Coalesce scroll updates with `requestAnimationFrame`; render on initial mount, scroll, and resize only. Keep the scene decorative and pointer-events-none. Dispose the renderer, geometries, materials, observer, pending frame, and listeners in the returned cleanup function.

- [ ] **Step 8: Add static fallback and connect the page**

  Add `public/remedy-vial.svg`, a decorative static vial matching the theme. Place it in the hero for reduced-motion and WebGL-fallback use; mark the hero visual with `[data-remedy-fallback]`; add the fixed `[data-scroll-scene]` container outside the page shell; update `src/main.js` to mount the scene and clean it up on page lifecycle events. In CSS, keep the canvas behind interactive page content, size the right rail responsively, show the static vial when motion is reduced or WebGL initialization fails, and ensure the rail does not cover mobile text or actions.

- [ ] **Step 9: Run the production-output test**

  Run: `npm run build && npm test`

  Expected: the smoke test finds the emitted remedy fallback asset and the progress tests pass.

- [ ] **Step 10: Verify scroll, fallback, and accessibility behavior**

  Run: `npm run dev -- --host 127.0.0.1`, then inspect the page in a browser at 320px, 375px, and desktop width. Scroll from top to bottom and confirm the vial follows page progress without pinning content. Emulate reduced motion and verify the static hero vial; make WebGL context creation fail and verify the same fallback. Tab through the page and check that all contact actions remain reachable and there is no horizontal overflow.

- [ ] **Step 11: Commit the scroll-linked scene**

  ```bash
  git add index.html src/main.js src/scene.js src/scroll-progress.js src/styles.css public/remedy-vial.svg tests/scroll-progress.test.js tests/build-smoke.test.js
  git commit -m "feat: scrub remedy vial along page scroll" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```

### Task 3: Update documentation and verify the production site

**Files:**
- Modify: `README.md`

**Interfaces:**
- `npm test` remains the Node.js built-in test runner.
- The production smoke test checks that emitted assets used by the page exist under `dist/`.

- [ ] **Step 1: Document the new visual behavior**

  Update `README.md` with a short note that the Three.js remedy vial follows native document scrolling and that reduced-motion or WebGL fallback uses a static hero illustration.

- [ ] **Step 2: Verify build and tests**

  Run: `npm run build && npm test`

  Expected: Vite builds relative GitHub Pages assets and all Node tests pass.

- [ ] **Step 3: Verify the production preview**

  Run: `npm run preview -- --host 127.0.0.1`, then inspect the production preview in a browser at desktop and mobile widths.

  Expected: the shared clinic mark loads in the header/footer and favicon; scroll motion, static fallbacks, supplied clinic facts, and phone/map/Instagram links work as specified.

- [ ] **Step 4: Commit documentation and final checks**

  ```bash
  git add README.md docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md docs/superpowers/plans/2026-11-23-aura-scroll-linked-branding.md
  git commit -m "docs: describe scroll-linked clinic visuals" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```
