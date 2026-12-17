# Atria

A demo landing page for **Atria**, a fictional digital savings app. This is a portfolio piece: Atria is not a real product, and nothing on the page moves real money. All figures are mocked in `lib/`.

Stack: Next.js (App Router), TypeScript, Tailwind CSS 4. No backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static)
npm run start      # serve the build
npm run lint
npm run typecheck
npm test           # vitest: finance maths, feed generator, dither maths, code tokenizer
```

## Deploy on Vercel

The site is a fully static build with no environment variables.

1. Push the repo to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import it. The Next.js preset is detected automatically.
3. Deploy. No settings need changing.

Photos load from `images.unsplash.com` through the Next image optimizer, which is allow-listed in `next.config.ts`.

## How the dither effect works

`components/dither/DitherImage.tsx` loads a photo through `/_next/image` (same origin, so the canvas is never tainted), samples it on a roughly 6px grid and draws square dots whose size and opacity follow brightness. The sampling maths is pure and tested in `lib/dither/grid.ts`; the canvas loop lives in `lib/dither/engine.ts`.

- Canvases initialise lazily with an `IntersectionObserver` and stop animating when offscreen or when the tab is hidden.
- Dots shimmer slightly and react to the pointer.
- `prefers-reduced-motion` is respected, and the footer has a **Pause animations** toggle that is remembered between visits.

## Credits

Photographs are from [Unsplash](https://unsplash.com) and used under the Unsplash License. Photo ids are in `lib/data.ts`:

- Temple: `photo-1555993539-1732b0258235`
- Colonnade, Temple of Poseidon at Sounion: `photo-1662547355256-fbfcd236192a` (Matheus Oliveira)
- Marble head: `photo-1600620019004-47c56ba46b58` (Jackie Hope)

The coin, globe and sun are authored SVGs in `public/art/`.
