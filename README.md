# Date Time

A web app that suggests things for couples to do together. They pick how much time they have, what they feel like and where they are; the app proposes an idea and guides them through it. The interface is in Croatian.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173/datetime/
npm test         # logic and content checks
npm run build    # type-check and build to dist/
```

To open it on a phone on the same network, run `npm run dev -- --host`.

## Stack

Vite, React, TypeScript, React Router and plain CSS. There is no backend: favourites (the hearts) are kept in `localStorage`, and the chosen filters live in the URL (`/?t=60&k=dodir,igre&g=kuca&b=1`). Fonts are self-hosted.

## Publishing

The app is published at https://petra.pervan.org/datetime/. Every push to `main` runs the tests and, if they pass, publishes through GitHub Actions (`.github/workflows/deploy.yml`).

The address comes from GitHub: a repository named `datetime` on the `ppervan` account, with Pages switched on, is served under that account's custom domain. In the repository, Settings > Pages > Source must be "GitHub Actions". To publish elsewhere, change `SITE` in `vite.config.ts`.

**Hidden from search while testing.** `index.html` has a `robots` `noindex` tag, which the build copies to every page. Delete that line at launch.

The build writes one HTML file per idea (`static-pages.ts`), so shared links work and show the idea's title. All other addresses fall back to `404.html`, which opens the app.

## Where things are

| Path | What |
| --- | --- |
| `src/data/ideas.ts` | All ideas. Add new ones here. |
| `src/data/categories.ts` | Activity types and their order |
| `src/lib/` | Filtering, durations, favourites, session timer |
| `src/pages/` | Home, idea, guided session, saved |

## Adding an idea

Two fields decide when an idea is suggested:

- `free` (required): `true` if it needs only ordinary things from home, with no tickets, rental, special gear or shopping. Used by the "Samo besplatno" filter.
- `season` (optional): `'toplo'` for April to October, `'hladno'` for October to March, `'zima'` for December to February, `'blagdani'` for 1 December to 6 January. Leave it out if the idea works all year. Dates are set in `src/lib/season.ts`. Out-of-season ideas still open from saved ideas and shared links.

Ideas are for a general audience: massage and closeness are fine, 18+ content is not.

If couples ask each other questions in a step, list them in that step's `prompts`. The timer shows them one at a time, only during that step, and says when all have been passed. A step with questions doesn't end by itself: when its time is up, it waits for the couple to tap "Dalje".

Each step has a `share`, not a fixed duration. The app splits the length the couple picks between the steps in that proportion, so one idea works for every length between `min` and `max`. Tests check that ids are unique, that minutes add up, and that every category has an idea for every length in every month.
