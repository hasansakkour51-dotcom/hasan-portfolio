# Hasan Saqour — Portfolio

A dark, editorial portfolio built with Next.js App Router, TypeScript, React, Framer Motion, and React Three Fiber.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Project images

- The hero portrait is stored at `public/images/hasan-hero.jpg`.
- The original Tamkeen recommendation letter is stored at `public/images/tamkeen-recommendation.jpg` and is displayed without recreating or altering its content.
- Project preview images can be added under `public/images/projects/`. The expected filenames are listed in `src/components/sections/ProjectsSection/projectsData.ts` (`carehub.jpg`, `dar.jpg`, `careerhub.jpg`, and `project-04.jpg` through `project-12.jpg`). Until those images are added, the project cards display their built-in visual fallback.

## Main structure

- `src/app`: App Router page, layout, and global styles.
- `src/components/sections`: Hero, Architecture, Projects, About, Recommendation, and Contact sections.
- `src/components/three`: Shared Three.js scene, sculpture, particles, and scroll controller.
- `src/components/layout`: Navbar, mobile navigation, cursor, and footer.
