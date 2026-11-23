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

The test checks that the production HTML references built assets through relative paths and that those assets are present in `dist/`.

## GitHub Pages

1. Push the site to the repository's default branch. The workflow builds on pushes and publishes only from that default branch.
2. In the repository, open **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**.
3. Check the **Actions** tab for the deployment URL.

The Vite build uses relative asset URLs, so it works from a GitHub Pages project subpath as well as a root domain.
