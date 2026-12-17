# kartikxisk.me

Portfolio of Kartik Kumar, freelance web developer in Delhi.

## Idea

The first screen is a sentence the visitor completes: "I need a wholesale store that
takes bulk quotes". Central Delhi sits behind it at night. Each choice flies the camera
to a building, lights it, and shows the closest project already built. The same sentence
is waiting in the brief form at the end of the page.

Clients are the main readers, so the home page talks about what each project does for a
business. Recruiters get `/recruiters`.

## Design rules

- Night for the first and last screens, paper in between. Tokens live in `app/globals.css`.
- Lamp yellow marks what is selected and nothing else.
- Bricolage Grotesque for headings, Instrument Sans for everything else.
- Motion only explains a change. The city draws a frame when something changes and is
  otherwise idle.

## Layout

```
app/                 home page, /recruiters, metadata, share image, 404
components/home/     hero, brief sentence, work, services, brief form
components/city/     engine.ts (WebGL2, no 3D library) and its React wrapper
components/site/     navigation and footer
lib/data/            all copy and content, edit here
scripts/             bake-city.mjs
public/city/         baked city data and still pictures
```

## Common edits

- Add a project: `lib/data/projects.ts`, then point a need at it in `lib/data/brief.ts`.
- Show the résumé button: add `public/resume.pdf` and set `resumeUrl` in `lib/data/site.ts`.

## The city

`public/city/delhi.bin` holds about 12,000 real buildings and the main streets around
Connaught Place, taken from [Delhiverse](https://github.com/kartikxisk/delhiverse-3d).
Rebuild it with a local copy of that project and its data:

```bash
node scripts/bake-city.mjs ../delhiverse
```

The still pictures in `public/city/` are captures of the same scene. They show first, and
stay if WebGL2 is missing or the visitor is saving data. Window lights are drawn, not
measured.

Map data © OpenStreetMap contributors (ODbL), Google Open Buildings (CC BY 4.0),
Microsoft Building Footprints (ODbL), Overture Maps Foundation.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```
