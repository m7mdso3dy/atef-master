const root = document.documentElement;
const toc = document.getElementById("toc");
const toggle = document.getElementById("navToggle");

function setLang(lang) {
  root.dataset.lang = lang;
  root.lang = lang === "ar" ? "ar" : "en";
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
  localStorage.setItem("protocol-lang", lang);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

const saved = localStorage.getItem("protocol-lang");
if (saved === "ar" || saved === "en") setLang(saved);

toggle?.addEventListener("click", () => {
  toc?.classList.toggle("is-open");
});

const links = [...document.querySelectorAll(".toc a")];
const sections = links
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-20% 0px -65% 0px", threshold: [0.15, 0.4] }
);

sections.forEach((section) => observer.observe(section));

document.getElementById("printBtn")?.addEventListener("click", () => window.print());
