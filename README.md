# Anwar Abbas — Personal Portfolio

A React, TypeScript, Vite and Three.js portfolio.

## GitHub Pages deployment

The site is published at:

`https://muhammadanwarabbas2899-tech.github.io/mine-modern-portfolio/`

The `main` branch deploys automatically through GitHub Actions. The workflow runs the TypeScript build, Vitest suite and Vite production build before publishing `dist/` to GitHub Pages.

The Vite production base and React Router basename are configured for the repository subpath. The post-build script creates `dist/404.html` so client-side routes continue to load when opened or refreshed directly.

To enable publishing for the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
