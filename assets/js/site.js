// site.js — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  const yy = document.getElementById("yy");
  if (yy) yy.textContent = new Date().getFullYear();

  // dark-mode toggle: flips whatever is showing now and remembers the choice
  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const root = document.documentElement;
      const isDark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      const next = isDark ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // homepage: show the header name only after the big intro name scrolls away
  const introName = document.querySelector(".intro-name");
  const header = document.querySelector(".site-header");
  if (introName && header && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      header.classList.toggle("brand-hidden", e.isIntersecting);
    }, { rootMargin: "-64px 0px 0px 0px" }).observe(introName);
  }
});
