// ---- Edit your projects here: add a new object to this array ----
const PROJECTS = [
  {
    name: "Neror",
    featured: true,
    description: "A Kinyarwanda-first, gamified Bible learning app for youth (12+).",
    stack: "React Native · Expo",
    link: "" // optional URL; leave empty to show no link
  }
];

(function () {
  const list = document.getElementById("project-list");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  list.innerHTML = PROJECTS.map(p => `
    <article class="card">
      <h3>${p.link ? `<a href="${esc(p.link)}" rel="noopener">${esc(p.name)}</a>` : esc(p.name)}${p.featured ? '<span class="tag">featured</span>' : ""}</h3>
      <p>${esc(p.description)}</p>
      ${p.stack ? `<p class="stack">stack: ${esc(p.stack)}</p>` : ""}
    </article>`).join("");

  // Theme toggle (dark terminal / light paper), saved in localStorage
  const root = document.documentElement, btn = document.getElementById("theme");
  const sync = () => {
    const light = root.dataset.theme === "light";
    btn.textContent = light ? "◐ dark" : "◐ light";
    btn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    document.querySelector('meta[name="theme-color"]').content = light ? "#ffffff" : "#0a0a0a";
  };
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    sync();
  });
  sync();

  // Waybar-style clock (Kigali time)
  const clock = document.getElementById("clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kigali", weekday: "short", hour: "2-digit", minute: "2-digit" });
  const tickClock = () => { clock.textContent = fmt.format(new Date()); };
  tickClock(); setInterval(tickClock, 30000);

  document.getElementById("year").textContent = new Date().getFullYear();

  // Short typing animation on the first command
  const el = document.getElementById("typed");
  if (el && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const text = el.dataset.text; let i = 0; el.textContent = "";
    const tick = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 110); };
    setTimeout(tick, 350);
  }
})();

// Highlight the current "workspace" in the top bar
(function () {
  const links = [...document.querySelectorAll(".ws a")];
  if (!("IntersectionObserver" in window) || !links.length) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  links.forEach(a => { const t = document.querySelector(a.getAttribute("href")); if (t) io.observe(t); });
})();
