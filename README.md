# Boni Yadav · Bnovix Shoots — Portfolio

Static site (no build step). Deploy on Vercel:

1. Go to vercel.com → Add New → Project → drag and drop this folder (or run `npx vercel` inside it).
2. Framework preset: **Other**. Build command: none. Output directory: `.`
3. Click Deploy, then share the link.

## Structure
- `index.html` — page
- `assets/css/style.css` — design
- `assets/js/main.js` — 3D camera, animations, chatbot, form. Edit WhatsApp number and testimonials at the top
- `assets/video/` — reel1–3.mp4 (add more and a matching `.ph` block in index.html)
- `assets/img/` — logo, photo, video posters
- `vercel.json` — hosting config

## To update
- Testimonials: edit `TESTIMONIALS` at the top of `main.js` (remove `sample:true`).
- Prices: search for `799` and `1499` in `index.html` and `main.js`.
- Instagram: https://www.instagram.com/bnovix
