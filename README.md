# MR SHOOTS

Cinematic website for MR SHOOTS (Anantapur, India). React + Vite + TypeScript + Tailwind + Three.js (React Three Fiber, Drei) + GSAP ScrollTrigger + Framer Motion.

## Install and run (needs Node 18+)
```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build
```bash
npm run build      # outputs /dist
npm run preview    # test the build locally
npm run typecheck  # optional TypeScript check
```

## Add your content
Everything editable is in `src/config.ts`. Put files in `public/media/` and reference them as `/media/name.webp`.
- `PORTFOLIO`, `IG`, `IMAGES.about`: photos (use compressed WebP). Add `video` to a portfolio item for hover preview and full-screen playback.
- `SCENES`: full-screen scroll scenes. Use compressed `.mp4`/`.webm` plus a `poster` image.
- `CAMERA_GLB`: path to a GLB camera model in `public/models/` (empty = built-in model).

## Deploy: GitHub + Vercel (free)
```bash
git init && git add . && git commit -m "MR SHOOTS website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mr-shoots.git
git push -u origin main
```
1. Sign in at vercel.com with GitHub, click Add New, then Project, and import the repo.
2. Vercel detects Vite. Build command `npm run build`, output directory `dist`. Click Deploy.
3. Every push to `main` redeploys automatically.

## Notes
- Booking opens WhatsApp (+91 63023 11157) with a pre-filled message. There is no payment or fake confirmation.
- Heavy effects are reduced on small, low-memory phones; reduced-motion preferences are respected; browsers without WebGL see the page without the 3D scene.
