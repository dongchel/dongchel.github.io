// ---------------------------------------------------------------
// data.js — ALL editable content lives here.
//
// To add a news item: copy an entry in NEWS and paste it at the top
// (order doesn't matter, it's sorted by date automatically).
//
// To add a publication: copy an entry in PUBLICATIONS and paste it
// anywhere in the array (also auto-sorted, and auto-grouped by year
// on publications.html). Set selected:true to feature it on the
// homepage.
//
// Text fields support light markdown:
//   **bold**      -> <b>bold</b>        (use for your own name in authors)
//   _italic_      -> <em>italic</em>
//   [text](url)   -> link that opens in a new tab
//   ^*^           -> superscript *      (put right after an author's name)
//   ^dagger^      -> superscript †      (co-first author marker)
//
// Author order is "Initials Family" (e.g. "D.-C. Shin"), separated by commas.
// Mark a corresponding author with ^*^ and a co-first author with ^dagger^
// right after their name, e.g. "Y.-J. Kim^*^" or "G. Kang^dagger^". A legend
// explaining the marks is shown automatically under the author list whenever
// at least one author on that paper uses one — no need to add it by hand.
//
// News dates are "YYYY-MM-DD", or "YYYY-MM" when the exact day doesn't matter.
//
// topics: which research.html section(s) list the paper —
//   "macroscopic-quantum", "quantum-metrology-theory", "frequency-comb".
// venueShort: optional short journal name used on research.html.
//
// After editing, just save — no build step, refresh the page to see it.
// ---------------------------------------------------------------

const NEWS = [
  {
    date: "2026-09-16",
    tag: "Paper",
    body: "Hyperspectral dual-comb compressive ghost imaging appeared in _Light: Science & Applications_. [Read it →](https://www.nature.com/articles/s41377-026-02417-z)"
  },
  {
    date: "2026-06-10",
    tag: "Paper",
    body: "Nanometre-precision terahertz interferometry for battery electrode metrology appeared in _Nature Communications_. [Read it →](https://www.nature.com/articles/s41467-026-74193-8)"
  },
  {
    date: "2026-05",
    tag: "Talk",
    body: "Presented quantum-limited readout and feedback cooling of a centimeter-scale torsional oscillator at CLEO 2026, Charlotte, NC."
  },
  {
    date: "2026-05-15",
    tag: "Preprint",
    body: "New preprint: continuum-field quantum optics of frequency comb metrology, with NTT Research PHI Lab. [arXiv →](https://arxiv.org/abs/2605.16702)"
  },
  {
    date: "2026-05-10",
    tag: "Paper",
    body: "Comb-to-comb synchronization appeared in _Optics & Laser Technology_. [Read it →](https://www.sciencedirect.com/science/article/abs/pii/S0030399226008777)"
  },
  {
    date: "2025-07-24",
    tag: "Award",
    body: "Awarded the MathWorks Mechanical Engineering Fellowship again, for 2025–26."
  },
  {
    date: "2025-05",
    tag: "Internship",
    body: "Started a summer research internship at NTT Research PHI Lab (May–Sep 2025). [Learn more →](https://ntt-research.com/phi-lab/)"
  },
  {
    date: "2025-04-01",
    tag: "Paper",
    body: "Laser cooling of a torsional oscillator appeared in _Optica_. [Paper](https://opg.optica.org/optica/fulltext.cfm?uri=optica-12-4-473&id=569884) · [MIT News](https://news.mit.edu/2025/is-gravity-quantum-0520)"
  },
  {
    date: "2025-03-20",
    tag: "Talk",
    body: "Presented active radiation-pressure cooling of a cm-scale torsion pendulum at the APS Global Physics Summit, Anaheim, CA."
  },
  {
    date: "2024-07-03",
    tag: "Award",
    body: "Awarded the MathWorks Mechanical Engineering Fellowship for 2024–25."
  },
  {
    date: "2024-03-08",
    tag: "Conference",
    body: "Attended the 2024 GRC Mechanical Systems in the Quantum Regime."
  },
  {
    date: "2023-02-11",
    tag: "Paper",
    body: "Ultra-stable THz synthesis appeared in _Nature Communications_. [Read it →](https://www.nature.com/articles/s41467-023-36507-y)"
  },
];

const PUBLICATIONS = [
  {
    year: 2026,
    venue: "Light: Science & Applications",
    title: "Hyperspectral dual-comb compressive ghost imaging with deep learning reconstruction",
    authors: "M.-G. Suh^dagger^^*^, D. Dang^dagger^, M. Gao^dagger^, Y. Jin, **D.-C. Shin**, A. Gupta, B. J. Park, C. Uzundal, B. Hu, W. J. M. Kort-Kamp, H. W. H. Lee^*^",
    preview: "assets/img/publication_preview/ghost-imaging.webp",
    links: [
      { label: "Paper", url: "https://www.nature.com/articles/s41377-026-02417-z" },
      { label: "DOI", url: "https://doi.org/10.1038/s41377-026-02417-z" },
    ],
    topics: ["frequency-comb"],
    selected: false,
  },
  {
    year: 2026,
    venue: "Nature Communications",
    title: "Nanometre-precision terahertz interferometry for battery electrode metrology",
    authors: "G. Kang, J. Kim, M.-R. Kim, Y. Lee, **D.-C. Shin**, J. Jeon, H. Kim, D. H. Kim, J. Lee, S. Park, Y.-J. Kim^*^",
    preview: "assets/img/publication_preview/battery.webp",
    links: [
      { label: "Paper", url: "https://www.nature.com/articles/s41467-026-74193-8" },
      { label: "DOI", url: "https://doi.org/10.1038/s41467-026-74193-8" },
    ],
    topics: ["frequency-comb"],
    selected: false,
  },
  {
    year: 2026,
    venue: "Optics & Laser Technology",
    title: "Compact, robust all-fiber platform for 1-Hz-linewidth synchronization of optical frequency combs using single comb line extraction",
    authors: "**D.-C. Shin**^dagger^, J. Yang^dagger^, D. I. Lee, G. Kang, S.-W. Kim^*^, Y.-J. Kim^*^",
    preview: "assets/img/publication_preview/comb-to-comb.webp",
    links: [
      { label: "Paper", url: "https://www.sciencedirect.com/science/article/abs/pii/S0030399226008777" },
      { label: "DOI", url: "https://doi.org/10.1016/j.optlastec.2026.115526" },
    ],
    topics: ["frequency-comb"],
    selected: false,
  },
  {
    year: 2026,
    venue: "arXiv preprint",
    venueShort: "arXiv",
    title: "Continuum-field quantum optics of frequency comb metrology",
    authors: "**D.-C. Shin**^*^, E. Ng, M.-G. Suh, V. Sudhir",
    preview: "assets/img/publication_preview/quantum-comb.webp",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2605.16702" },
      { label: "DOI", url: "https://doi.org/10.48550/ARXIV.2605.16702" },
    ],
    topics: ["quantum-metrology-theory"],
    selected: true,
  },
  {
    year: 2025,
    venue: "Optica",
    title: "Active laser cooling of a centimeter-scale torsional oscillator",
    authors: "**D.-C. Shin**^*^, T. M. Hayward, D. Fife, R. Menon, V. Sudhir^*^",
    preview: "assets/img/publication_preview/laser2025.webp",
    links: [
      { label: "Paper", url: "https://doi.org/10.1364/OPTICA.548098" },
    ],
    topics: ["macroscopic-quantum"],
    selected: true,
  },
  {
    year: 2024,
    venue: "Review of Scientific Instruments",
    venueShort: "Rev. Sci. Instrum.",
    title: "Temperature stabilization of a lab space at 10 mK-level over a day",
    authors: "D. Fife^*^, **D.-C. Shin**, V. Sudhir^*^",
    preview: "assets/img/publication_preview/temp.webp",
    links: [
      { label: "Paper", url: "https://doi.org/10.1063/5.0213133" },
    ],
    topics: ["macroscopic-quantum"],
    selected: false,
  },
  {
    year: 2024,
    venue: "PhotoniX",
    title: "Real-time monitoring of fast gas dynamics with a single-molecule resolution by frequency-comb-referenced plasmonic phase spectroscopy",
    authors: "D.-A. Nguyen^dagger^, D. H. Kim^dagger^, G. H. Lee, S. Kim, **D.-C. Shin**, J. Park, H.-J. Choi, S.-W. Kim, S. Kim^*^, Y.-J. Kim^*^",
    preview: "assets/img/publication_preview/photonix2024.webp",
    links: [
      { label: "Paper", url: "https://photonix.springeropen.com/articles/10.1186/s43074-024-00140-9" },
    ],
    topics: ["frequency-comb"],
    selected: false,
  },
  {
    year: 2023,
    venue: "Nature Communications",
    title: "Photonic comb-rooted synthesis of ultra-stable terahertz frequencies",
    authors: "**D.-C. Shin**, B. S. Kim, H. Jang, Y.-J. Kim^*^, S.-W. Kim^*^",
    preview: "assets/img/publication_preview/ncomm2023.webp",
    links: [
      { label: "Paper", url: "https://doi.org/10.1038/s41467-023-36507-y" },
    ],
    topics: ["frequency-comb"],
    selected: true,
  },
  {
    year: 2022,
    venue: "Light: Science & Applications",
    title: "Frequency comb-to-comb stabilization over a 1.3-km free-space atmospheric optical link",
    authors: "J. Yang, D. I. Lee, **D.-C. Shin**, J. Lee, B. S. Kim, H. J. Kang, Y.-J. Kim^*^, S.-W. Kim^*^",
    preview: "assets/img/publication_preview/lsa2022.webp",
    links: [
      { label: "Paper", url: "https://doi.org/10.1038/s41377-022-00940-3" },
    ],
    topics: ["frequency-comb"],
    selected: false,
  },
  {
    year: 2019,
    venue: "Sensors and Actuators B: Chemical",
    title: "Centrifuge-based step emulsification device for simple and fast generation of monodisperse picoliter droplets",
    authors: "**D.-C. Shin**, Y. Morimoto, J. Sawayama, S. Miura, S. Takeuchi^*^",
    preview: "assets/img/publication_preview/sab2019.webp",
    links: [
      { label: "Paper", url: "https://doi.org/10.1016/j.snb.2019.127164" },
    ],
    selected: false,
  },
];
