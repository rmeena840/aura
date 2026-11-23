# Aura Homoeos

A responsive static website for Aura Homoeos, built with Vite and Three.js and published through GitHub Pages.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Local development

```sh
npm install
npm run dev
```

## Build and test

```sh
npm run build
npm test
npm run preview
```

The tests check that the production HTML and its required assets and clinic details are present in `dist/`.

## 3D motion and fallbacks

The leafy hero and two generic medicine illustrations use one shared Three.js scene. The Our Approach bottle sits left of the copy on wider screens and rotates in place while visible. The practitioner jar stands unlabelled, without a surrounding card, and stays still. All three visuals stay anchored to their content as the page scrolls naturally.

Static SVG illustrations replace the 3D visuals when reduced motion is requested or WebGL 2 is unavailable, so the clinic information and links remain usable.

## GitHub Pages

1. Push the site to the repository's default branch. The workflow builds on pushes and publishes only from that default branch.
2. In the repository, open **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**.
3. Check the **Actions** tab for the deployment URL.

The Vite build uses relative asset URLs, so it works from a GitHub Pages project subpath as well as a root domain.
