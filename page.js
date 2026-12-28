const root = document.documentElement;
const help = document.querySelector(".help");
const video = document.querySelector("video");

// Scrolling drifts down the pond, brings on the night, and dims the water while there's something to read.
function drift() {
  const down = scrollY / Math.max(1, root.scrollHeight - innerHeight);
  const box = help.getBoundingClientRect();
  const read = Math.min((innerHeight - box.top) / (innerHeight * 0.6), box.bottom / (innerHeight * 0.6));
  root.style.setProperty("--down", Math.min(1, Math.max(0, down)));
  root.style.setProperty("--read", Math.min(1, Math.max(0, read)));
}

// Each rope sags between the edges of the screen, and the pictures hang where it passes.
const dot = 3;
const rope = ["#281a14", "#c4a06e", "#c4a06e", "#281a14"];
const twist = "#96714a";

function hang(line, row) {
  const canvas = line.querySelector("canvas");
  canvas.width = 0;
  const width = line.scrollWidth;
  const sag = Math.min(90, Math.max(34, width * 0.055));
  const tilt = (row % 2 ? -1 : 1) * sag * 0.35;
  const drop = x => { const t = x / width; return sag * 4 * t * (1 - t) + tilt * (t - 0.5) + Math.abs(tilt) / 2; };
  canvas.width = Math.ceil(width / dot);
  canvas.height = Math.ceil((sag + Math.abs(tilt)) / dot) + rope.length;
  canvas.style.width = canvas.width * dot + "px";
  const pen = canvas.getContext("2d");
  for (let x = 0; x < canvas.width; x++) {
    const y = Math.round(drop(x * dot) / dot);
    rope.forEach((color, i) => {
      pen.fillStyle = color === "#c4a06e" && (x + i * 2) % 6 < 2 ? twist : color;
      pen.fillRect(x, y + i, 1, 1);
    });
  }
  for (const picture of line.querySelectorAll("figure")) {
    const x = picture.offsetLeft + picture.offsetWidth / 2;
    picture.style.setProperty("--drop", Math.round(drop(x)) + "px");
    const slope = Math.atan((drop(x + 40) - drop(x - 40)) / 80);
    picture.style.setProperty("--lean", slope * 0.45 + "rad");
  }
}

function layOut() {
  document.querySelectorAll(".line").forEach(hang);
  drift();
}

addEventListener("scroll", drift, { passive: true });
addEventListener("resize", layOut);
addEventListener("load", layOut);
layOut();

if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.autoplay = false;
  video.controls = true;
  video.pause();
}
