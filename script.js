/* =====================================================================
   EDITABLE CONTENT: change data here, no HTML needed.
   ===================================================================== */

// SKILLS: add real skills to the arrays. Empty arrays show placeholder badges.
const SKILLS = {
  "Programming Languages": [],
  "Frontend Development":  [],
  "Backend Development":   [],
  "Database Management":   [],
  "Development Tools":     [],
  "Other Technical Skills": []
};
// Example: "Frontend Development": ["HTML5", "CSS3", "JavaScript"],

// PROJECTS: replace placeholders with real ones. Leave github/demo as "" to disable a button.
// Set placeholder: false once a project is real. Thumbnails live in assets/.
const PROJECTS = [
  { title: "Project Title One", image: "assets/project-1.jpg", placeholder: true,
    description: "Placeholder. Replace with a short description of your first real project.",
    tech: ["Add tech"], github: "", demo: "" },
  { title: "Project Title Two", image: "assets/project-2.jpg", placeholder: true,
    description: "Placeholder. Replace with a short description of your second real project.",
    tech: ["Add tech"], github: "", demo: "" },
  { title: "Project Title Three", image: "assets/project-3.jpg", placeholder: true,
    description: "Placeholder. Replace with a short description of your third real project.",
    tech: ["Add tech"], github: "", demo: "" }
];

// JOURNEY: add entries as { title, detail, date }. Empty categories show a placeholder.
const JOURNEY = {
  "Internship Experience": [],
  "Certifications": [],
  "Technical Courses": [],
  "Academic Achievements": [],
  "Workshops": [],
  "Technical Events": []
};

const CV_PATH = "assets/cv.pdf";
const TYPED_PHRASES = ["Digital Experiences Through Code & Creativity.", "Meaningful Digital Solutions.", "Skills That Grow Every Day."];

/* ===================================================================== */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
document.documentElement.classList.add("js");

/* ---- Render skills ---- */
$("#skillGrid").innerHTML = Object.entries(SKILLS).map(([cat, list]) => `
  <article class="card skill reveal"><h3>${esc(cat)}</h3><div class="tags">
  ${list.length ? list.map(s => `<span class="tag">${esc(s)}</span>`).join("") : `<span class="tag ph">Add skill</span>`}
  </div></article>`).join("");

/* ---- Render projects ---- */
$("#projectGrid").innerHTML = PROJECTS.map(p => `
  <article class="card project reveal">
    <div class="project__img"><img src="${esc(p.image)}" alt="${esc(p.title)} thumbnail" loading="lazy" width="800" height="500">
      ${p.placeholder ? `<span class="project__tag">Placeholder</span>` : ""}</div>
    <div class="project__body"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <div class="tags">${p.tech.map(t => `<span class="tag ${p.placeholder ? "ph" : ""}">${esc(t)}</span>`).join("")}</div>
      <div class="project__links">
        ${p.demo ? `<a class="btn btn--primary" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">View Project</a>` : `<span class="btn btn--primary disabled" aria-disabled="true">View Project</span>`}
        ${p.github ? `<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : `<span class="btn disabled" aria-disabled="true">GitHub</span>`}
      </div></div></article>`).join("");

/* ---- Render journey ---- */
$("#timeline").innerHTML = Object.entries(JOURNEY).map(([cat, items]) => items.length
  ? items.map(i => `<li class="card tl reveal"><h3>${esc(i.title)}</h3><p>${esc(cat)}${i.date ? " · " + esc(i.date) : ""}</p>${i.detail ? `<p>${esc(i.detail)}</p>` : ""}</li>`).join("")
  : `<li class="card tl empty reveal"><h3>${esc(cat)}</h3><p>Nothing added yet.</p></li>`).join("");

/* ---- Nav: scroll state, progress, active link, back-to-top ---- */
const nav = $("#nav"), progress = $("#progress"), toTop = $("#toTop");
const links = $$(".menu a");
let ticking = false;
function onScroll() {
  const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle("scrolled", y > 10);
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", y > 600);
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0 }));

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });

/* ---- Mobile menu ---- */
const burger = $("#burger"), menu = $("#menu");
const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
links.forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

/* ---- Scroll reveal ---- */
const revealObs = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => revealObs.observe(el));

/* ---- Typing animation ---- */
(function typing() {
  const el = $("#typed");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = TYPED_PHRASES[0]; return; }
  let p = 0, i = 0, del = false;
  (function tick() {
    const full = TYPED_PHRASES[p];
    el.textContent = full.slice(0, i += del ? -1 : 1);
    let wait = del ? 28 : 55;
    if (!del && i === full.length) { del = true; wait = 2200; }
    else if (del && i === 0) { del = false; p = (p + 1) % TYPED_PHRASES.length; wait = 400; }
    setTimeout(tick, wait);
  })();
})();

/* ---- CV availability check ---- */
(function cv() {
  const btns = $$("[data-cv]"), note = $("#cvNote");
  let available = null;
  const showMissing = () => { note.hidden = false; note.textContent = "My CV isn’t uploaded yet. Please contact me by email and I’ll send it to you."; };
  if (!/^https?:$/.test(location.protocol)) return; // file:// can't be checked; let the browser handle it
  fetch(CV_PATH, { method: "HEAD" }).then(r => {
    const type = r.headers.get("content-type") || "";
    available = r.ok && !type.includes("text/html"); // some hosts return index.html for missing files
  }).catch(() => { available = false; });
  btns.forEach(b => b.addEventListener("click", e => {
    if (available === false) { e.preventDefault(); showMissing(); }
    // available === null (e.g. opened via file://): let the browser try; if missing it just fails to download
  }));
})();

/* ---- Contact form validation (no backend: opens the visitor's email app) ---- */
(function form() {
  const f = $("#contactForm"), status = $("#formStatus");
  const rules = {
    name: v => v.trim().length >= 2 || "Enter your full name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address.",
    subject: v => v.trim().length >= 3 || "Enter a subject.",
    message: v => v.trim().length >= 10 || "Write at least 10 characters."
  };
  const check = el => {
    const r = rules[el.name](el.value), ok = r === true;
    el.classList.toggle("invalid", !ok);
    el.setAttribute("aria-invalid", !ok);
    el.parentElement.querySelector(".err").textContent = ok ? "" : r;
    return ok;
  };
  const fields = $$("input,textarea", f);
  fields.forEach(el => el.addEventListener("blur", () => check(el)));
  f.addEventListener("submit", e => {
    e.preventDefault();
    if (!fields.map(check).every(Boolean)) { status.textContent = "Please fix the highlighted fields."; return; }
    const d = Object.fromEntries(new FormData(f));
    const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`;
    location.href = `mailto:tafsirulislamsoykot@gmail.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open with the message ready to send. This form doesn’t send messages by itself.";
  });
})();

/* ---- Footer year ---- */
$("#year").textContent = new Date().getFullYear();
