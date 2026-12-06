# LMD website prototypes

Prototypes of LMD's website, shown to the client at the meeting on 2026-12-07. Several threads build here at once, so keep work isolated per prototype.

Read `docs/CLIENT-BRIEF.md` first. It holds what we know about the client. Add new facts there, not in thread chat.

Shared context every thread uses:

- `docs/CLIENT-BRIEF.md`: who the client is (Leyard Middle East), offer, brand colors and fonts, facts safe to use, open questions
- `docs/HOMEPAGE-PLAN.md`: the homepage sections every prototype covers
- `docs/research/`: longer notes on leyardme.sa, leyardhk.com and planar.com
- `public/shared/leyardme/`: real logo, images and video from the client site (see its README). Use them as `/shared/leyardme/<file>`. Don't edit this folder from a prototype thread.
- `docs/HERO-APPROACHES.md`: four blueprint-to-product hero approaches (one per thread) and the real-products-only rule
- `docs/THREAD-KICKOFF.md`: the template for starting a new prototype thread

## Stack

- Vite, React 19, TypeScript, Tailwind CSS v4, React Router
- Package manager: Bun (`~/.bun/bin/bun`)
- Dev server: `bun dev` on port 5180. Never use port 5173.
- Check before handing back: `bun run build`

## How prototypes are organized

- Each prototype lives in its own folder: `src/prototypes/<slug>/`, entry `Page.tsx`.
- Register it in `src/prototypes/registry.ts` (slug, title, one-line summary). It then shows on the gallery at `/` and opens at `/p/<slug>`.
- One thread owns one prototype folder. Do not edit another prototype's folder. Shared changes (registry, `App.tsx`, `index.css`) stay small so parallel threads merge cleanly.
- Images and fonts for a prototype go in `public/<slug>/`.

## Design rules

- No pill shapes: no fully rounded chips, labels, buttons or containers. Use small radii.
- Prototypes should look like a real site, not a wireframe: real-sounding copy, real layout, responsive down to phone width.
- No invented facts about the client presented as real (prices, stats, testimonials). Mark placeholders clearly.

## Git

- Repo: `bybahr/lmd-prototypes` (private). Default branch `main`.
- Commit small and often with clear messages. Never force-push.
- No AI attribution in commits, PRs or files.
