# Aura Homoeos Medicine Visuals Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the scrollbar-following vial and practitioner monogram with unlabelled, section-anchored medicine visuals while keeping the leafy hero and enlarging the clinic logo.

**Architecture:** Keep one transparent Three.js renderer for the hero plant and two medicine visuals. Anchor each model to its page section, rotate the Our Approach model only while visible, and remove scroll-progress movement and the right-side rail. Static SVG art remains available for reduced motion and unavailable WebGL.

**Tech Stack:** Vite, vanilla JavaScript, Three.js, HTML, CSS, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md`

## Global Constraints

- The site must be deployable on GitHub Pages.
- Clinic hours remain every day, 9:30 AM–12:30 PM and 7:00 PM–9:00 PM.
- Preserve the supplied clinic facts and destinations: Dr. Jyoti Kanwat (B.H.M.S.), Reg. No. 8955; 16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur, Rajasthan 302039; 8003510073; `https://maps.app.goo.gl/PMdwdZ1W32cDrYLd8`; `https://www.instagram.com/aurahomoeos/`.
- Do not display medicine/remedy names or a condition list; keep the care copy general and avoid outcome guarantees.
- Use one Three.js renderer; do not move a medicine along the scrollbar, pin sections, scroll-jack, or block page interaction.
- Use the supplied sprout-and-bottle mark without its enclosing arch, recolored in `#355545` and `#80633f`.
- Keep the page usable with reduced motion and when WebGL is unavailable.
- Preserve relative Vite asset URLs for GitHub Pages project subpaths.

## Review Focus

- Native scrolling must move the page sections naturally, with no separate scrollbar rail or vial; the medicine models stay aligned to their section targets. Verify at the top, Our Approach, and practitioner sections in the production preview.
- Reduced motion must show static hero and medicine art, with no visible 3D animation. Verify by emulating `prefers-reduced-motion: reduce`.
- If WebGL 2 is unavailable, the static art and all clinic content must remain visible. Verify by making WebGL context creation fail in the browser.
- At 320px and 375px, the enlarged mark, navigation, medicine art, and contact actions must fit without horizontal overflow or overlap. Verify in the production preview.
- Clinic hours, credentials, phone, map, Instagram, and general non-promissory copy must remain accurate; no remedy names or disease list may appear. Assert the exact clinic facts in the production smoke test and inspect the built page.

---

### Task 1: Replace scroll-following vial with section-anchored medicine visuals

**Files:**
- Create: `docs/superpowers/plans/2026-11-23-aura-medicine-visuals.md`
- Modify: `index.html`
- Modify: `src/main.js`
- Modify: `src/scene.js`
- Modify: `src/styles.css`
- Modify: `tests/build-smoke.test.js`
- Create: `public/approach-medicine.svg`
- Create: `public/practitioner-medicine.svg`
- Delete: `src/scroll-progress.js`
- Delete: `tests/scroll-progress.test.js`
- Delete: `public/remedy-vial.svg`

**Interfaces:**
- `index.html` provides one `[data-scroll-scene]` container and three `[data-scene-target]` elements with values `hero`, `approach`, and `practitioner`. Each target contains an `alt=""` static fallback image.
- `initScrollScene(sceneContainer, targets)` in `src/scene.js` receives `{ hero, approach, practitioner }` HTMLElement targets and returns one cleanup function.
- The scene positions its plant and medicine models from the corresponding target rectangles; it uses scroll only to keep those anchors aligned to naturally scrolling content, never to move a standalone vial.

- [ ] **Step 1: Write failing production-output assertions**

  Update `tests/build-smoke.test.js` to assert that built HTML:
  - contains exactly one shared scene and targets for `hero`, `approach`, and `practitioner`;
  - contains no `[data-scene-rail]` or `doctor-card__monogram`;
  - references `approach-medicine.svg` and `practitioner-medicine.svg`;
  - emits both medicine fallback assets under `dist/`.

- [ ] **Step 2: Run the production-output test to verify it fails**

  Run: `npm run build && npm test`

  Expected: build succeeds; the smoke test fails because the current page still has the scroll rail and practitioner monogram and does not include both new medicine fallbacks.

- [ ] **Step 3: Add the section targets and static medicine fallbacks**

  In `index.html`, remove the fixed scene rail and hero vial fallback, replace the practitioner JK monogram with a medicine visual target, and add an Our Approach medicine visual target. Create distinct unlabeled SVG fallbacks in `public/approach-medicine.svg` and `public/practitioner-medicine.svg`; keep the hero plant fallback.

- [ ] **Step 4: Refactor the shared scene to anchor all three visuals**

  Change `initScrollScene` in `src/scene.js` to accept the three targets, keep the plant aligned to the hero, and add a generic medicine model to each medicine target. Rotate only the Our Approach model, and only while that target is visible and motion is not reduced. Keep the practitioner model still. Coalesce scroll and resize renders for anchor alignment; continue the idle animation loop only while the hero or rotating medicine is visible. On reduced motion or WebGL initialization failure, show all three static images. Preserve cleanup and fallback behavior.

- [ ] **Step 5: Connect the scene targets and remove scroll-progress code**

  In `src/main.js`, resolve the three named targets and initialize the shared scene when all required elements exist. Remove `getDocumentScrollProgress`, its tests, the obsolete `remedy-vial.svg`, and all scroll-rail-specific layout/reservation styles. Keep the transparent canvas pointer-events-none, above colored section backgrounds but below text/actions; ensure medicine models render only inside their reserved visual targets.

- [ ] **Step 6: Run build and tests**

  Run: `npm run build && npm test`

  Expected: the production smoke test finds all three targets and fallback assets, confirms the old rail/monogram are absent, and all remaining tests pass.

- [ ] **Step 7: Verify section anchoring and fallbacks in a browser**

  Inspect desktop and narrow layouts. Scroll through the hero, Our Approach, and practitioner sections; confirm each visual stays aligned to its section, the Our Approach model rotates in place, and no vial follows a separate rail. Emulate reduced motion and make WebGL context creation fail; both cases must show static art without hiding clinic content.

- [ ] **Step 8: Commit the scene replacement**

  ```bash
  git add docs/superpowers/plans/2026-11-23-aura-medicine-visuals.md index.html src/main.js src/scene.js src/styles.css tests/build-smoke.test.js public/approach-medicine.svg public/practitioner-medicine.svg public/remedy-vial.svg src/scroll-progress.js tests/scroll-progress.test.js
  git commit -m "feat: anchor medicine visuals to clinic sections" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```

### Task 2: Enlarge branding, update documentation, and verify production

**Files:**
- Modify: `docs/superpowers/plans/2026-11-23-aura-medicine-visuals.md`
- Modify: `src/styles.css`
- Modify: `README.md`
- Modify: `docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md`
- Modify: `tests/build-smoke.test.js`

**Interfaces:**
- Header clinic mark is 56px on desktop and 48px at widths up to 640px; footer mark is 46px.
- README describes the shared section-anchored scene, in-place medicine rotation, and static fallbacks without describing scrollbar motion.

- [ ] **Step 1: Add production-smoke assertions for retained clinic facts**

  Extend `tests/build-smoke.test.js` to assert the exact clinic hours, credentials, phone, map URL, and Instagram URL remain in built HTML.

- [ ] **Step 2: Enlarge the brand mark and tune responsive spacing**

  Update `src/styles.css` to use the specified header/footer mark sizes while retaining the separate navigation row at widths up to 380px. Keep the right-side rail padding removed and prevent logo or medicine art from overlapping content.

- [ ] **Step 3: Update the README for the approved interaction**

  Describe the leafy hero and two section-anchored medicine visuals in one Three.js scene, note that only the Our Approach medicine rotates in place, and document reduced-motion/WebGL static fallbacks. Do not list remedies or conditions.

- [ ] **Step 4: Run build and tests**

  Run: `npm run build && npm test`

  Expected: Vite emits relative GitHub Pages assets and all Node tests pass.

- [ ] **Step 5: Verify the production preview**

  Run: `npm run preview -- --host 127.0.0.1`, then inspect desktop, 375px, and 320px views. Confirm the logo is 56px/48px/46px at the specified breakpoints, the page has no horizontal overflow, the three visuals stay within their content targets, the old rail is absent, all clinic links work, and reduced-motion/WebGL fallbacks remain visible.

- [ ] **Step 6: Commit documentation and final checks**

  ```bash
  git add docs/superpowers/plans/2026-11-23-aura-medicine-visuals.md src/styles.css README.md docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md tests/build-smoke.test.js
  git commit -m "docs: describe section-anchored clinic visuals" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
  ```
