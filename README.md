# NOOR.SEC — 3D Cybersecurity Portfolio (React + TypeScript + Vite + three.js)

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/  (upload dist/ to any static host)

## Where to edit
- `src/content.ts`    → name, links (email/GitHub), skills, projects, YouTube videos, contact-form endpoint
- `src/dictionary.ts` → all English/Arabic text
- `public/photo.jpg`  → your photo (replace the file, keep the name)
- `src/universe.ts`   → the 3D world (globe, shield, journey stations)
- `src/components/`   → one file per section + Terminal

## Publish on Vercel
Push these files to a GitHub repo (package.json must be at the repo root) → vercel.com/new → Import → Deploy (settings are in vercel.json).

## Other hosts
`dist/` works on Netlify Drop, GitHub Pages, Vercel, Cloudflare Pages (paths are relative).
Contact form: set `formEndpoint` in `src/content.ts` (e.g. Formspree). Until then it never claims a message was sent.
