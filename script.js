// dated today, like a letter; age kept current
const now = new Date();
const today = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
document.querySelector(".today").textContent = "Bengaluru, " + today;
document.getElementById("pm-day").textContent = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
document.getElementById("pm-year").textContent = now.getFullYear();

const born = new Date(2002, 0, 17);
let age = now.getFullYear() - born.getFullYear();
if (now < new Date(now.getFullYear(), born.getMonth(), born.getDate())) age--;
document.getElementById("age").textContent = age;

document.getElementById("resume").addEventListener("click", () => {
  if (typeof gtag === "function")
    gtag("event", "download_resume", { event_category: "resume", event_label: "resume_download" });
});

// the backwater ripple: a short pre-rendered loop over the picture's water (a live SVG filter was too slow on iPhones).
// Phones only ever see the middle of the picture, so they get a cropped loop. None of it with reduced motion.
const water = document.querySelector(".water video");
if (water && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const scene = matchMedia("(min-width: 1100px) and (min-aspect-ratio: 155/100) and (max-aspect-ratio: 215/100)").matches;
  const pic = document.querySelector(".pic").getBoundingClientRect();
  const from = -pic.left / pic.width, to = from + innerWidth / pic.width;
  const crop = !scene && from >= 0.4 && to <= 0.8; // the phone loop covers 40–80% of the width
  water.classList.toggle("crop", crop);
  water.src = `img/plates/plate-06-water-${scene ? "lg" : crop ? "phone" : "sm"}.mp4`;
  water.addEventListener("playing", () => water.classList.add("on"), { once: true });
  water.play().catch(() => {}); // e.g. Low Power Mode: the still picture stays
}

// a clicked stamp gets postmarked, and stays postmarked on later visits
const KEY = "rm17-posted";
let posted = [];
try {
  posted = JSON.parse(localStorage.getItem(KEY)) || [];
} catch (e) {}
document.querySelectorAll(".stamp-link").forEach((a) => {
  const id = a.dataset.stamp;
  if (posted.includes(id)) a.classList.add("posted", "quiet"); // no thump for old visits
  a.addEventListener("click", () => {
    a.classList.remove("quiet");
    a.classList.add("posted");
    if (!posted.includes(id)) posted.push(id);
    try {
      localStorage.setItem(KEY, JSON.stringify(posted));
    } catch (e) {}
  });
});

// this year's running totals, refreshed daily into strava.json
fetch("strava.json")
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then((s) => {
    const set = (id, v) => (document.getElementById(id).textContent = v.toLocaleString("en-IN"));
    document.getElementById("s-year").textContent = s.year;
    set("s-km", s.km);
    set("s-runs", s.runs);
    set("s-hours", s.hours);
    document.querySelector(".ticket-link").hidden = false;
  })
  .catch(() => {}); // no stats yet: the ticket stays hidden
