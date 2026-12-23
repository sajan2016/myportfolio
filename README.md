# Sajan Gurung Portfolio

Premium personal portfolio for Sajan Gurung, Full-Stack Engineer and Tech Lead.

## Current status

Phase 1 is complete: the Next.js app is initialized and the design system is in place. Portfolio sections will be added in later phases.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Editing content

Most copy lives in `data/`:

- `data/profile.ts`
- `data/experience.ts`
- `data/skills.ts`
- `data/projects.ts`
- `data/ai.ts`
- `data/navigation.ts`

The homepage Experience panel uses `ExperienceJourney`. Role cards come from `data/experience.ts`. After the timeline animation, the panel shows the `experienceCta` prompt, which links to `/#contact`.

AI Engineering cards on the homepage show a short definition. Each card opens `/ai/[slug]` with key concepts and official learning resources. The section also mounts `AIMascot`, a decorative robot that peeks from the panel corners.

Replace placeholder values before publishing. Do not add unconfirmed achievements, metrics, customer names, or public links for internal enterprise work.

## Assets

- Profile photograph: `public/images/sajan-gurung.jpg`
- Portfolio banner portrait cutout: `public/images/sajan-gurung-cutout.webp`
- Portfolio banner particle wave: `public/images/portfolio-banner-particle-wave.webp`
- AI mascot corners: `public/assets/ai-mascot/ai-mascot-top-left.webp`, `ai-mascot-top-right.webp`, `ai-mascot-bottom-left.webp`, `ai-mascot-bottom-right.webp`
- Resume: `public/resume/Sajan-Gurung-Fullstack-Software-Engineer-Resume.pdf`
- Site URL: set `NEXT_PUBLIC_SITE_URL` for production metadata
