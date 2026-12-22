"use strict";

const one = (selector, parent = document) => parent.querySelector(selector);
const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const splash = one(".splash");

function intro() {
  if (reduced.matches || !splash.hidden) return;
  splash.hidden = false;
}

function skipIntro() {
  splash.hidden = true;
}

splash.addEventListener("animationend", event => {
  if (event.animationName === "reveal") skipIntro();
});
splash.addEventListener("click", skipIntro);
document.addEventListener("keydown", skipIntro);
window.addEventListener("wheel", skipIntro, { passive: true });
one(".replay").addEventListener("click", intro);
if (!location.hash && window.scrollY === 0) intro();

const menu = one(".menu");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});

const links = all("nav a");
const sections = links.map(link => one(link.hash));
function updateNav() {
  const mark = Math.min(innerHeight * .4, 330);
  const active = sections.findLastIndex(section => section.getBoundingClientRect().top <= mark);
  links.forEach((link, index) => {
    if (index === Math.max(0, active)) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNav, { passive: true });
window.addEventListener("resize", updateNav);
updateNav();

// Draw a pair of fine wave surfaces behind the splash artwork. Only redraw
// while entering, responding to a pointer, or resizing the hero.
function drawWaves() {
  const canvas = one(".hero canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const hero = one(".hero");
  let width, height, raf, x = 0, y = 0, aimX = 0, aimY = 0;
  let seed = 97;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  const stars = Array.from({ length: 550 }, () => [random(), random(), random(), random()]);
  const start = performance.now();
  function paint(now) {
    raf = 0;
    x += (aimX - x) * .06;
    y += (aimY - y) * .06;
    const phase = reduced.matches ? 1 : Math.min(1, (now - start) / 4100);
    const ease = (1 - phase) ** 2;
    const mobile = width <= 700;
    const h = mobile ? Math.min(height, 355) : height;
    ctx.clearRect(0, 0, width, height);

    for (const [u,v,r,z] of stars) {
      const alpha = (.08 + z ** 4 * .77) * (mobile ? .72 : Math.min(1, u * 2));
      ctx.fillStyle = 'rgba(127,215,255,' + alpha + ')';
      const s = .6 + r ** 5 * 1.7;
      ctx.fillRect(u * width + x * 13 * z, v * h + y * 12 * z, s, s);
    }

    const fade = ctx.createLinearGradient(0, 0, width, 0);
    const levels = mobile ? [0.68, .35, .27, .74, .89] : [.28, .05, .58, .68, .95];
    levels.forEach((opacity, i) => fade.addColorStop(i / 4, 'rgba(22,211,255,' + opacity + ')'));
    ctx.strokeStyle = fade;
    ctx.fillStyle = fade;
    const n = Math.ceil(width / 8);
    for (let layer = 0; layer < 2; layer++) {
      const rows = layer ? 28 : 42;
      for (let j = 0; j < rows; j++) {
        const t = j / (rows - 1);
        ctx.beginPath();
        ctx.lineWidth = (j % 9 === 0) ? 1.05 : .65;
        ctx.globalAlpha = (layer ? .24 : .55) * (.3 + .7 * t);
        for (let i = 0; i <= n; i++) {
          const u = i / n;
          const a = u + x * .013 + ease * .25;
          const f = (mobile ? .69 : .77) - .25 * u + .14 * t;
          const wave = layer
            ? .155 * Math.sin(a * 7.8 - 2.3 + 2.1 * t) + .085 * Math.cos(a * 13 - 1.5 * t)
            : .13 * Math.sin(a * 8.5 - 1.35 + t * 2.1) + .09 * Math.cos(a * 10.5 + t * 2.7);
          const baseline = mobile ? f - .06 : f + (1 - u) * .135;
          const v = (baseline + wave + y * .041 * (t + .25)) * h;
          ctx.lineTo(u * width, v);
          if (!layer && (i + j) % 4 === 0) {
            const size = (i * j % 11 === 1) ? 2 : 1;
            ctx.fillRect(u * width, v, size, size);
          }
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    if (phase < 1 || Math.abs(aimX - x) + Math.abs(aimY - y) > .003) schedule();
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(paint);
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    schedule();
  }
  function reset() {
    aimX = aimY = 0;
    schedule();
  }
  hero.addEventListener("pointermove", event => {
    if (reduced.matches || event.pointerType !== "mouse") return;
    aimX = event.clientX / width - .5;
    aimY = (event.clientY - hero.getBoundingClientRect().top) / height - .5;
    schedule();
  });
  hero.addEventListener("pointerleave", reset);
  reduced.addEventListener("change", () => { skipIntro(); reset(); });
  new ResizeObserver(resize).observe(hero);
}
drawWaves();

const scenes = one(".scenes");
const cards = all("a", scenes);
const dialog = one("dialog");
const media = one(".media");
let scene = -1;

// Keep native horizontal scrolling on touch screens and snap to whole cards.
function stepGallery(direction) {
  const stride = cards[1].offsetLeft - cards[0].offsetLeft;
  const end = scenes.scrollWidth - scenes.clientWidth;
  let left = (Math.round(scenes.scrollLeft / stride) + direction) * stride;
  if (direction > 0 && scenes.scrollLeft >= end - 2) left = 0;
  if (direction < 0 && scenes.scrollLeft <= 2) left = end;
  scenes.scrollTo({ left, behavior: reduced.matches ? "instant" : "smooth" });
}
one(".gallery .prev").onclick = () => stepGallery(-1);
one(".gallery .next").onclick = () => stepGallery(1);

function showMedia(title, element, caption, index = -1) {
  scene = index;
  one("#media-title").textContent = title;
  one(".note").textContent = caption;
  media.replaceChildren(element);
  for (const button of all(".prev, .next", dialog)) button.hidden = scene < 0;
  if (!dialog.open) dialog.showModal();
}

function showScene(index) {
  const i = (index + cards.length) % cards.length;
  const card = cards[i];
  const picture = new Image();
  picture.alt = one("img", card).alt;
  picture.src = card.href;
  showMedia(one("span", card).textContent, picture, card.dataset.note, i);
}
cards.forEach((card, index) => card.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  showScene(index);
}));
one(".close", dialog).onclick = () => dialog.close();
one(".prev", dialog).onclick = () => showScene(scene - 1);
one(".next", dialog).onclick = () => showScene(scene + 1);
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  one("video", media)?.pause();
  media.replaceChildren();
  scene = -1;
});
dialog.addEventListener("keydown", event => {
  if (scene < 0) return;
  if (event.key === "ArrowRight") showScene(scene + 1);
  if (event.key === "ArrowLeft") showScene(scene - 1);
});

function watch(title, name, caption) {
  const movie = document.createElement("video");
  movie.controls = movie.playsInline = movie.muted = true;
  movie.loop = name === "biplane";
  movie.poster = "assets/" + name + ".webp";
  movie.src = "assets/" + name + ".mp4";
  movie.setAttribute("aria-label", title);
  showMedia(title, movie, caption);
  movie.play().catch(() => { /* The native play button remains available. */ });
}
one(".watch").onclick = event => {
  event.preventDefault();
  watch("QuantumWave showreel", "showreel", "Crater Relay follows a walker across a lunar outpost. At 0:10, Launch and Splashdown takes a rocket from ignition to parachute recovery at sea.");
};
one("#modeler .orbit").onclick = () => watch("Airmail in Modeler", "biplane", "A full turn in the perspective viewport, captured in QuantumWave Modeler.");
one(".timeline").onclick = event => {
  event.preventDefault();
  const image = one("img", event.currentTarget).cloneNode();
  image.removeAttribute("height");
  showMedia("Airmail in Blender", image, "The biplane is selected at frame 12. The gold keys on the timeline carry its flight from frame 0 to 144.");
};
one(".render-link").onclick = event => {
  event.preventDefault();
  watch("Airmail in Blender", "airmail-blender", "Six seconds at 24 fps. Scrub the clip to follow the bank, or download Airmail to edit the animation in Blender.");
};

const comparison = one(".comparison");
const range = one("input", comparison);
range.oninput = () => comparison.style.setProperty("--split", range.value + "%");
for (const editor of all(".editor:has(.choices)")) {
  const buttons = all(".choices button", editor);
  const image = one(".viewer > img", editor);
  const caption = one("figcaption", editor);
  const orbit = one(".orbit", editor);
  for (const button of buttons) {
    button.onclick = () => {
      const { image: id, alt, caption: note } = button.dataset;
      for (const option of buttons) option.setAttribute("aria-pressed", option === button);
      image.src = "assets/" + id + ".webp";
      image.alt = alt;
      caption.textContent = note;
      if (orbit) orbit.hidden = id !== "biplane";
      if (editor.contains(comparison)) comparison.hidden = id !== "night-patrol";
    };
  }
  function enlarge() {
    const active = one('[aria-pressed="true"]', editor);
    const detail = new Image();
    detail.alt = image.alt;
    detail.src = image.src;
    const note = active.dataset.image === "night-patrol" ? cards[0].dataset.note : caption.textContent;
    showMedia(one("h2", editor).textContent + " · " + active.textContent.trim(), detail, note);
  }
  one(".expand", editor).onclick = enlarge;
  image.onclick = enlarge;
}

for (const tool of all(".tools a")) {
  tool.onclick = event => {
    event.preventDefault();
    const detail = new Image();
    detail.src = tool.href;
    detail.alt = one("img", tool).alt;
    showMedia(one("h3", tool).textContent, detail, one("p", tool).textContent);
  };
}
