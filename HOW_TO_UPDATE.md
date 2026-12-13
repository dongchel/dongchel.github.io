# How to update this site

All editable content — news items and publications — lives in one file:

    assets/js/data.js

Edit that file, save, and refresh the page to preview it. When you push to
`master`, GitHub Actions runs `scripts/build.js`, which also writes the lists
into the HTML (so they show up without JavaScript and in search results) and
publishes the site. Nothing to run by hand.

## Add a news item

Copy an entry inside the `NEWS` array and paste it anywhere in the list
(it's sorted by date automatically, newest first):

```js
{
  date: "2026-08-25",   // or "2026-08" if the exact day doesn't matter
  tag: "Award",
  body: "Won a thing. [Read more →](https://example.com)"
},
```

`tag` is a short label like Paper / Award / Conference / Internship.
`body` supports: `**bold**`, `_italic_`, and `[link text](url)`.

## Add a publication

Copy an entry inside the `PUBLICATIONS` array:

```js
{
  year: 2026,
  venue: "Nature Photonics",
  title: "Some great result",
  venueShort: "Nat. Photon.", // optional: shorter name for research.html
  authors: "**D.-C. Shin**, A. Coauthor, B. Coauthor^*^",
  preview: "assets/img/publication_preview/your-image.webp",
  links: [
    { label: "Paper", url: "https://..." },
    { label: "DOI", url: "https://doi.org/..." },
  ],
  topics: ["frequency-comb"], // research.html section(s) that list it
  selected: true,   // true = also feature it on the homepage
},
```

- It automatically appears on `publications.html`, grouped under the right year.
- `topics` puts it under "Related publications" on `research.html`. Use
  `"macroscopic-quantum"`, `"quantum-metrology-theory"`, or `"frequency-comb"`;
  leave it out to keep a paper off the research page.
- If `selected: true`, it also shows in the "Selected Publications" section on
  the homepage (every `selected` paper is shown, newest first).
- Drop the preview image into `assets/img/publication_preview/` first. Shrink it
  to WebP so the page stays fast (the slot is small):

      cwebp -q 82 -resize 640 0 figure.png -o assets/img/publication_preview/name.webp

- Wrap your own name in `**...**` so it renders bold in the author list.
- Mark corresponding authors with `^*^` and co-first authors with `^dagger^`.

## Everything else

- Header block (name, title, research tags, CV/Scholar/email/LinkedIn buttons)
  and the About text are plain HTML in `index.html`.
- New CV PDF: put it in `assets/pdf/`, update the filename everywhere
  it appears (the "CV (PDF)" button in `index.html` and the "CV" menu link in
  `index.html`, `research.html` and `publications.html`), and delete
  the old PDF. Only the PDF that `index.html` links to is published.
- After editing `site.css` or any `.js` file, bump the `?v=...` string on the
  `<link>`/`<script>` tags in every page (`index.html`, `research.html`,
`publications.html`, `404.html`) so browsers
  fetch the new version instead of a cached one.
- Dark mode follows the visitor's system setting; the moon/sun button overrides it.
- The three figures on `research.html` are drawn right in the page as inline SVG
  (no image files). Their labels are real text in the site font, so a typo can be
  fixed by editing the text in `research.html`. Colors come from the `.fig` styles
  at the top of that page, which is why they follow dark mode on their own.
- Google Analytics: each page's `<head>` carries the GA4 tag with Measurement
  ID `G-4MK4HQ86RH` (Analytics → property "Github Website" → Admin → Data
  streams → "Github"). Any new HTML page needs the same snippet — copy it from
  the top of `index.html` — or its visits won't be counted.
- Preview exactly what gets published: `node scripts/build.js && python3 -m http.server -d _site 8000`,
  then open http://localhost:8000.
