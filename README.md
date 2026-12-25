# RetraSell website

Run locally: `npm install`, then `npm run dev`.

## Before going live
- Replace `hello@example.com` in `contact.html`.
- Copy the brand assets into `public/` (`logos`, `favicons`, `app`, `fonts`).
- Add prices in `pricing.html`.

## Push to Git
    git init && git add . && git commit -m "RetraSell website"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main

## Cloudflare Pages
Create a Pages project connected to the repo, then set:
- Build command: `npm run build`
- Output directory: `dist`
