# Portfolio Website

Personal portfolio of Ashwin Murali, live at [asmural18.github.io/portfolio](https://asmural18.github.io/portfolio/).

A single static page: `index.html`, `css/style.css` and `js/main.js`. No framework and no build step; GitHub Pages serves the repository as-is.

## Structure

```
index.html
css/style.css          all styling; colours are CSS custom properties at the top
js/main.js             theme toggle, video poster/reduced-motion handling, footer year
assets/img/            photo, project images, favicon
assets/img/diagrams/   full pipeline diagram (shown behind "View the full pipeline diagram")
assets/video/          looping pipeline clips (desktop + cropped mobile) and their posters
assets/docs/           thesis defense slides (PDF)
```

## Common updates

- **CV:** replace the `href` of the `CV` link in the intro of `index.html`.
- **Google Scholar:** in the intro, replace the `<span class="link-disabled">Google Scholar</span>` with
  `<a href="https://scholar.google.com/citations?user=YOUR_ID">Google Scholar</a>`.
- **Featured work:** copy an `<li>` in the `#featured` list.
- **Experience / education:** copy an `<li>` in the matching `.timeline` list (newest first).
- **Accent colour:** change `--link` and `--accent` in `css/style.css` (light and dark blocks).

## Preview locally

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Video clips

The clips were generated from the original screen recording with ffmpeg:

```
# desktop: full animated pipeline
ffmpeg -i novel_obj_det.mov -an -vf "scale=1600:-2,fps=30" -c:v libx264 -crf 26 -preset slow \
       -pix_fmt yuv420p -movflags +faststart assets/video/novel-object-detection.mp4
# mobile: cropped auto-annotation panel
ffmpeg -i novel_obj_det.mov -an -vf "crop=368:274:772:326,fps=30" -c:v libx264 -crf 22 -preset slow \
       -pix_fmt yuv420p -movflags +faststart assets/video/auto-annotation.mp4
```

## Fonts

The page uses each visitor's installed fonts (Georgia-style serif, the system sans-serif and the system monospace).
To self-host Source Serif 4 and IBM Plex instead, download the `.woff2` files (e.g. from
[Fontsource](https://fontsource.org)) into `assets/fonts/`, add `@font-face` rules at the top of `css/style.css`,
and put the font names first in the `--font-serif`, `--font-sans` and `--font-mono` stacks.
