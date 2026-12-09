# dongchel.github.io

Source for [dongchel.github.io](https://dongchel.github.io/), Dongchel Shin's academic homepage.

Plain static HTML and CSS with a little JavaScript; no framework.

- `index.html`, `research.html`, `publications.html`: the pages
- `assets/js/data.js`: news items and publications (edit this to update the site)
- `assets/css/site.css`: styles; `assets/fonts/`: self-hosted Roboto and Schibsted Grotesk
- `scripts/build.js`: assembles the deployable site in `_site/` (run by GitHub Actions on every push to `master`)

See [HOW_TO_UPDATE.md](HOW_TO_UPDATE.md) for adding news, papers, or a new CV.

Preview locally:

    node scripts/build.js && python3 -m http.server -d _site 8000
