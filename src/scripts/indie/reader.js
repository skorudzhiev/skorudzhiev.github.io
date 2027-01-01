import { makeScene } from "./chapters.js";
import { surface, ease, paperTurn, foldScene, popKit } from "./paper.js";
import { mechanism, paperScenery } from "./miniatures.js";

const book = document.querySelector("#journal");
const mount = book.querySelector(".book-mount");
const status = book.querySelector("[role=status]");
const templates = new Map(
  [...book.querySelectorAll("[data-page]")].map((t) => [t.dataset.page, (t.content ?? t).firstElementChild]),
);
mount.dataset.enhanced = "true";
const stories = [...templates.keys()].filter((k) => k.startsWith("note-"));
const first = templates.keys().next().value;
const base = "/assets/images/indie/book/";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const pocket = matchMedia("(max-width: 750px)");
const night = () => document.documentElement.dataset.theme === "dark";
const art = (page, dark = night()) => base + page.dataset.key + (dark ? "-night" : "-day") + ".webp";
const originalTitle = document.title;
let current,
  page,
  lastChapter = first,
  generation = 0,
  performanceFrame,
  scene,
  seconds = 0;
let paused = reduced.matches,
  visible = true,
  gesture,
  turn,
  draggedPointer = null;
const still = () => paused || reduced.matches;

function stop() {
  cancelAnimationFrame(performanceFrame);
}
function play() {
  stop();
  if (!scene || paused || !visible || document.hidden || turn) return;
  let previous = performance.now();
  function tick(now) {
    const elapsed = now - previous;
    // Keep the paper animation at film cadence on high-refresh phones.
    if (elapsed >= 1000 / 30 - 1) {
      seconds += Math.min(0.1, elapsed / 1000);
      previous = now;
      scene.draw(seconds);
    }
    performanceFrame = requestAnimationFrame(tick);
  }
  performanceFrame = requestAnimationFrame(tick);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  play();
}).observe(mount);
document.addEventListener("visibilitychange", play);
function updateControls() {
  document.documentElement.toggleAttribute("data-motion-paused", paused);
  document.querySelectorAll(".motion-switch").forEach((button) => {
    button.setAttribute("aria-pressed", String(!paused));
    if (button.classList.contains("motion-icon")) {
      button.title = paused ? "Play motion" : "Pause motion";
    } else button.textContent = paused ? "▷ Play motion" : "Ⅱ Pause motion";
  });
}
async function load(url) {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

// The chapter poster and native story markup stay usable while motion assets load.
async function illustrate(repaint = false, delay = 0) {
  const id = ++generation;
  stop();
  scene = null;
  const dark = night(),
    chapter = Number(page.dataset.ch);
  const poster = page.querySelector(".poster"),
    model = page.querySelector(".model");
  const old = page.querySelector("canvas.live");
  delete page.dataset.ready;
  try {
    let draw, canvas;
    if (poster) {
      const url = art(page, dark);
      poster.src = url;
      const button = page.querySelector("[data-theme-button]");
      button.setAttribute("aria-label", dark ? "Day mode" : "Night mode");
      const [image, plate, parts] = await Promise.all([
        poster.decode().then(() => poster),
        load(base + (chapter === 2 && dark ? "observatory-plate" : "cable") + ".webp"),
        load(base + "parts.webp"),
      ]);
      if (id !== generation) return;
      canvas = document.createElement("canvas");
      draw = makeScene(canvas, image, plate, parts, chapter, dark);
      poster.after(canvas);
    } else if (model) {
      const pos = Number(page.dataset.position);
      const landscape = page.querySelector(".landscape");
      const ctx = landscape.getContext("2d");
      const sky = paperScenery(pos, dark);
      await model.decode();
      if (id !== generation) return;
      ctx.clearRect(0, 0, 880, 700);
      ctx.drawImage(sky, 0, 0);
      canvas = document.createElement("canvas");
      canvas.className = "object";
      draw = mechanism(canvas, model, pos, dark);
      model.hidden = true;
      model.after(canvas);
      if (!still() && !repaint) {
        [landscape, canvas].forEach((layer, i) =>
          layer.animate(
            [
              { transform: "rotateX(-88deg) scaleY(.18)", opacity: 0 },
              { transform: "rotateX(8deg) scaleY(1.025)", opacity: 1, offset: 0.77 },
              { transform: "none", opacity: 1 },
            ],
            {
              delay: delay + i * 110,
              duration: 660,
              fill: "backwards",
              easing: "cubic-bezier(.27,.65,.25,1)",
            },
          ),
        );
      }
    } else return;
    canvas.classList.add("live");
    canvas.setAttribute("aria-hidden", "true");
    draw(seconds, paused && seconds === 0);
    if (old) {
      old.classList.remove("live");
      if (still()) old.remove();
      else {
        const fade = old.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 720,
          easing: "ease-in-out",
          fill: "forwards",
        });
        fade.onfinish = () => old.remove();
      }
    }
    scene = { canvas, draw };
    play();
  } catch {
    if (id !== generation) return;
    old?.remove();
    if (model) model.hidden = false;
    status.textContent = "The animation couldn’t load. You can still read the stories.";
  } finally {
    if (id === generation) page.dataset.ready = scene ? "animated" : "static";
  }
}

// Project sheets and the index are real, selectable text. Fold the outgoing
// model away and turn a paper leaf above the two HTML pages.
function turnText(previous, dir, oldScene) {
  const mobile = pocket.matches;
  previous.inert = true;
  previous.setAttribute("aria-hidden", "true");
  previous.style.cssText = "position:absolute;inset:0 0 auto;z-index:2;pointer-events:none";
  mount.append(previous);
  if (previous.classList.contains("chapter") && oldScene) {
    const canvas = oldScene.canvas,
      ctx = canvas.getContext("2d"),
      past = surface();
    past.drawImage(canvas, 0, 0);
    const index = Number(previous.dataset.ch);
    const kit = popKit(past.canvas, index, night(), mobile ? 0.5 : 1);
    const start = performance.now();
    function fold(now) {
      if (!previous.isConnected) {
        kit.dispose();
        return;
      }
      const t = ease((now - start) / 245);
      foldScene(ctx, kit, 1 - t, -dir);
      if (t < 1) requestAnimationFrame(fold);
      else kit.dispose();
    }
    requestAnimationFrame(fold);
  }
  previous.querySelectorAll(".sceneBox canvas").forEach((layer) =>
    layer.animate([{ transform: "none" }, { transform: "rotateX(-88deg) scaleY(.18)", opacity: 0 }], {
      duration: 230,
      fill: "forwards",
    }),
  );
  const leaf = document.createElement("div");
  leaf.className = "turn-leaf";
  leaf.setAttribute("aria-hidden", "true");
  page.append(leaf);
  const duration = mobile ? 680 : 850;
  const angle = dir === 1 ? 0 : -180;
  if (mobile && dir < 0) leaf.style.transformOrigin = "right center";
  const move = leaf.animate(
    [0, 0.17, 0.5, 0.84, 1].map((f) => ({
      offset: f,
      transform:
        "perspective(2200px) rotateY(" +
        (mobile ? -dir * 96 * ease((f - 0.17) / 0.83) : angle - 180 * ease((f - 0.17) / 0.67) * dir) +
        "deg)",
      filter: "brightness(" + (f === 0.5 ? 0.72 : 1) + ")",
      opacity: f === 0 || f === 1 ? 0 : 1,
    })),
    { duration, fill: "both" },
  );
  const mask = (v) => (dir === 1 ? "inset(0 " + v + "% 0 0)" : "inset(0 0 0 " + v + "%)");
  previous.animate(
    mobile
      ? [{ opacity: 1 }, { opacity: 0, offset: 0.24 }, { opacity: 0 }]
      : [
          { clipPath: mask(0) },
          { clipPath: mask(0), offset: 0.17 },
          { clipPath: mask(50), offset: 0.18 },
          { clipPath: mask(50), offset: 0.5 },
          { clipPath: mask(100), offset: 0.84 },
          { clipPath: mask(100) },
        ],
    { duration, fill: "both" },
  );
  move.onfinish = () => {
    previous.remove();
    leaf.remove();
  };
}
function show(key, { direction = 0, focus = false, scroll = false } = {}) {
  const previous = page,
    oldScene = scene;
  stop();
  cancelTurn();
  page = templates.get(key).cloneNode(true);
  if (key === "book-index") page.querySelector("[data-return]").hash = lastChapter;
  if (key.startsWith("chapter-")) lastChapter = key;
  else if (key.startsWith("note-")) lastChapter = page.querySelector("[data-return]").hash.slice(1);
  current = key;
  seconds = 0;
  mount.replaceChildren(page);
  if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
  const changing = previous && direction && !still();
  if (changing) turnText(previous, direction, oldScene);
  updateControls();
  status.textContent = page.dataset.label;
  document.title = key === first ? originalTitle : page.dataset.label + " · Stoyan's Indie Log";
  if (focus) page.querySelector("h2").focus({ preventScroll: true });
  illustrate(false, changing ? (pocket.matches ? 230 : 570) : 0);
}
function navigate(key, direction = 1) {
  if (!templates.has(key)) return;
  if (current !== key || location.hash !== "#" + key) history.pushState(null, "", "#" + key);
  show(key, { direction, focus: true, scroll: true });
}

// Keep ordinary section and ledger fragments native. Only book fragments
// change the reader, including Back/Forward and links pasted into a new tab.
function restore() {
  const hash = location.hash.slice(1);
  if (templates.has(hash) || !hash) show(hash || first, { scroll: !!hash, focus: !!hash });
  else if (!page) show(first);
}
window.addEventListener("hashchange", restore);
function adjacent(dir) {
  return page.querySelector(dir === 1 ? "[data-forward]" : "[data-back]")?.hash.slice(1);
}
function cancelTurn() {
  if (turn) {
    cancelAnimationFrame(turn.frame);
    turn.cleanup?.();
    page.classList.remove("grabbing");
    if (scene) scene.draw(seconds);
    turn = null;
  }
  gesture = null;
}
// A phone has one leaf across the viewport. The miniature folds in the
// canvas while the live title and story links travel together on its hinge.
function portraitTurn(request, source, destination, image) {
  const under = destination.cloneNode(true);
  const old = page;
  under.inert = true;
  under.setAttribute("aria-hidden", "true");
  under.style.cssText = "position:absolute;inset:0 0 auto;pointer-events:none";
  const canvas = surface();
  under.querySelector(".poster").replaceWith(canvas.canvas);
  mount.append(under);
  const front = request.dir > 0 ? old : under;
  const back = request.dir > 0 ? under : old;
  front.style.transformOrigin = "0 50%";
  front.style.zIndex = "2";
  const from = Number(old.dataset.ch),
    to = Number(under.dataset.ch);
  const before = popKit(source, from, night(), 0.5);
  const after = popKit(image, to, night(), 0.5);
  const ctx = scene.canvas.getContext("2d");
  function cleanup() {
    under.remove();
    before.dispose();
    after.dispose();
    canvas.canvas.width = 0;
    old.style.removeProperty("z-index");
    old.style.removeProperty("transform-origin");
    old.style.removeProperty("transform");
    old.style.removeProperty("filter");
  }
  function paint(p) {
    const f = ease((p - 0.2) / 0.57);
    const angle = request.dir > 0 ? f : 1 - f;
    front.style.transform = "perspective(1350px) rotateY(" + -90 * angle + "deg)";
    front.style.filter = "brightness(" + (1 - angle * 0.28) + ")";
    back.style.filter = "brightness(" + (0.68 + 0.32 * angle) + ")";
    foldScene(ctx, before, 1 - p / 0.24, -request.dir);
    foldScene(canvas, after, Math.max(0, (p - 0.74) / 0.26), request.dir);
  }
  return { paint, cleanup };
}

function startTurn(dir, manual = false) {
  if (turn) return;
  const target = adjacent(dir);
  if (!target) return;
  if (!page.classList.contains("chapter") || still() || !scene) {
    if (!manual) navigate(target, dir);
    return;
  }
  stop();
  const request = (turn = { dir, target, p: 0, end: manual ? null : 1 });
  const source = surface();
  source.drawImage(scene.canvas, 0, 0);
  const destination = templates.get(target);
  page.classList.add("grabbing");
  load(art(destination))
    .then((image) => {
      if (turn !== request) return;
      if (!scene) return cancelTurn();
      const animation = pocket.matches
        ? portraitTurn(request, source.canvas, destination, image)
        : paperTurn(
            scene.canvas,
            source.canvas,
            image,
            Number(page.dataset.ch),
            Number(destination.dataset.ch),
            dir,
            night(),
          );
      request.paint = animation.paint;
      request.cleanup = animation.cleanup;
      if (request.end === null) request.paint(request.p);
      else settle(request.end);
    })
    .catch(() => {
      if (turn !== request) return;
      const commit = request.end === 1;
      cancelTurn();
      play();
      if (commit) navigate(target, 0);
    });
}
function settle(end) {
  const active = turn;
  if (!active) return;
  active.end = end;
  if (end === 0 && !active.paint) {
    cancelTurn();
    play();
    return;
  }
  if (!active.paint) return;
  const start = performance.now(),
    from = active.p;
  const duration = Math.max(1, (pocket.matches ? 940 : 1320) * Math.abs(end - from));
  function step(now) {
    if (turn !== active) return;
    const f = Math.min(1, Math.max(0, (now - start) / duration));
    active.p = from + (end - from) * (0.68 * f + 0.32 * ease(f));
    active.paint(active.p);
    if (f < 1) {
      active.frame = requestAnimationFrame(step);
      return;
    }
    if (end) navigate(active.target, 0);
    else {
      cancelTurn();
      play();
    }
  }
  active.frame = requestAnimationFrame(step);
}

// A drag may synthesize a click. A fresh press, even on a toolbar control,
// always starts a separate interaction.
book.addEventListener("pointerdown", (e) => {
  if (e.isPrimary) draggedPointer = null;
});
mount.addEventListener("pointerdown", (e) => {
  const zone = pocket.matches && page.classList.contains("chapter") ? page : e.target.closest("[data-swipe]");
  if (!page.contains(e.target) || !zone || !e.isPrimary || e.button !== 0 || turn) return;
  gesture = {
    zone,
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    last: e.clientX,
    time: e.timeStamp,
    width: zone.clientWidth,
  };
});
mount.addEventListener("dragstart", (e) => e.preventDefault());
mount.addEventListener("pointermove", (e) => {
  const g = gesture;
  if (!g || e.pointerId !== g.id) return;
  const dx = e.clientX - g.x,
    dy = e.clientY - g.y;
  if (!g.dir) {
    if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
      gesture = null;
      return;
    }
    if (Math.abs(dx) < 9) return;
    g.dir = dx < 0 ? 1 : -1;
    g.zone.setPointerCapture(g.id);
    startTurn(g.dir, true);
  }
  g.speed = (-g.dir * (e.clientX - g.last)) / Math.max(1, e.timeStamp - g.time);
  g.last = e.clientX;
  g.time = e.timeStamp;
  g.p = Math.max(0, Math.min(1, (-dx * g.dir) / (0.74 * g.width)));
  if (turn) {
    turn.p = g.p;
    turn.paint?.(g.p);
  }
});
function release(e) {
  const g = gesture;
  if (!g || g.id !== e.pointerId) return;
  gesture = null;
  if (!g.dir) return;
  draggedPointer = e.type === "pointerup" ? g.id : null;
  const commit =
    e.type === "pointerup" && (g.p > 0.38 || (g.p > 0.045 && e.timeStamp - g.time < 90 && g.speed > 0.32));
  if (turn) settle(commit ? 1 : 0);
  else if (commit) navigate(adjacent(g.dir), g.dir);
}
mount.addEventListener("pointerup", release);
mount.addEventListener("pointercancel", release);

document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  if (book.contains(e.target) && e.detail && draggedPointer !== null && e.pointerId === draggedPointer) {
    draggedPointer = null;
    e.preventDefault();
    return;
  }
  const link = e.target.closest("a[href^='#']");
  const key = link?.hash.slice(1);
  if (key === "journal" && current !== lastChapter) {
    e.preventDefault();
    navigate(lastChapter, 0);
    return;
  }
  if (templates.has(key)) {
    e.preventDefault();
    if (turn) return;
    const dir = link.matches("[data-back],[data-return]") ? -1 : 1;
    if (page.classList.contains("chapter") && key === adjacent(dir)) startTurn(dir);
    else navigate(key, book.contains(link) ? dir : 0);
  } else if (e.target.closest("[data-theme-button]")) document.querySelector(".theme-toggle").click();
  else if (e.target.closest("[data-surprise]")) {
    const choices = stories.filter((id) => id !== current);
    navigate(choices[Math.floor(Math.random() * choices.length)]);
  } else if (e.target.closest(".motion-switch")) {
    paused = !paused;
    cancelTurn();
    updateControls();
    play();
  }
});
document.addEventListener("keydown", (e) => {
  if (
    e.defaultPrevented ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    !visible ||
    e.target.closest("input,textarea,select,[contenteditable]")
  )
    return;
  if (e.key === "Escape") {
    if (turn) {
      cancelTurn();
      play();
    } else if (page.querySelector("[data-return]")) navigate(lastChapter, -1);
  }
  if (
    ["ArrowLeft", "ArrowRight"].includes(e.key) &&
    adjacent(1) &&
    (book.contains(e.target) || e.target === document.body)
  ) {
    e.preventDefault();
    startTurn(e.key === "ArrowLeft" ? -1 : 1);
  }
});
pocket.addEventListener("change", () => {
  cancelTurn();
  play();
});
new MutationObserver(() => {
  cancelTurn();
  illustrate(true);
}).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
reduced.addEventListener("change", (e) => {
  if (e.matches) {
    paused = true;
    show(current);
  }
});
restore();
