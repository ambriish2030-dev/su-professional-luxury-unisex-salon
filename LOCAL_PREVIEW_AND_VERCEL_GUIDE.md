# S&U Salon Website — Local Preview & Vercel Guide

Stack: Vite 6 · React 18 · TypeScript · Tailwind 3 · React Router 6. Use Node 20 or newer.

## 1. Local preview
Run these inside `06_WEBSITE_FILES/` (PowerShell or Terminal):

```
npm ci            # installs exact versions from package-lock.json
npm run dev       # live preview at http://localhost:5173
```

Test the production build exactly as Vercel will serve it:

```
npm run build     # type-checks, then builds into dist/
npm run preview   # serves dist/ at http://localhost:4173
```

If you ever see odd install errors, delete `node_modules` and run `npm ci` again.
Do not copy `node_modules` between computers or upload it: it contains OS-specific binaries.

## 2. Vercel (when you decide to deploy)
`vercel.json` is already set up: it serves `index.html` for every route, so refreshing
`/gallery` or `/contact` works instead of returning a 404.

Project settings in Vercel:
- Root Directory: `06_WEBSITE_FILES` (if you push the whole project folder)
- Framework Preset: Vite
- Build Command: `npm run build`   Output Directory: `dist`   (both auto-detected)

Option A, Git: push to GitHub (`.gitignore` already excludes `node_modules` and `dist`), then
Import Project in Vercel.
Option B, CLI: `npm i -g vercel`, then run `vercel` inside `06_WEBSITE_FILES/` for a preview URL.
Only run `vercel --prod` when you are ready.

## 3. Check on the first preview URL
- Open `/about`, `/services`, `/gallery`, `/contact` directly and refresh each (no 404).
- Contact: submit the form and confirm WhatsApp opens with the prepared message.
- Map: confirm the pin matches the salon address.
- Phone, email and Instagram links work.

## 4. Decisions before sharing publicly
- This is an unapproved portfolio concept that uses a real business's name, address and phone
  numbers. The footer says so. Consider adding `noindex` (see below) so search engines do not
  list it as the salon's own site. Do not attach `snuprofessional.com` to this deployment.
- Confirm with the business: hours, both phone numbers (and that +91 62300 14000 uses WhatsApp),
  email, branch and academy details, and whether permanent makeup is offered at Sanjauli.
- A Facebook link is intentionally omitted because no verified URL exists.
- Images are served as WebP (about 0.7 MB in total). The original PNGs are kept in `04_IMAGES/`.
- The source images carry a small sparkle mark in the bottom-right corner. Decide whether to
  crop or regenerate them before sharing the site.

To add `noindex`, put this in `<head>` of `index.html`:
`<meta name="robots" content="noindex, nofollow" />`
