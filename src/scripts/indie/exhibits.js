import { mechanism, paperScenery } from "./miniatures.js";
import { keepsake } from "./keepsakes.js";
import { railway } from "./railway.js";

const root = document.documentElement;
const paused = () => root.hasAttribute("data-motion-paused");
const night = () => root.dataset.theme === "dark";

// Stop the clocks offscreen or in another tab. Keep the last frame on
// pause, including when a year changes while the train is between stops.
function exhibit(element, setup) {
  let visible = false,
    frame,
    generation = 0,
    draw,
    seconds = 0;
  function play() {
    cancelAnimationFrame(frame);
    if (!draw || !visible || document.hidden || paused()) return;
    let last = performance.now();
    function tick(now) {
      if (now - last >= 32) {
        const step = Math.min(0.1, (now - last) / 1000);
        last = now;
        seconds += step;
        draw(seconds, step);
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  async function refresh() {
    const id = ++generation;
    draw = null;
    play();
    if (!visible) return;
    try {
      const mount = await setup();
      if (id !== generation) return;
      draw = mount();
      seconds = 0;
      draw(seconds, 0);
      play();
    } catch {
      // The printed artwork and project controls also work without canvas.
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !draw) refresh();
    else play();
  }).observe(element);
  document.addEventListener("visibilitychange", play);
  new MutationObserver(play).observe(root, { attributeFilter: ["data-motion-paused"] });
  new MutationObserver(refresh).observe(root, { attributeFilter: ["data-theme"] });
  return refresh;
}

for (const prop of document.querySelectorAll(".keepsake")) {
  const img = prop.querySelector("img");
  exhibit(prop, async () => {
    await img.decode();
    return () => keepsake(img, prop.closest("[data-collection]")?.dataset.collection ?? "post");
  });
}

const showcase = document.querySelector(".showcase");
const paint = exhibit(showcase, async () => {
  const panel = showcase.querySelector("[data-panel]:not([hidden])");
  const stage = panel.querySelector(".studio-stage");
  // Native lazy loading may fetch well beyond the viewport. Only request
  // a full model once the reader actually reaches the display.
  const model = new Image();
  model.src = stage.querySelector("img").dataset.model;
  await model.decode();
  return () => {
    const pos = Number(panel.dataset.position);
    const backdrop = paperScenery(pos, night());
    const canvas = document.createElement("canvas");
    const render = mechanism(canvas, model, pos, night());
    showcase.querySelectorAll("canvas").forEach((layer) => layer.remove());
    stage.append(backdrop, canvas);
    return (seconds) => render(seconds, paused());
  };
});

const valley = document.querySelector(".valley");
const stops = [...document.querySelectorAll(".year-select button")];
let express, destination;
function stopAt(index) {
  destination = index;
  if (!express) return;
  express.travel(index, paused());
  if (paused()) express.draw(0, night());
}
exhibit(valley.parentElement, async () => {
  const img = valley.querySelector("img");
  await img.decode();
  return () => {
    if (!express) {
      express = railway(valley, img, stops);
      if (destination !== undefined) stopAt(destination);
      else if (paused())
        express.travel(
          stops.findIndex((stop) => stop.getAttribute("aria-pressed") === "true"),
          true,
        );
    }
    return (_, delta) => express.draw(delta, night());
  };
});

const shelves = document.querySelector(".shelves");
let modelButton = shelves.querySelector('[aria-pressed="true"]');
const wind = exhibit(shelves, async () => {
  const button = modelButton;
  const img = button.querySelector("img");
  await img.decode();
  return () => {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const render = mechanism(canvas, img, Number(button.dataset.position), night(), 0.42);
    shelves.querySelector("canvas")?.remove();
    img.after(canvas);
    // A quicker first beat makes the tiny gears and figures legible on a phone.
    return (seconds) => render(seconds * 1.35 + 0.72 * (1 - Math.exp(-seconds * 4)), paused());
  };
});
function preview(button, replay = false) {
  if (!button || (!replay && button === modelButton)) return;
  modelButton = button;
  wind();
}
function resetPreview() {
  preview(shelves.querySelector('[aria-pressed="true"]'));
}
// Scrolling a shelf under a stationary cursor must not replace a focus preview.
shelves.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "touch") preview(event.target.closest("button"));
});
shelves.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "touch") return;
  if (shelves.contains(document.activeElement)) preview(document.activeElement.closest("button"));
  else resetPreview();
});
shelves.addEventListener("focusin", (event) => preview(event.target.closest("button")));
shelves.addEventListener("focusout", (event) => {
  if (!shelves.contains(event.relatedTarget)) resetPreview();
});

for (const section of document.querySelectorAll("[data-exhibit]")) {
  const controls = [...section.querySelectorAll("button[aria-controls]")];
  const panels = controls.map((button) => document.getElementById(button.getAttribute("aria-controls")));
  function select(index) {
    const changed = panels[index].hidden;
    panels.forEach((panel, i) => {
      panel.hidden = index !== i;
      controls[i].setAttribute("aria-pressed", String(i === index));
    });
    if (section.contains(showcase) && changed) paint();
    if (section.contains(valley)) stopAt(index);
    if (section.contains(shelves)) preview(controls[index], true);
  }
  controls.forEach((button, index) => {
    button.addEventListener("click", () => select(index));
  });
  // Keep old shipped-story bookmarks and direct links to individual builds usable.
  function restore() {
    const index = panels.findIndex((panel) => "#" + panel.id === location.hash);
    if (index < 0) return;
    select(index);
    section.scrollIntoView({ behavior: "instant" });
  }
  window.addEventListener("hashchange", restore);
  restore();
}

// Watch the stationary mounts so a hinge never changes its own visibility.
// A model can open again after leaving the viewport, without flickering at an edge.
const mounts = new Map();
for (const model of document.querySelectorAll(
  ".keepsake, .studio-stage, .valley, .shelf-model, .project-icon",
)) {
  mounts.set(model.parentElement, model);
}
// Finish the hinge before changing the contents of a model or interacting with it.
function stand(model) {
  model.dataset.fold = "open";
}
const entrances = new IntersectionObserver(
  (entries) => {
    if (paused()) return;
    const groups = new Map();
    for (const { target, isIntersecting, intersectionRatio, boundingClientRect, rootBounds } of entries) {
      const model = mounts.get(target);
      if (!isIntersecting) {
        model.dataset.fold = "ready";
        continue;
      }
      // A tall landscape in a short viewport might never reach the usual threshold.
      const shortView = rootBounds && boundingClientRect.height > rootBounds.height;
      if (intersectionRatio < 0.4 && !shortView) continue;
      if (model.dataset.fold !== "ready") continue;
      const group = target.parentElement;
      const order = groups.get(group) ?? 0;
      groups.set(group, order + 1);
      model.style.setProperty("--fold-delay", Math.min(order * 68, 544) + "ms");
      model.dataset.fold = "rising";
    }
  },
  { rootMargin: "-52px 0px 0px", threshold: [0, 0.4] },
);

for (const [mount, model] of mounts) {
  model.addEventListener("animationend", (event) => {
    if (event.target === model && event.animationName === "unfold-model" && model.dataset.fold === "rising")
      stand(model);
  });
  mount.addEventListener("focusin", () => {
    if (!paused()) stand(model);
  });
}
function syncEntrances(resume = false) {
  entrances.disconnect();
  for (const [mount, model] of mounts) {
    delete model.dataset.fold;
    if (paused()) continue;
    // Leave anything already on screen standing when motion is resumed.
    const rect = resume && mount.getBoundingClientRect();
    if (rect && rect.top < innerHeight && rect.bottom > 52) stand(model);
    else model.dataset.fold = "ready";
    entrances.observe(mount);
  }
}
new MutationObserver(() => syncEntrances(true)).observe(root, { attributeFilter: ["data-motion-paused"] });
syncEntrances();
