# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## SEO

- Production URL: `https://blogdeirene.netlify.app/`
- `public/robots.txt` blocks `/log-in`, `/new-post` y `/edit-post/` and points to the sitemap.
- `public/sitemap.xml` lists the canonical home page.
- Per-page metadata (title, description, canonical, Open Graph, Twitter cards and JSON-LD) is managed with the `usePageMeta` hook in `src/hooks/`.
- Site-wide constants live in `src/constants/site.js`.
