# gears.dev

The site for Gears. Next.js (App Router) with [shadcn/ui](https://ui.shadcn.com), in Gears UI's theme.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # every page is static
npm run typecheck
npm run lint
```

## Docker

```
docker compose up --build -d    # http://localhost:3000
docker compose down
```

Set `PORT` to use another port on your machine. The build needs internet access, to install packages
and download the fonts.

## Where things are

| Path | What |
|---|---|
| `lib/site.ts` | The site's name, description and links |
| `content/changelog.ts`, `content/roadmap.ts` | What those two pages say |
| `components/home/job-model.ts` | The home page's sample model, with the C# Gears generates for it |
| `components/ui/` | shadcn/ui components: `npx shadcn@latest add dialog` |
| `public/studio/` | Pictures of the Studio |

The changelog and roadmap are written for the public, from `CHANGELOG.md` and `Gears-Roadmap.md` in
the Gears repository. They aren't copied automatically: those files also hold bugs, open business
decisions and internal plans.

## The theme

Gears UI is shadcn-vue's Maia style with the Zinc base, the Blue theme, Figtree and Tabler icons.
`components.json` has the same settings for React, and the tokens in `app/globals.css` are the ones in
Gears.UI's `src/styles/gears.css`. When those change, copy them here.

## Pictures of the Studio

```
npm run shots              # all of them, light and dark
npm run shots -- model     # one
```

This runs the real Studio from `../../Gears/src/Studio` (or `STUDIO_DIR`), which needs its packages
installed, on the made-up project in `scripts/studio-sample.mjs`. It doesn't need a Gears server.
