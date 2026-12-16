# Liao Ziqi — Personal Site

Personal homepage for [Liao Ziqi](https://github.com/LiaoZiqi-GZFLS), built with Next.js and Tailwind CSS, exported as a static site and deployed to GitHub Pages.

Live: <https://liaoziqi-gzfls.github.io/>

## Local development

```bash
npm ci
npm run dev
```

## Languages and verification

The static routes / (Chinese) and /en/ (English) share components/Site.tsx. Each route has its own language, canonical URL and alternate links. The language switch preserves the active section. Project diagrams live in components/Diagram.tsx. Keep performance figures tied to the baseline and machine shown in each project.

Run npm run build and serve out/ with a static server. Check both languages, the CPU diagram toggle, mobile menu, hash navigation and color scheme.

## Content

- `config/profile.ts` — identity, links and headline metrics.
- `config/projects.ts` — curated project list. Edit this instead of relying on "latest updated" repos.
- `scripts/sync-blog.mjs` — pulls the latest posts from `https://www.sustlzq.cn/api/posts/` and writes `data/posts.json`.
- `data/posts.json` — committed snapshot, also the fallback when the API is unreachable.

`npm run build` runs the blog sync first, then `next build`. The sync script never fails the build: if the API is down, it keeps the existing snapshot.

## Project pages and lab

- `config/cases.ts` defines stable case slugs, technical notes and dated milestones. Repository creation dates are distinct from experiment dates.
- `/lab/` and `/en/lab/` support shareable fragments `#cpu`, `#mumax`, `#wrf`, `#agent` and `#film`. The synthetic scheduler and analytic domain wall illustrate concepts. Benchmark comparisons use published measurements.
- Press the backtick key or the terminal button. Try `help`, `neofetch`, `ls projects`, `open cpu`, `lab` and `theme`. Commands are local and allowlisted. They cannot execute system commands.
- Run `node scripts/check-export.mjs` after building to validate locale metadata and internal links. Manually check the interactive lab with WebGL enabled and disabled, reduced motion and a narrow viewport.

## Deploy

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the static export and publishes it with GitHub Pages.
