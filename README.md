# Hypedrl demo store

    index.html  admin.html  css/style.css  js/{store,app,fx,admin}.js
    vercel.json  netlify.toml  .nojekyll

## Run locally
Open `index.html`, or run `python -m http.server` and visit http://localhost:8000.

## Admin
Login `demo` / `demo123`. This is **not secure authentication**. Data lives in this browser's localStorage only, so edits are not visible to other visitors.

## Deploy
Push the folder contents (including `.nojekyll`) to the root of a GitHub repository.
- **Vercel:** New Project → import repo → preset "Other", no build command → Deploy.
- **Netlify:** Add new site → import repo (publish directory `.`, no build), or drag the folder onto Netlify Drop.
- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.

## Notes
Motion uses WebGL (Three.js r128). WebGPU is not used: it needs module builds, which conflicts with the single script tag and opening by file.
Product images are generated SVG illustrations. There is no checkout.
