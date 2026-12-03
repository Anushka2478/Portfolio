# Anushka Srivastava — Portfolio

UI/UX Designer from Lucknow — Deputy Team Lead – UX Engineering at HABOT CONNECT. This is the code for my portfolio, built from my Figma design.

**Stack:** [Astro](https://astro.build) (static), plain CSS with design tokens, a little vanilla JS. Hosted on GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serve the built site
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/styles/tokens.css` | Colours, type, spacing, radius, motion (mirrors the Figma variables) |
| `src/styles/global.css` | Base styles and shared pieces: keys, windows, chips, cards, folders, device frames |
| `src/data/site.ts` | Profile facts, navigation, work order and experience — keep in sync with the resume PDF |
| `src/data/stories.ts` | The five concept case studies, including their research evidence, ownership and outcome fields |
| `src/pages/work/habot-connect.astro` | Flagship professional case study (HABOT CONNECT) |
| `src/pages/design-systems.astro` | Design-systems showcase: HABOT tokens and components, this site's live tokens, concept systems |
| `src/styles/story.css` | Shared case-study styles |
| `src/pages/index.astro` | Home: hero, skills, selected work, experience, design systems, about, contact |
| `src/pages/work/[slug].astro` | One page per concept case study |
| `src/components/` | Character, Key, Window, Shot, Folder, Screen, StoryHeader, WorkNav, Viewer |
| `src/scripts/site.ts` | Reveal on scroll, eye tracking, pop-ups, F1–F3 shortcuts, chapter progress |
| `public/assets/<app>/` | Screens as WebP |

## Adding or changing screens

Drop PNG/JPG exports into `assets-src/<app>/<name>.png` (name it `<name>.full.png` to keep boards up to 3200 px wide), then run `npm run images` to write optimised WebP files into `public/assets/<app>/`. Reference them by `<name>` in `src/data/stories.ts`.

## Deploy

Every push to `main` builds and publishes to GitHub Pages through `.github/workflows/deploy.yml`. In the repo, set **Settings → Pages → Source** to **GitHub Actions** once.

## Confidentiality

HABOT CONNECT screens are exported from Anushka's Figma files with colleagues' names blurred. Never add unblurred exports to `public/`.
