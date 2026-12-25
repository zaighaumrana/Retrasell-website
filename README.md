# Retrasell website

Run locally: `npm install`, then `npm run dev`.

## Before going live
- Replace `hello@example.com` in `contact.html`.
- Replace `public/logo.svg` with your logo.
- Add prices in `pricing.html`.

## Push to Git
    git init && git add . && git commit -m "Retrasell website"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main

## Cloudflare Pages
Create a Pages project connected to the repo, then set:
- Build command: `npm run build`
- Output directory: `dist`
