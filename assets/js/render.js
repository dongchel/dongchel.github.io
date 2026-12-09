// render.js — turns data.js into HTML.
//
// The same functions run in two places:
//   * in the browser, so you can edit data.js and just refresh (no build step);
//   * at deploy time (scripts/build.js), which writes the HTML straight into the
//     pages so search engines and visitors without JavaScript see the content too.
// Elements to fill are marked with data-render="…" in the HTML.

const Render = (() => {
  function mdInline(str) {
    // very small markdown subset: **bold**, _italic_, [text](url), ^*^ / ^dagger^ superscript
    return str
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/_([^_]+)_/g, "<em>$1</em>")
      .replace(/\^dagger\^/g, "<sup>&dagger;</sup>")
      .replace(/\^([^^]+)\^/g, "<sup>$1</sup>");
  }

  // "2026-05-15" -> "2026.05.15"; a month-only date "2026-05" -> "2026.05"
  function fmtDate(iso) {
    return iso.split("-").join(".");
  }

  const NEWS_VISIBLE = 5; // items shown before "Show all"

  function sortedNews(news) {
    return [...news].sort((a, b) => (a.date < b.date ? 1 : -1));
  }

  // newest year first; within a year, the order in data.js
  function sortedPubs(pubs) {
    return [...pubs].sort((a, b) => b.year - a.year);
  }

  function newsItem(item, hidden) {
    return `<li class="news-item"${hidden ? " hidden" : ""}>
      <span class="news-date">${fmtDate(item.date)}</span>
      <span class="news-tag">${item.tag}</span>
      <p class="news-body">${mdInline(item.body)}</p>
    </li>`;
  }

  function news(items) {
    const list = sortedNews(items);
    const lis = list.map((item, i) => newsItem(item, i >= NEWS_VISIBLE)).join("\n");
    const more = list.length > NEWS_VISIBLE
      ? `<button type="button" class="news-more" aria-expanded="false" data-count="${list.length}">Show all ${list.length} updates ↓</button>`
      : "";
    return `<ul class="news-list">${lis}</ul>${more}`;
  }

  function legend(authors) {
    const star = authors.includes("^*^");
    const dag = authors.includes("^dagger^");
    if (!star && !dag) return "";
    const parts = [];
    if (star) parts.push("* corresponding author");
    if (dag) parts.push("&dagger; co-first author");
    return `<p class="pub-legend">${parts.join(" &middot; ")}</p>`;
  }

  function pubCard(pub) {
    const primaryUrl = (pub.links && pub.links[0] && pub.links[0].url) || "#";
    const linksHtml = (pub.links || [])
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
      .join("");
    return `<div class="pub-card">
      <div class="pub-thumb"><img src="${pub.preview}" alt="" width="240" height="176" loading="lazy" decoding="async"></div>
      <div>
        <div class="pub-year">${pub.year} &middot; ${pub.venue}</div>
        <h3 class="pub-title"><a href="${primaryUrl}" target="_blank" rel="noopener">${mdInline(pub.title)}</a></h3>
        <p class="pub-authors">${mdInline(pub.authors)}</p>
        ${legend(pub.authors)}
        <div class="pub-links">${linksHtml}</div>
      </div>
    </div>`;
  }

  function selectedPubs(pubs) {
    return sortedPubs(pubs).filter((p) => p.selected).map(pubCard).join("\n");
  }

  function allPubs(pubs) {
    const byYear = {};
    sortedPubs(pubs).forEach((p) => (byYear[p.year] = byYear[p.year] || []).push(p));
    return Object.keys(byYear)
      .sort((a, b) => b - a)
      .map((year) => `<div class="pub-year-group reveal">
        <h2 class="pub-year-head">${year}</h2>
        <div class="pub-list">${byYear[year].map(pubCard).join("\n")}</div>
      </div>`)
      .join("\n");
  }

  // research.html: compact one-line citations for one topic
  function topicPapers(pubs, topic) {
    return sortedPubs(pubs)
      .filter((p) => (p.topics || []).includes(topic))
      .map((p) => {
        const authors = mdInline(p.authors.replace(/\^(\*|dagger)\^/g, ""));
        const links = p.links || [];
        // arXiv page for preprints, otherwise the DOI link, otherwise the first link
        const pick = links.find((l) => l.label === "arXiv") || links.find((l) => l.label === "DOI") || links[0];
        const url = (pick || { url: "#" }).url;
        const venue = p.venueShort || p.venue;
        return `<li>${authors}, <span class="t">&ldquo;${mdInline(p.title)},&rdquo;</span> <a href="${url}" target="_blank" rel="noopener">${venue}</a> (${p.year})</li>`;
      })
      .join("\n");
  }

  // what goes inside an element marked data-render="<key>"
  function forKey(key, data) {
    if (key === "news") return news(data.NEWS);
    if (key === "selected-pubs") return selectedPubs(data.PUBLICATIONS);
    if (key === "all-pubs") return allPubs(data.PUBLICATIONS);
    if (key.startsWith("topic:")) return topicPapers(data.PUBLICATIONS, key.slice(6));
    return null;
  }

  return { forKey };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = Render; // used by scripts/build.js
} else {
  document.addEventListener("DOMContentLoaded", () => {
    const data = { NEWS, PUBLICATIONS };
    // fill anything the deploy step didn't already fill
    document.querySelectorAll("[data-render]:not([data-prerendered])").forEach((el) => {
      const html = Render.forKey(el.dataset.render, data);
      if (html !== null) el.innerHTML = html;
    });

    // homepage news: "Show all" toggles the older items
    const btn = document.querySelector(".news-more");
    if (btn) {
      const items = [...btn.parentElement.querySelectorAll(".news-item")].slice(5);
      const label = `Show all ${btn.dataset.count} updates ↓`;
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") !== "true";
        items.forEach((el) => { el.hidden = !open; });
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? "Show fewer ↑" : label;
      });
    }

    // let site.js's reveal-on-scroll pick up anything just inserted
    document.dispatchEvent(new Event("content-rendered"));
  });
}
