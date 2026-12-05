# À toi.

A frontend-only romantic experience built with HTML, CSS, JavaScript, and original animated SVG artwork. The ready-made site includes a standalone browser bundle: open `dist/index.html` directly, or host the contents of `dist/` with any static hosting service. No installation is required.

## Run locally

```sh
npm run dev
```

Open http://127.0.0.1:4173/ in your browser. To serve the production site, host the contents of `dist/` with any static hosting service.

After editing the authored JavaScript modules, run `npm run build` to refresh `dist/website.js`.

## Experience

- A closed botanical rose unfolds over 4.3 seconds when **Open poem** is pressed.
- The full bloom remains visible briefly before the manuscript appears.
- The original poem is preserved, with a final promise reveal and a downloadable text keepsake.
- Desktop, tablet, and phone layouts; keyboard navigation; reduced-motion support.

## Music

The provided MP3 is served directly from `dist/assets/our-song.mp3`; no YouTube player or external audio service is used. The song loops, with synchronized sound controls on the home screen and manuscript.

The page immediately requests audible autoplay. Browsers may require a first tap or keypress before allowing sound; that first interaction starts playback automatically. An intentional pause is respected. Replace the MP3 at the same path to change the track.

## Files

- `dist/index.html`: content and layout
- `dist/style.css`: visual system and interaction transitions
- `dist/rose.js`, `dist/rose.css`: original artwork and bloom choreography
- `dist/music.js`: soundtrack and autoplay handling
- `dist/app.js`: reading flow, accessibility, and keepsake download
- `dist/website.js`: ready-to-use browser bundle; works without a web server

`npm run check` validates the JavaScript syntax. Runtime checks cover the visible bloom-before-poem sequence, responsive overflow, promise reveal, focus restoration, and music errors.
