// A pop-up spread has four hinged paper pieces on a flexible double-sided leaf.
// The folds share a baseline. Surface coordinates are in millimetre-like book units.
const W = 1585,
  H = 992,
  spine = 792.5;
export const ease = (u) => ((u = Math.max(0, Math.min(1, u))), u * u * (3 - 2 * u));
export function surface(width = W, height = H) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  return c.getContext("2d");
}
// Die lines for left, middle and right landmarks. The lower skyline rises behind them.
const dies = [
  [
    "M48 670L46 484 94 470 208 359 204 294 Q189 188 375 175 Q467 170 470 287L408 350 507 471 521 685",
    "M509 695L534 315 603 263 881 264 1008 380 1037 565 984 695",
    "M1085 688L1085 434 1165 399 1165 245 1262 174 1305 153 1305 91 1461 83 1458 149 1553 233 1552 697",
  ],
  [
    "M52 706L52 340 172 230 293 192 402 208 504 290 519 690",
    "M506 708L506 478 551 458 563 236 939 230 965 297 940 369 1009 557 1014 704",
    "M1086 700L1084 251 1224 189 1320 139 1420 161 1541 250 1543 720",
  ],
  [
    "M69 702L103 377 242 304 309 214 430 206 503 257 523 673",
    "M525 686L562 336 505 263 539 198 607 198 709 240 821 215 928 265 973 394 986 676",
    "M1071 707L1103 346 1220 245 1372 188 1532 228 1547 690",
  ],
  [
    "M41 708L39 407 134 336 253 298 373 299 493 352 519 699",
    "M513 698L533 275 599 247 1033 269 1074 379 1078 679",
    "M1070 710L1070 420 1156 288 1257 247 1342 177 1403 87 1510 83 1543 221 1543 694",
  ],
  [
    "M56 710L59 387 164 299 517 296 547 722",
    "M523 701L515 450 651 290 789 243 929 292 1038 423 1045 709",
    "M1041 707L1044 451 1153 305 1290 246 1415 300 1544 444 1547 716",
  ],
];
const cutPaths = [
  "M22 215 Q144 191 194 176 Q338 133 432 181L496 236 656 225 945 216 1100 214 1153 202 1236 158 1301 149 1304 87Q1383 71 1468 80L1467 149 1555 201 1562 298",
  "M22 270 Q140 204 302 187Q477 191 517 243L966 233 1096 213Q1301 56 1563 241",
  "M22 212L190 200 398 198 499 199 533 197 615 198 685 211 963 204 1103 204 1227 161 1378 180 1563 218",
  "M22 218L322 205 696 222 1044 212 1172 207 1311 130 1407 79 1519 76 1563 190",
  "M22 80L92 78 244 208 1120 205 1305 209 1481 81 1563 83",
];
export function popKit(source, index, night, scale = 1) {
  // Keep the die coordinates fixed, but sample smaller backing stores on phones.
  function layer() {
    const ctx = surface(Math.ceil(W * scale), Math.ceil(H * scale));
    ctx.scale(scale, scale);
    return ctx;
  }
  const paper = layer(),
    mask = new Path2D(cutPaths[index] + "L1563 757Q1260 741 1063 753 T581 751Q308 746 22 756Z");
  paper.drawImage(source, 0, 0, W, H);
  paper.save();
  paper.clip(mask);
  // Letterpress inside the folds, visible only while the scene is tucked away.
  const g = paper.createLinearGradient(0, 169, 0, 754);
  const palette = night ? ["#172846", "#14223e", "#09142b"] : ["#ffe9c6", "#ffe2b7", "#e2b87f"];
  palette.forEach((v, i) => g.addColorStop(i * 0.5, v));
  paper.fillStyle = g;
  paper.fillRect(0, 0, W, H);
  const gold = night ? "#ffd282" : "#945922";
  paper.strokeStyle = gold;
  paper.globalAlpha = 0.16;
  paper.lineWidth = 1.5;
  for (let i = 0; i < 27; i++) {
    paper.beginPath();
    for (let j = 0; j <= W; j += 5) {
      const y = 313 + i * 19 + 52 * Math.sin(i * 0.115 + j * 0.009) + 31 * Math.sin(j * 0.013 - i * 0.12);
      paper.lineTo(j, y);
    }
    paper.stroke();
  }
  for (let side of [-1, 1]) {
    const cx = spine + side * 375,
      cy = 481;
    paper.save();
    paper.translate(cx, cy);
    paper.fillStyle = night ? "#101e38" : "#f6d9a8";
    paper.globalAlpha = 1;
    paper.beginPath();
    paper.arc(0, 0, 152, 0, Math.PI * 2);
    paper.fill();
    paper.globalAlpha = 0.7;
    for (let r of [109, 121, 147, 153]) {
      paper.beginPath();
      paper.arc(0, 0, r, 0, Math.PI * 2);
      paper.stroke();
    }
    for (let k = 0; k < 60; k++) {
      paper.rotate(Math.PI / 30);
      paper.beginPath();
      paper.moveTo(0, 124);
      paper.lineTo(0, k % 5 === 0 ? 144 : 134);
      paper.stroke();
    }
    paper.fillStyle = gold;
    if (side === -1) {
      for (let k = 0; k < 8; k++) {
        paper.rotate(Math.PI / 4);
        paper.beginPath();
        paper.moveTo(-8, 12);
        paper.lineTo(-5, 78);
        paper.lineTo(7, 79);
        paper.lineTo(10, 12);
        paper.fill();
      }
    } else {
      paper.font = "italic bold 99px Georgia,serif";
      paper.textAlign = "center";
      paper.fillText("0" + (index + 1), 0, 33);
    }
    paper.restore();
  }
  paper.globalAlpha = 0.6;
  paper.stroke(mask);
  paper.restore();
  const layers = [];
  const ridge = layer();
  ridge.save();
  ridge.clip(mask);
  ridge.drawImage(source, 0, 0, W, H);
  // Partition the landscape along each outline. Slight overlap prevents hairlines at rest.
  for (let j = 0; j < 3; j++) {
    const path = new Path2D(
      dies[index][j] + "L" + [520, 1072, 1549][j] + " 747 L" + [44, 516, 1074][j] + " 747Z",
    );
    const part = layer();
    part.clip(mask);
    part.clip(path);
    part.drawImage(source, 0, 0, W, H);
    layers.push(part.canvas);
    ridge.globalCompositeOperation = "destination-out";
    ridge.fill(path);
  }

  // Behind the moving faces, a second tier of paper foothills fills the backs
  // of the die cuts, as in a layered theatre. Opaque skyline above the horizon.
  ridge.globalCompositeOperation = "destination-over";
  for (let i = 0; i < 5; i++) {
    const k = i === 0 ? 0 : 4 - i;
    const band = night
      ? ["#172334", "#123149", "#233657", "#445079", "#2d385d"]
      : ["#899863", "#a2b17f", "#bdd3c3", "#bfdaeb", "#fff3db"];
    const hill = new Path2D();
    hill.moveTo(0, H);
    for (let x = 0; x <= W + 10; x += 12) {
      const y = 623 - 105 * k + 38 * Math.sin(x * 0.006 + k * 2) + 18 * Math.cos(x * 0.023 - k);
      hill.lineTo(x, y);
    }
    hill.lineTo(W, H);
    hill.closePath();
    ridge.fillStyle = band[k];
    ridge.fill(hill);
  }
  ridge.fillStyle = night ? "#192847" : "#f9dfb9";
  ridge.fillRect(0, 0, W, H);
  ridge.restore();
  const crease = paper.createLinearGradient(spine - 48, 0, spine + 48, 0);
  ["#38200c00", "#311a0f26", "#1e0f0455", "#ffffff26", "#24120800"].forEach((v, i) =>
    crease.addColorStop([0, 0.44, 0.495, 0.57, 1][i], v),
  );
  paper.fillStyle = crease;
  paper.fillRect(spine - 48, 35, 96, 833);
  return {
    index,
    scale,
    paper: paper.canvas,
    source,
    panels: [ridge.canvas, ...layers],
    dispose() {
      for (const layer of [paper.canvas, ridge.canvas, ...layers]) layer.width = 0;
    },
  };
}
// Back-to-front rigid rotation of die-cut faces in perspective. A narrow scanline
// is projected independently along the local hinge, keeping the binding fixed.
export function foldScene(ctx, kit, u, dir) {
  if (u >= 0.9999) {
    ctx.drawImage(kit.source, 0, 0, W, H);
    return;
  }
  ctx.drawImage(kit.paper, 0, 0, W, H);
  if (u <= 0) return;
  const D = 3050,
    base = 754;
  for (let j = 0; j < 4; j++) {
    const offset = (j === 0 ? 0 : dir > 0 ? j : 4 - j) * 0.042;
    const f = ease((u - offset) / 0.874);
    if (!f) continue;
    const phi = (1 - f) * Math.PI * 0.5,
      cs = Math.cos(phi),
      sn = Math.sin(phi),
      panel = kit.panels[j];
    const project = (y) => {
      const dz = (base - y) * sn,
        zoom = D / (D + dz);
      return [spine * (1 - zoom), base - (base - y) * cs * zoom, zoom];
    };
    const x0 = [0, 24, 490, 1020][j],
      width = [W, 540, 601, 558][j];
    if (f < 1) {
      const y0 = project(152)[1];
      ctx.save();
      ctx.translate(spine + (j ? 4 : 0), base);
      ctx.scale(1, (base - y0) / 606);
      ctx.translate(-spine, -base);
      ctx.globalAlpha = 0.26 * sn;
      ctx.fillStyle = "#160c05";
      if (j) {
        const p = new Path2D(dies[kit.index][j - 1] + "L" + (x0 + width) + " 750L" + x0 + " 750Z");
        ctx.fill(p);
      } else ctx.fill(new Path2D(cutPaths[kit.index] + "L1563 750 H22Z"));
      ctx.restore();
    }
    if (f === 1) {
      ctx.drawImage(panel, 0, 0, W, H);
      continue;
    }
    const step = kit.scale === 1 ? 3 : 6;
    for (let y = 70; y < 760; y += step) {
      const [x, top, k] = project(y),
        bottom = project(y + step)[1];
      const y0 = Math.round(top),
        y1 = Math.round(bottom);
      if (y1 === y0) continue;
      const dy = step / (bottom - top);
      ctx.drawImage(
        panel,
        x0 * kit.scale,
        (y + (y0 - top) * dy) * kit.scale,
        width * kit.scale,
        (y1 - y0) * dy * kit.scale,
        x + x0 * k,
        y0,
        width * k,
        y1 - y0,
      );
    }
  }
}
// A double-sided page is integrated from the gutter outward in fixed arc-length
// sections. A smaller rotation at the free edge creates a traveling curl.
// Camera distance determines foreshortening. Draw far sections before near ones.
function turnSheet(ctx, oldPaper, newPaper, progress, dir) {
  const { sin, cos, PI, abs } = Math;
  if (progress <= 0 || progress >= 1) {
    ctx.drawImage(progress <= 0 ? oldPaper : newPaper, 0, 0);
    return;
  }
  const q = progress,
    wave = sin(q * PI),
    D = 3800,
    tip = spine - 18;
  function half(tex, side) {
    const x = side < 0 ? 0 : spine;
    ctx.drawImage(tex, x, 0, spine, H, x, 0, spine, H);
  }
  half(oldPaper, -dir);
  half(newPaper, dir);
  const strips = [];
  let x = 0,
    z = 0;
  const arc = 3;
  const point = (x, z) => {
    let k = D / (D - z);
    return [spine + dir * x * k, 456 * (1 - k), k];
  };
  for (let l = 0; l < tip; l += arc) {
    const len = Math.min(arc, tip - l),
      r = (l + len / 2) / tip;
    const angle = Math.PI * q + wave * (0.51 - 1.09 * r + 0.14 * sin(2 * PI * r)),
      p = point(x, z);
    x += len * cos(angle);
    z += len * sin(angle);
    const p2 = point(x, z);
    strips.push({ l, p, p2, len, z, angle });
  }
  const tx = point(x, z)[0];
  // Moving cast shadow under the free edge and darker paper deep in the binding.
  ctx.save();
  ctx.globalAlpha = 0.66 * wave;
  const cast = ctx.createLinearGradient(tx - 170, 0, tx + 210, 0);
  cast.addColorStop(0, "#1b0e0000");
  cast.addColorStop(0.4, "#1b0e0077");
  cast.addColorStop(0.62, "#1b0e00a5");
  cast.addColorStop(1, "#1b0e0000");
  ctx.fillStyle = cast;
  ctx.fillRect(16, 16, W - 32, 853);
  ctx.restore();
  strips.sort((a, b) => a.z - b.z);
  for (const { l, p, p2, len, angle } of strips) {
    const delta = p2[0] - p[0],
      back = dir * delta < 0;
    const side = back ? -dir : dir;
    const sx = side > 0 ? spine + l : spine - l - len;
    const k = (p[2] + p2[2]) * 0.5;
    const top = side > 0 ? p[1] : p2[1],
      xx = Math.round(Math.min(p[0], p2[0]));
    const ww = Math.round(Math.max(p[0], p2[0])) - xx;
    if (ww === 0) continue;
    const sub = xx - Math.min(p[0], p2[0]);
    const advance = len / abs(delta);
    const sy = 5 + 25 * Math.pow(1 - l / tip, 5),
      sh = 868 - sy - 13 * sin((l / tip) * PI) + 8 * cos((2 * PI * l) / tip);
    const yy = top + sy * k;
    ctx.drawImage(back ? newPaper : oldPaper, sx + sub * advance, sy, advance * ww, sh, xx, yy, ww, sh * k);
    const shade = wave * (0.07 + 0.44 * (1 - abs(cos(angle))) + 0.12 * cos(angle * 3));
    ctx.fillStyle = "rgba(31,13,5," + Math.max(0, shade) + ")";
    ctx.fillRect(xx, yy, ww, sh * k);
    ctx.fillStyle =
      "rgba(255,235,189," + wave * (l > tip - 5 ? 0.89 : 0.19 * Math.pow(sin(angle * 2), 6)) + ")";
    ctx.fillRect(xx, yy, ww, sh * k);
  }
}
// Build both physical sides once per gesture. Finger reversal retraces the same geometry.
export function paperTurn(target, from, to, i, j, dir, dark) {
  const before = popKit(from, i, dark),
    after = popKit(to, j, dark);
  const ctx = target.getContext("2d");
  function paint(p) {
    if (p < 0.252) foldScene(ctx, before, 1 - p / 0.252, -dir);
    else if (p > 0.735) foldScene(ctx, after, (p - 0.735) / 0.265, dir);
    else turnSheet(ctx, before.paper, after.paper, (p - 0.252) / 0.483, dir);
  }
  return {
    paint,
    cleanup() {
      before.dispose();
      after.dispose();
    },
  };
}
