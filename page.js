const root = document.documentElement;
const last = document.querySelector(".last");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const share = x => Math.min(1, Math.max(0, x));

// Scrolling drifts down the pond and brings on the night. The water dims while there's something to read over it.
function drift() {
  root.style.setProperty("--down", share(scrollY / Math.max(1, root.scrollHeight - innerHeight)));
  const read = Math.min(scrollY / (innerHeight * 0.7), last.getBoundingClientRect().top / (innerHeight * 0.6));
  root.style.setProperty("--read", share(read));
}
addEventListener("scroll", drift, { passive: true });
addEventListener("resize", drift);
addEventListener("load", drift);
drift();

// Videos only play on screen.
const watch = new IntersectionObserver(seen => seen.forEach(({ target, isIntersecting }) => isIntersecting && !still ? target.play().catch(() => {}) : target.pause()), { threshold: 0.15 });
document.querySelectorAll("video").forEach(video => watch.observe(video));

// The screenshots start with the middle one in view.
const shots = document.querySelector(".shots");
if (shots) {
  const middle = shots.querySelector(".middle");
  const center = () => { shots.scrollLeft = middle.offsetLeft - shots.offsetLeft + (middle.offsetWidth - shots.clientWidth) / 2; };
  addEventListener("load", center);
  addEventListener("resize", center);
}

// The gang cheers when you point at them or tap them, and now and then on their own.
const gang = [...document.querySelectorAll(".gang i")];
function cheer(critter) {
  critter.classList.add("cheer");
  clearTimeout(critter.rest);
  critter.rest = setTimeout(() => critter.classList.remove("cheer"), 1100);
}
gang.forEach(critter => ["pointerenter", "click"].forEach(when => critter.addEventListener(when, () => cheer(critter))));
if (gang.length && !still) setInterval(() => cheer(gang[Math.floor(Math.random() * gang.length)]), 2200);
