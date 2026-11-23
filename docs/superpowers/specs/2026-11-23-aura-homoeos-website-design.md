# Aura Homoeos Website Design

## Intent

Create a polished, mobile-friendly website for Aura Homoeos that helps prospective patients understand the clinic's homeopathic care, see its daily hours, and reach the clinic by phone, map, or Instagram. The site will be hosted as a static website on GitHub Pages.

## Goals

- Present Dr. Jyoti Kanwat's credentials and clinic information clearly.
- Explain that the clinic offers homeopathic consultation and treatment without inventing a detailed treatment catalog or making efficacy claims.
- Make the daily hours, phone number, address, map, and Instagram easy to find and use.
- Use a distinctive but calm 3D motion treatment that remains usable on mobile and for visitors who prefer reduced motion.
- Build and deploy as static files suitable for GitHub Pages.

## Non-goals

- Online appointment booking, patient accounts, payments, or a backend.
- A diagnosis or condition-by-condition treatment list, testimonials, or claims of guaranteed outcomes.
- An embedded map or third-party tracking.

## Anti-goals

- Medical promises, unsupported treatment claims, or content implying that homeopathy replaces urgent or conventional medical care.
- Heavy, continuous 3D effects that interfere with reading, navigation, battery life, or accessibility.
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
- No existing website code or brand assets are present in the project folder. Use a simple, original typographic identity rather than copying the prescription artwork.
- The site should remain useful if WebGL is unavailable or motion is reduced.

## Approaches considered

1. **Static HTML/CSS with CSS-driven 3D effects:** smallest runtime and simplest deployment, but does not provide the requested richer 3D centerpiece.
2. **Vite + Three.js:** provides a real, small 3D hero scene while compiling to static assets for GitHub Pages. **Selected by the user** for its balance of 3D motion and deployment simplicity.
3. **React Three Fiber plus animation libraries:** offers component abstractions and a broader animation ecosystem, but adds complexity and dependencies that are not needed for this single-page site.

## Proposed design

- Build a single-page site with Vite and Three.js; use plain HTML, CSS, and JavaScript for page content and interactions. Avoid a second animation library: Three.js owns the 3D scene, while CSS handles simple interface transitions.
- Use a warm, calm visual direction: light ivory backgrounds, deep botanical green, and a muted brass accent, with generous whitespace and readable type.
- The opening section will pair a clear clinic headline and primary contact action with a lightweight, original Three.js botanical/medicine-inspired composition. The canvas is decorative; it must not obscure content or block interaction.
- Follow with a short, factual care introduction, a practitioner profile using only the supplied credentials, an hours panel, and a location/contact section. Show the phone as a tap-to-call link and provide direct links to Google Maps and Instagram.
- Keep the hours and contact actions visible and easy to reach on narrow screens. Use semantic headings, visible keyboard focus, descriptive link labels, and sufficient contrast.
- Respect `prefers-reduced-motion`; avoid scroll-jacking and continuous high-cost animation. Provide a graceful non-WebGL and reduced-motion presentation.
- Configure Vite output for GitHub Pages, including repository subpath-safe asset URLs. Include the build and local preview commands and concise deployment guidance with the project.

## Builder decisions

- Exact section copy, component organization, and scene geometry are left to the builder, provided all health-related text remains factual and restrained.
- The builder may choose responsive breakpoints and a low-cost rendering strategy consistent with the goals and accessibility constraints.
- No custom domain or GitHub Actions workflow is specified; keep deployment instructions compatible with GitHub Pages without assuming a repository name.
