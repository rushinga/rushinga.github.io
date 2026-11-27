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
      <h3>${p.link ? `<a href="${esc(p.link)}" rel="noopener">${esc(p.name)}</a>` : esc(p.name)}${p.featured ? '<span class="tag">Featured</span>' : ""}</h3>
      <p>${esc(p.description)}</p>
      ${p.stack ? `<p class="stack">${esc(p.stack)}</p>` : ""}
    </article>`).join("");

  // Theme toggle (dark terminal / light paper), saved in localStorage
  const root = document.documentElement, btn = document.getElementById("theme");
  const sync = () => {
    const light = root.dataset.theme === "light";
    btn.textContent = light ? "Dark" : "Light";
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

// ===== Linux-style animations (skipped entirely under prefers-reduced-motion) =====
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  // 1) Boot intro: first visit per session only, non-blocking (pointer-events: none), gone in ~1.2s
  let seen = false;
  try { seen = sessionStorage.getItem("booted") === "1"; sessionStorage.setItem("booted", "1"); } catch (e) {}
  if (!seen) {
    const boot = document.createElement("div");
    boot.className = "boot"; boot.setAttribute("aria-hidden", "true");
    boot.innerHTML = '<pre><span>[ <b class="ok">OK</b> ] Started portfolio.service</span><span>[ <b class="ok">OK</b> ] Mounted ~/experience ~/skills ~/projects</span><span>[ <b class="ok">OK</b> ] Reached target: cedrick@rushinga</span><span>&nbsp;</span></pre>';
    document.body.appendChild(boot);
    boot.addEventListener("animationend", e => { if (e.animationName === "boot-out") boot.remove(); });
    setTimeout(() => boot.remove(), 1600);
  }

  // 2) Stagger indexes for log lines and ls-style chips
  document.querySelectorAll(".timeline, .chips").forEach(list => [...list.children].forEach((el, i) => el.style.setProperty("--i", i)));
  document.querySelectorAll(".xp").forEach(dl => [...dl.children].forEach((el, i) => el.style.setProperty("--i", Math.floor(i / 2))));

  // 3) Panels fade/slide up; section command types itself when it scrolls into view
  const typeCmd = sec => {
    const t = sec.querySelector(".t"); if (!t) return;
    const text = t.dataset.cmd; let i = 0; t.textContent = ""; sec.classList.add("typing");
    const step = () => { t.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 28); else { sec.classList.remove("typing"); sec.classList.add("typed"); setTimeout(() => sec.classList.remove("typed"), 3200); } };
    setTimeout(step, 120);
  };
  const tiles = [...document.querySelectorAll(".tile:not(.hero)")];
  tiles.forEach(t => t.classList.add("reveal"));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    const sec = e.target.querySelector(".sec"); if (sec) typeCmd(sec);
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  tiles.forEach(t => io.observe(t));
  // Safety net: never leave content hidden
  setTimeout(() => tiles.forEach(t => t.classList.add("in")), 4000);
})();
