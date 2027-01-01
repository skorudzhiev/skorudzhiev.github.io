import { ease, surface } from "./paper.js";

// Coordinates follow the 2172 × 724 paper panorama. Only the band around
// the track is redrawn in motion. Keep the original print as the fallback.
const engine = new Path2D(
  "M1235 598L1257 578L1275 572Q1246 552 1267 532L1267 517L1277 515L1280 530L1286 530L1280 501L1304 501L1299 530L1316 530L1316 519L1325 509L1334 520L1335 530L1349 530L1349 517L1359 507L1370 518L1370 530L1379 530L1379 522L1386 513L1396 522L1396 530L1401 530L1399 511Q1403 504 1413 505L1463 505L1472 510L1465 516L1467 582L1453 583Q1450 601 1434 600L1286 599Z",
);
const coaches = [1471, 1661, 1853].map((x, i) => {
  const end = [1658, 1851, 2038][i];
  return new Path2D(
    `M${x} 528 Q${x + 2} 512 ${x + 15} 512 H${end - 16} Q${end - 3} 512 ${end} 528 H${end - 5} V586 h-11 l-12 13 H${x + 29} l-10-13 H${x + 5} V528Z`,
  );
});
// The train disappears behind the houses and the stone lip of the tunnel.
const track = new Path2D(
  "M546 340H1938L1970 433L1995 492Q2012 426 2074 473L2088 504V601H635L645 590L630 578L602 570L583 568L556 573L570 546L564 531L573 543L566 509L542 499Z",
);

function cut(ctx, source, path) {
  ctx.save();
  ctx.clip(path);
  ctx.drawImage(source, 0, 0);
  ctx.restore();
}

function scenery(image) {
  // Overlap textured cut-paper hills and cypresses where the printed
  // train and steam would otherwise show through the moving carriages.
  const c = surface(2172, 724);
  c.drawImage(image, 0, 0);
  function hill(path, sx, sy, sw, sh, dx, dy, dw, dh) {
    c.save();
    c.clip(new Path2D(path));
    c.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
    c.restore();
  }
  hill(
    "M1200 524Q1330 450 1404 421Q1492 394 1559 465L1600 556H1200Z",
    1112,
    419,
    137,
    116,
    1197,
    401,
    404,
    159,
  );
  const pine = new Path2D(
    "M654 456 Q640 492 636 527L642 524L634 556L641 552L634 573L670 572L665 552L671 555L667 530L671 534Q666 488 654 456Z",
  );
  function cypress(x, y, h, w) {
    c.save();
    c.translate(x, y);
    c.scale(w / 37, h / 117);
    c.translate(-653, -573);
    cut(c, image, pine);
    c.restore();
  }
  for (let i = 0; i < 26; i++) {
    const x = 1262 + i * 11;
    cypress(x, 517, 32 + 56 * Math.sin((i / 25) * Math.PI) + ((i * 41) % 21), 16 + (i % 4) * 2);
  }
  hill(
    "M1144 582 Q1336 476 1480 508 Q1580 530 1730 493L1888 518V599H1144Z",
    761,
    501,
    455,
    83,
    1140,
    482,
    755,
    119,
  );
  // Continue the folded rock face under the red flowers, then reflect
  // the exposed masonry to finish the near side of the tunnel mouth.
  hill(
    "M1690 600L1760 506L1807 512L1846 498L1883 514L1932 481L1967 471V600Z",
    1837,
    471,
    129,
    39,
    1690,
    471,
    277,
    129,
  );
  // Match the narrow strip of brick hidden by the last coach.
  c.save();
  c.translate(4088, 0);
  c.scale(-1, 1);
  c.drawImage(image, 2041, 501, 82, 99, 2041, 501, 82, 99);
  c.restore();

  const olives = new Path2D(
    "M1574 510L1596 494L1611 490L1617 482L1632 478L1640 467L1653 469L1661 460L1672 458L1683 455L1694 449L1703 450L1713 444L1725 446L1732 444L1749 453L1763 463L1758 477L1782 472L1770 506Z",
  );
  function grove(x, y, scale) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.translate(-1574, -510);
    cut(c, image, olives);
    c.restore();
  }
  for (const [x, y, size] of [
    [1210, 540, 1.08],
    [1321, 514, 0.92],
    [1509, 539, 1.14],
    [1605, 552, 1.1],
    [1677, 592, 1.23],
  ])
    grove(x, y, size);
  for (let i = 0; i < 36; i++) {
    const x = 1200 + i * 19;
    const h = 21 + ((i * 43) % 31) + 69 * Math.max(0, Math.sin(i * 0.4)) ** 3;
    cypress(x, 592, h, 23 + (i % 4) * 3);
  }
  for (const [x, size] of [
    [1220, 0.8],
    [1325, 1.2],
    [1600, 0.83],
    [1772, 0.92],
  ])
    grove(x, 596, size);
  cypress(1920, 592, 114, 42);
  cypress(1946, 596, 90, 35);
  grove(1806, 601, 0.7);
  for (let x = 1180; x < 1965; x += 132) {
    const w = Math.min(132, 1965 - x);
    c.drawImage(image, 973, 585, w, 16, x, 585, w, 16);
  }
  c.fillStyle = "#372015";
  c.fillRect(621, 598, 1460, 3);
  return c.canvas;
}

function glow(ctx, x, y, radius, intensity) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, "#ffffd3");
  light.addColorStop(0.21, "#ffcc56c0");
  light.addColorStop(1, "#ff8b1800");
  ctx.save();
  ctx.globalAlpha = intensity;
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  ctx.restore();
}

function rollingStock(image) {
  const body = surface(830, 108);
  body.translate(-1220, -498);
  body.fillStyle = "#402315";
  body.fillRect(1460, 574, 425, 5);
  for (const path of [engine, ...coaches]) cut(body, image, path);
  return body.canvas;
}

function wheels(c, image, distance) {
  // One revolution per circumference. The pins on the three drivers
  // translate the coupling rod together, even when the train reverses.
  const angle = distance / 15;
  for (const [x, y, r] of [
    [1301, 589, 8],
    [1337, 586, 12],
    [1361, 585, 14],
    [1396, 584, 15],
    [1436, 586, 12],
  ]) {
    c.save();
    c.translate(x, y);
    c.rotate(distance / (x === 1301 ? 8 : 15));
    c.beginPath();
    c.arc(0, 0, r, 0, Math.PI * 2);
    c.clip();
    c.drawImage(image, x - r, y - r, 2 * r, 2 * r, -r, -r, 2 * r, 2 * r);
    c.restore();
  }
  c.save();
  c.translate(6 * Math.cos(angle), 6 * Math.sin(angle));
  c.fillStyle = "#88481e";
  c.fillRect(1336, 584, 62, 4);
  c.fillStyle = "#ffcc72";
  c.fillRect(1336, 584, 62, 2);
  for (const x of [1337, 1361, 1396]) c.fillRect(x - 2, 582, 5, 6);
  c.restore();
}

function exhaust(c, image, t, speed) {
  const flow = Math.max(-1, Math.min(1, -speed / 165));
  for (let i = 0; i < 9; i++) {
    const age = (t * 0.57 + i / 9) % 1;
    const r = 6 + age * 23;
    const x = 1291 + (34 + flow * 135) * age + Math.sin(age * 12 + i) * 6 * age;
    const y = 501 - 96 * age + Math.sin(i * 23) * 9 * age;
    c.save();
    c.globalAlpha = ease(age * 9) * (1 - ease((age - 0.45) / 0.55));
    c.fillStyle = "#41230867";
    c.beginPath();
    c.arc(x + 2, y + 4, r, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.clip();
    c.drawImage(image, 1424, 440, 34, 32, x - r, y - r, 2 * r, 2 * r);
    c.restore();
  }
}

export function railway(valley, image, stops) {
  const hills = scenery(image);
  const train = rollingStock(image);
  const c = surface(2172, 272);
  c.canvas.className = "express";
  c.translate(0, -340);
  const portrait = matchMedia("(max-width: 550px)");
  const station = (index) => {
    const mobile = portrait.matches;
    return (mobile ? 810 : 706) + (index * (mobile ? 938 : 805)) / Math.max(1, stops.length - 1);
  };
  // Measure the fixed frame, not the paper layer as it unfolds.
  const frame = valley.parentElement;
  const nav = document.querySelector(".indie-index");
  const tunnel = 1945,
    town = 510;
  function routeProgress() {
    const rect = frame.getBoundingClientRect();
    const bridge = rect.top + (rect.height * 550) / 724;
    return Math.max(0, Math.min(1, (innerHeight - bridge) / Math.max(1, innerHeight - nav.offsetHeight)));
  }
  let progress = routeProgress();
  let x = tunnel + (town - tunnel) * progress;
  let journey,
    anchor,
    phase = 0,
    speed = 0;
  function travel(index, paused) {
    progress = routeProgress();
    if (paused) {
      x = station(index);
      anchor = { progress, x };
      journey = null;
    } else {
      journey = {
        index,
        origin: x,
        elapsed: 0,
        duration: Math.min(3, 0.8 + Math.abs(station(index) - x) / 610),
      };
    }
  }

  // A year click can land during smooth anchor navigation or touch inertia.
  // Ignore that residual scrolling until arrival, but let a new gesture take over.
  function takeControl() {
    if (!journey) return;
    anchor = { progress: routeProgress(), x };
    journey = null;
  }
  window.addEventListener("wheel", takeControl, { passive: true });
  window.addEventListener("touchmove", takeControl, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (["PageUp", "PageDown", "ArrowUp", "ArrowDown", "Home", "End", " "].includes(event.key)) takeControl();
  });

  // A selected stop adds a waypoint at the current scroll position. Joining
  // it to both ends of the bridge makes the journey reversible in either direction.
  function position(p) {
    if (!anchor) return tunnel + (town - tunnel) * p;
    if (p === anchor.progress) return anchor.x;
    const forward = p > anchor.progress;
    const span = (forward ? 1 : 0) - anchor.progress;
    return anchor.x + ((p - anchor.progress) / span) * ((forward ? town : tunnel) - anchor.x);
  }
  function draw(delta, night) {
    phase += delta;
    const previous = x;
    const next = routeProgress();
    if (journey) {
      progress = next;
      journey.elapsed += delta;
      const f = journey.elapsed / journey.duration;
      x = journey.origin + (station(journey.index) - journey.origin) * ease(f);
      if (f >= 1) {
        anchor = { progress, x };
        journey = null;
      }
    } else if (next !== progress) {
      progress = next;
      x = position(progress);
      if (progress === 0 || progress === 1) anchor = null;
    }
    // The smoke trails a little behind changes of direction.
    const velocity = delta ? Math.max(-180, Math.min(180, (x - previous) / delta)) : 0;
    speed += (velocity - speed) * (1 - Math.exp(-7 * delta));
    c.clearRect(0, 340, 2172, 272);
    c.save();
    c.clip(track);
    c.translate(x - 1269, 0);
    c.fillStyle = "#23120090";
    c.fillRect(1244, 596, 794, 5);
    c.drawImage(train, 1220, 498);
    wheels(c, image, x - 1269);
    exhaust(c, image, phase, speed);
    if (night) {
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 5; i++)
          glow(c, 1508 + j * 190 + i * 30, 548, 23, 0.54 + 0.15 * Math.sin(phase * 3 + i * 8 + j));
      c.fillStyle = "#ffe69338";
      c.fill(new Path2D("M1264 546L1110 530L1105 598H1150L1264 559Z"));
    }
    glow(c, 1266, 551, night ? 82 : 40, 0.9);
    c.restore();
    const shade = c.createLinearGradient(1980, 0, 2088, 0);
    shade.addColorStop(0, "#170c0400");
    shade.addColorStop(1, "#170c04ea");
    c.fillStyle = shade;
    c.fillRect(1980, 502, 108, 98);
    // Trackside lamps line up with the three stopping points.
    stops.forEach((_, i) => {
      const sx = station(i) - 36;
      const live = Math.abs(x - station(i)) < 80;
      c.fillStyle = "#452616";
      c.fillRect(sx - 3, 563, 6, 40);
      c.fillStyle = "#dfa74e";
      c.fillRect(sx - 2, 562, 2, 38);
      for (const [r, fill] of [
        [12, "#542d14"],
        [10, "#edb75b"],
        [8, "#402311"],
        [6, live ? "#fff0a1" : "#963229"],
      ]) {
        c.fillStyle = fill;
        c.beginPath();
        c.arc(sx, 562, r, 0, 2 * Math.PI);
        c.fill();
      }
      if (live) glow(c, sx, 562, 33, 1);
    });
  }
  hills.className = "hills";
  valley.append(hills, c.canvas);
  return { draw, travel };
}
