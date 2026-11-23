# Aura Homoeos Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, animated Aura Homoeos clinic website that can be published on GitHub Pages.

**Architecture:** Use Vite to compile a semantic, single-page HTML/CSS/JavaScript site to static files. Three.js owns one decorative, procedural hero scene; CSS handles page styling and small UI transitions. A GitHub Actions workflow builds and publishes the static output.

**Tech Stack:** Vite, vanilla JavaScript, Three.js, HTML, CSS, Node.js built-in test runner, GitHub Pages Actions.

**Spec:** `docs/superpowers/specs/2026-11-23-aura-homoeos-website-design.md`

## Global Constraints

- The site must be deployable on GitHub Pages.
- **Hours:** Every day, 9:30 AM–12:30 PM and 7:00 PM–9:00 PM.
- **Practitioner:** Dr. Jyoti Kanwat (B.H.M.S.), Reg. No. 8955.
- **Address:** 16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur, Rajasthan 302039.
- **Phone:** 8003510073.
- **Map:** `https://maps.app.goo.gl/PMdwdZ1W32cDrYLd8`.
- **Instagram:** `https://www.instagram.com/aurahomoeos/`.
- Do not invent a detailed treatment catalog, make efficacy claims, or copy artwork from the prescription.
- The site must remain usable with reduced motion and when WebGL is unavailable.
- Avoid heavy continuous animation, scroll-jacking, runtime servers, and hosted 3D assets.

## Review Focus

- GitHub Pages project subpaths: built HTML and CSS must load assets through relative paths; verify in the build smoke test.
- WebGL unavailable: the page must retain its content and provide the static hero treatment; verify with a browser context that returns no WebGL context.
- Reduced-motion preference: the scene must not start its animation loop and CSS transitions must be reduced; verify with browser media emulation.
- Narrow viewport and keyboard use: no horizontal overflow and all actions remain focusable and visible; verify at 375px and by tab navigation.
- Clinic facts and actions: hours and contact details must match the spec, and phone, map, and Instagram links must point to the supplied destinations; verify in the browser preview.

---

## File Structure

- Create `package.json` — Vite scripts and `three` runtime dependency.
- Create `vite.config.js` — relative asset base for GitHub Pages project paths.
- Create `.gitignore` — exclude dependencies and build output.
- Create `index.html` — document metadata, accessible page structure, and app entry.
- Create `public/favicon.svg` — an original, lightweight clinic mark.
- Create `src/main.js` — initialize the decorative scene and coordinate page behavior.
- Create `src/scene.js` — Three.js scene lifecycle, resize handling, fallback, and reduced-motion behavior.
- Create `src/styles.css` — responsive visual system, accessible states, and non-WebGL hero fallback.
- Create `tests/build-smoke.test.js` — Node built-in test for production HTML and relative asset output.
- Create `.github/workflows/deploy.yml` — build and publish from the repository's default branch to GitHub Pages.
- Create `README.md` — local development, build, and Pages setup instructions.

### Task 1: Create the static site scaffold

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `.gitignore`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/styles.css`
- Create: `src/scene.js`

**Interfaces:**
- `index.html` loads `src/main.js` as its module entry and contains a semantic main element plus the hero scene container.
- `src/main.js` imports `src/styles.css` and calls `initHeroScene(container)` from `src/scene.js`.
- `initHeroScene(container: HTMLElement): () => void` initializes the hero scene and returns its cleanup function.

- [ ] **Step 1: Create the Vite package and relative deployment config**

  Add `dev`, `build`, and `preview` scripts to `package.json`; use Vite and Three.js as dependencies and set `vite.config.js` to `base: './'`.

- [ ] **Step 2: Add the minimal semantic page shell and module entry**

  Create `index.html`, `src/main.js`, `src/styles.css`, and `src/scene.js` with the interfaces above. Include page title and description metadata, and a hero container with a content layer separate from its decorative canvas.

- [ ] **Step 3: Run the initial build**

  Run: `npm install && npm run build`
  
  Expected: Vite produces `dist/index.html` and bundled assets without errors.

### Task 2: Add the clinic content and responsive interface

**Files:**
- Modify: `index.html`
- Modify: `src/styles.css`
- Create: `public/favicon.svg`

**Interfaces:**
- Reuse the hero container and semantic shell established in Task 1.
- Keep clinic copy and actionable links directly in semantic HTML; no client-side content framework is introduced.

- [ ] **Step 1: Add the clinic information and action links**

  Add a hero headline and primary call action, concise factual homeopathic care introduction, practitioner credentials, daily hours, address, phone, and links to the supplied map and Instagram URL. Use `tel:8003510073` for the phone action. Add an original favicon with a relative link. Do not list named conditions or promise outcomes.

- [ ] **Step 2: Style the responsive clinic page**

  Apply the warm ivory, botanical green, and muted brass palette; create clear responsive sections for care, practitioner, hours, and location/contact. Use visible focus styles, sufficient contrast, and a stacked layout at mobile widths. Add a `prefers-reduced-motion` rule to reduce CSS transitions and decorative movement.

- [ ] **Step 3: Verify the page content, responsive layout, and keyboard actions**

  Run: `npm run dev`, then inspect the local page in a browser at 375px and desktop width.
  
  Expected: supplied credentials, hours, address, and phone are visible; phone, map, and Instagram targets are exact; no horizontal overflow occurs at 375px; the primary actions are reachable by keyboard and show focus.

### Task 3: Implement the Three.js hero motion and fallbacks

**Files:**
- Modify: `src/scene.js`
- Modify: `src/main.js`
- Modify: `src/styles.css`

**Interfaces:**
- `initHeroScene(container: HTMLElement): () => void` remains the scene lifecycle boundary used by `src/main.js`.
- `src/scene.js` owns all Three.js resources and disposes them through the returned cleanup function.

- [ ] **Step 1: Build the procedural hero composition**

  Create a small botanical/medicine-inspired 3D composition from Three.js geometry and materials, with restrained movement and lighting. Cap pixel ratio at `1.5`, resize with the container, and avoid external model or texture downloads.

- [ ] **Step 2: Add WebGL and reduced-motion fallbacks**

  Detect reduced motion before starting the render loop. If no WebGL context is available, leave the content intact and reveal the CSS hero fallback. Ensure resize observers, animation frames, renderer, geometries, and materials are released when the page is disposed.

- [ ] **Step 3: Verify motion preferences and unsupported WebGL**

  Run: `npm run dev`, then use browser media emulation for `prefers-reduced-motion: reduce` and a browser context that makes `canvas.getContext('webgl2')` and `canvas.getContext('webgl')` return `null`.
  
  Expected: reduced-motion mode presents a static scene without a running animation loop; the no-WebGL mode displays the CSS fallback; clinic content and links remain usable in both.

### Task 4: Add GitHub Pages deployment and final production checks

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `tests/build-smoke.test.js`
- Create: `README.md`
- Modify: `package.json`

**Interfaces:**
- `npm test` runs `node --test`.
- `tests/build-smoke.test.js` checks the Vite production output under `dist/`.
- The workflow uploads the `dist/` artifact produced by `npm run build` and deploys only from the repository's default branch.

- [ ] **Step 1: Add the build-output smoke test**

  In `tests/build-smoke.test.js`, use `node:test` and Node filesystem APIs to assert that `dist/index.html` exists, includes the page title, and references emitted local scripts/styles through relative paths whose files exist under `dist/`. Update `package.json`'s `test` script to `node --test`.

- [ ] **Step 2: Add the Pages workflow and README**

  Configure a GitHub Actions workflow for push and manual dispatch, build with Node.js, run `npm test`, upload `dist/` as a Pages artifact, and guard deployment so only the repository default branch publishes. Document `npm install`, `npm run dev`, `npm test`, `npm run build`, and the GitHub Pages Actions source setting.

- [ ] **Step 3: Run the production build and test**

  Run: `npm run build && npm test`
  
  Expected: the production build succeeds and the smoke test passes.

- [ ] **Step 4: Verify the production preview**

  Run: `npm run preview -- --host 127.0.0.1`, then open the local preview in a browser.
  
  Expected: the generated site and relative assets load successfully; confirm the Review Focus checks from the header.
