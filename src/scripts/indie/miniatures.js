import { ease, surface } from "./paper.js";

// The miniature, moving parts and distant scenery share a 627-unit drawing grid.
const TAU = Math.PI * 2;
const wrap = (x) => x - Math.floor(x);
const grain = surface(180, 180);
let rand = 117;
function roll() {
  rand = (Math.imul(rand, 1664525) + 1013904223) >>> 0;
  return rand / 4294967296;
}
for (let i = 0; i < 180 * 180; i++) {
  const n = (roll() * 255) | 0;
  grain.fillStyle = "rgb(" + n + "," + n + "," + n + ")";
  grain.fillRect(i % 180, Math.floor(i / 180), 1, 1);
}
document.querySelector(".indie-page").style.setProperty("--grain", "url(" + grain.canvas.toDataURL() + ")");
export function paperScenery(i, night) {
  const c = surface(880, 700),
    ch = Math.floor(i / 3);
  const swatches = [
    ["#96bfba", "#639084", "#356655"],
    ["#e8ae76", "#dc7147", "#833a38"],
    ["#90accc", "#5f859b", "#325777"],
    ["#d49364", "#a85839", "#633630"],
    ["#bac87a", "#729669", "#2b6555"],
  ];
  const [far, middle, near] = night ? ["#445683", "#2e4268", "#1e3155"] : swatches[ch];
  function shape(d, fill) {
    c.fillStyle = fill;
    c.fill(new Path2D(d));
  }
  function emboss(dx = 3, dy = 5) {
    c.shadowColor = "#250f0055";
    c.shadowOffsetX = dx;
    c.shadowOffsetY = dy;
    c.shadowBlur = 6;
  }
  const sky = c.createLinearGradient(0, 0, 0, 610);
  [
    night ? "#071125" : ch === 1 ? "#99cfdb" : "#86bdc3",
    night ? "#263f70" : "#fbeac3",
    night ? "#ef9458" : "#ffb44d",
  ].forEach((a, j) => sky.addColorStop(j * 0.5, a));
  c.save();
  emboss();
  c.beginPath();
  c.arc(440, 348, 319, Math.PI, 0);
  c.lineTo(759, 543);
  c.lineTo(121, 543);
  c.closePath();
  c.fillStyle = sky;
  c.fill();
  c.restore();
  c.save();
  c.strokeStyle = night ? "#eeae60" : "#ba873d";
  c.lineWidth = 2;
  for (const r of [328, 335]) {
    c.beginPath();
    c.arc(440, 348, r, -Math.PI, 0);
    c.stroke();
  }
  c.restore();
  const x = i % 2 ? 637 : 239,
    y = 175;
  c.save();
  emboss();
  c.translate(x, y);
  if (night) {
    shape("M20 -45A51 51 0 1 0 49 23Q-18 28 20 -45", "#ffdc90");
  } else {
    c.fillStyle = "#ffba36";
    c.beginPath();
    c.arc(0, 0, 53, 0, TAU);
    c.fill();
    c.shadowColor = "transparent";
    c.strokeStyle = "#ffe697";
    c.lineWidth = 3;
    for (let j = 0; j < 20; j++) {
      c.rotate(TAU / 20);
      c.beginPath();
      c.moveTo(0, 59);
      c.lineTo(0, 69 + (j % 2) * 4);
      c.stroke();
    }
  }
  c.restore();
  for (let side of [0, 1]) {
    c.save();
    if (side) {
      c.translate(880, 0);
      c.scale(-1, 1);
    }
    c.translate(side * 3, side * -35);
    c.save();
    emboss();
    c.translate(62, 199 + ((i + side) % 3) * 25);
    shape("M0 0Q7 -23 39 -19C55 -56 99 -45 112 -15Q154 -19 157 0Z", night ? "#465278" : "#fff7dd");
    c.restore();
    c.save();
    emboss();
    shape("M62 481L68 346L159 260L213 332L276 217L493 491L440 573L95 553Z", far);
    c.restore();
    shape("M159 260L195 309L161 291L140 302L117 300Z", night ? "#8a98ad" : "#fff4d7");
    c.save();
    emboss();
    shape("M40 535L40 415L139 341L228 403L347 294L493 533L476 575L77 570Z", middle);
    for (let j = 0; j < 4; j++) {
      c.save();
      c.translate(88 + j * 47, 513);
      let h = -(135 + ((j * 91 + i * 23 + side * 35) % 109));
      c.scale(1, -h / 180);
      if (ch === 3 || ch === 4 || ch === 1) {
        c.fillStyle = j % 2 ? middle : near;
        c.fillRect(-28, -145, 56, 173);
        shape(ch === 1 ? "M-33 -145L0 -208L33 -145Z" : "M-32 -145L0 -181L32 -145Z", near);
        c.shadowColor = "transparent";
        for (let k = 0; k < 4; k++) {
          c.fillStyle = night ? "#ffc872" : "#ffe6a3";
          c.fillRect((k % 2) * 21 - 16, -128 + Math.floor(k / 2) * 30, 11, 18);
        }
      } else {
        shape(
          "M0 -196L-24 -132L-14 -132L-36 -81L-20 -81L-50 -15H50L20 -81H36L14 -132L24 -132Z",
          j % 2 ? near : middle,
        );
        shape("M0 -196L0 -15H50L20 -81H36L14 -132L24 -132Z", "#07181030");
      }
      c.restore();
    }
    shape("M14 536 Q61 446 141 488 Q231 449 362 536L475 606Q254 629 87 585Z", near);
    c.restore();
    c.restore();
  }
  c.save();
  c.globalCompositeOperation = "source-atop";
  c.fillStyle = c.createPattern(grain.canvas, "repeat");
  c.globalAlpha = 0.13;
  c.fillRect(0, 0, 880, 700);
  c.restore();
  c.save();
  c.filter = "blur(12px)";
  c.fillStyle = night ? "#0008" : "#45220766";
  c.beginPath();
  c.ellipse(441, 614, i === 2 ? 221 : 301, 33, 0, 0, TAU);
  c.fill();
  c.restore();
  return c.canvas;
}
export function mechanism(canvas, img, i, night, scale = 1) {
  canvas.width = Math.round(880 * scale);
  canvas.height = Math.round(700 * scale);
  const ctx = canvas.getContext("2d"),
    card = surface(627, 670);
  ctx.scale(scale, scale);
  card.drawImage(img, 0, 0, 627, 670);
  if (night) {
    const data = card.getImageData(0, 0, 627, 670),
      a = data.data;
    for (let k = 0; k < a.length; k += 4) {
      if (!a[k + 3]) continue;
      const warm = ease((a[k] - 140) / 105) * ease((a[k + 1] - 63) / 97) * ease((a[k] - a[k + 2]) / 86);
      const light = 0.63 + 0.37 * warm;
      a[k] = a[k] * light + warm * 26;
      a[k + 1] = a[k + 1] * (light + 0.04);
      a[k + 2] = a[k + 2] * 0.86 + 22 - 22 * warm;
    }
    card.putImageData(data, 0, 0);
  }
  const fixed = surface(880, 700);
  fixed.save();
  fixed.shadowColor = "#1c0c0070";
  fixed.shadowOffsetX = 6;
  fixed.shadowOffsetY = 9;
  fixed.shadowBlur = 12;
  fixed.drawImage(card.canvas, 126, 10);
  fixed.restore();
  function circle(x, y, r, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  function stroke(x, y, X, Y, w, color) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(X, Y);
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function piece(x, y, turn, paint) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    paint();
    ctx.restore();
  }
  function cut(x, y, r, turn) {
    piece(x, y, turn, () => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.clip();
      ctx.drawImage(card.canvas, -x, -y - 28);
    });
  }
  function shine(x, y, r, a = 1, col = "#ffbe50") {
    if (scale < 1) r *= 1.28;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = Math.min(1, Math.max(0, a));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "#fff6bb");
    g.addColorStop(0.24, col);
    g.addColorStop(1, col + "00");
    circle(x, y, r, g);
    ctx.restore();
  }
  function star(x, y, r, a) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, a);
    piece(x, y, 0, () => {
      ctx.scale(r, r);
      ctx.fillStyle = night ? "#ffeeb1" : "#fff5b4";
      ctx.fill(new Path2D("M0 -1Q.1 -.1 .74 0Q.1 .1 0 1Q-.1 .1 -.74 0Q-.1 -.1 0 -1"));
    });
    ctx.restore();
  }
  function bubble(x, y, r) {
    if (scale < 1) r *= 1.32;
    let g = ctx.createRadialGradient(x - r * 0.36, y - r * 0.44, 2, x, y, r);
    ["#ffffffaa", "#85e3ff66", "#de86eeca", "#43a8e7cf", "#ffedc5"].forEach((a, b) =>
      g.addColorStop(b / 4, a),
    );
    circle(x, y, r, g);
    circle(x - r * 0.37, y - r * 0.44, r * 0.14, "white");
  }
  function shadow() {
    ctx.shadowColor = "#230e0077";
    ctx.shadowOffsetY = 4;
    ctx.shadowBlur = 5;
  }
  function label(text, x, y, size, color, align = "center") {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px Menlo,monospace";
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
  }
  return function draw(seconds, still = false) {
    const u = still ? 0.32 : wrap(seconds / 8),
      a = TAU * u,
      t = wrap(u * 2),
      b = TAU * t,
      { sin, cos, PI } = Math;
    ctx.clearRect(0, 0, 880, 700);
    ctx.save();
    ctx.translate(126, 38);
    for (let j = 0; j < (night ? 30 : 6); j++) {
      let q = TAU * (j * 0.618),
        dist = 235 + ((j * 57) % 124);
      star(314 + cos(q) * dist, 293 + sin(q) * dist * 0.8, 4 + (j % 5) * 2, 0.53 + 0.45 * sin(a * 2 + j));
    }
    const orbit = (k) => {
      const ang = k * a + 0.25;
      piece(316, 169, -0.29, () => {
        for (let j = 9; j >= 0; j--) {
          const f = ang - j * 0.052;
          circle(298 * cos(f), 122 * sin(f), j === 0 ? 17 : 8 - j * 0.7, j === 0 ? "#ffe5a2" : "#ffa547aa");
        }
        shine(298 * cos(ang), 122 * sin(ang), 42, 0.79);
      });
    };
    if (i === 8 && sin(a + 0.25) < 0) orbit(1);
    ctx.drawImage(fixed.canvas, -126, -38);
    const pulse = 0.68 + 0.28 * cos(b);
    switch (i) {
      case 0: {
        const line = t < 0.18 ? "6" : t < 0.36 ? "6 ×" : t < 0.54 ? "6 × 7" : "42";
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#8cfaab";
        label(line, 325, 286, 48, "#baffc2");
        ctx.restore();
        for (const [x, y, tap] of [
          [366, 390, 0.01],
          [242, 345, 0.36],
          [369, 488, 0.54],
        ]) {
          const k = 1 - ease(Math.abs(t - tap) * 10);
          if (k > 0) shine(x, y, 41, k);
        }
        cut(433, 368, 35, a);
        shine(554, 302, 61, pulse);
        shine(481, 444, 42, 0.49);
        for (let j = 0; j < 3; j++) {
          const v = wrap(t + j / 3);
          circle(417 + v * 60, 8 - v * 29, 6 + v * 12, "rgba(215,190,154," + 0.34 * (1 - v) + ")");
        }
        break;
      }
      case 1: {
        const v = ease(t / 0.7),
          x = 307 - 245 * (1 - v) ** 2,
          y = 453 - 176 * (1 - v) - 170 * sin(v * PI) + 89 * ease((t - 0.7) / 0.24);
        ctx.save();
        ctx.globalAlpha = ease(t * 11);
        ctx.beginPath();
        ctx.rect(-100, -30, 830, 489);
        ctx.clip();
        piece(x, y, -0.44 * (1 - v) + sin(v * TAU) * 0.24, () => {
          shadow();
          ctx.fillStyle = ["#ffd766", "#8ed8cc"][Math.floor(u * 2)];
          ctx.fillRect(-46, -64, 92, 65);
          ctx.shadowColor = "transparent";
          ctx.fillStyle = "#ef693b";
          ctx.fillRect(-46, -73, 42, 10);
          for (let j = 0; j < 3; j++) stroke(-31, -47 + j * 13, 23 - j * 7, -47 + j * 13, 4, "#89472699");
        });
        ctx.restore();
        cut(515, 306, 25, a);
        shine(301, 453, 48, 1 - ease(Math.abs(t - 0.89) * 10));
        break;
      }
      case 2: {
        const path = [
            [212, 509],
            [361, 433],
            [212, 333],
            [392, 246],
            [228, 150],
            [314, 40],
          ],
          n = Math.floor(u * 6),
          v = wrap(u * 6),
          from = path[n],
          to = path[(n + 1) % 6],
          f = ease(v);
        const x = from[0] + (to[0] - from[0]) * f,
          y = from[1] + (to[1] - from[1]) * f - 76 * 4 * v * (1 - v);
        ctx.save();
        if (n === 5) ctx.globalAlpha = 1 - ease(v * 4) + ease((v - 0.75) * 4);
        piece(x, y, -0.15 * cos(v * PI), () => {
          shadow();
          if (scale < 1) ctx.scale(1.38, 1.38);
          circle(0, -12, 21, "#aa4b22");
          circle(0, -40, 24, "#d89452");
          circle(-16, -57, 9, "#a55e34");
          circle(16, -57, 9, "#a55e34");
          circle(0, -36, 15, "#ffe8bb");
          circle(-9, -42, 3, "#211710");
          circle(9, -42, 3, "#211710");
          stroke(-21, -21, 18, -21, 11, "#cc3927");
          stroke(-17, -21, -44, -10 + sin(3 * a) * 8, 10, "#cc3927");
        });
        ctx.restore();
        shine(203, 246, 41, pulse);
        shine(395, 378, 46, 0.7);
        cut(302, 413, 17, a);
        break;
      }
      case 3: {
        const v = ease((t - 0.37) / 0.63),
          y = 211 - 62 * sin(t * PI);
        ctx.save();
        ctx.globalAlpha = ease(t * 12) * (1 - ease((t - 0.86) / 0.14));
        if (t < 0.37) bubble(276, y, 35 + 11 * sin(t * PI * 2));
        else
          for (let j of [-1, 1])
            bubble(276 + j * (25 + 72 * sin(v * PI)), y - 6 - 44 * sin(v * PI), 26 + 9 * v);
        ctx.restore();
        star(276, 156, 56, 1 - ease(Math.abs(t - 0.37) * 14));
        cut(275, 421, 44, b);
        break;
      }
      case 4: {
        const x = 346 + 58 * sin(b),
          y = 226 + 85 * ease((t - 0.27) / 0.32) - 85 * ease((t - 0.59) / 0.19);
        stroke(x, 151, x, y - 24, 4, "#563813");
        piece(x, y, cos(b) * 0.14, () => {
          shadow();
          if (scale < 1) ctx.scale(1.35, 1.35);
          ctx.fillStyle = "#d64d2e";
          ctx.fillRect(-31, -27, 62, 54);
          ctx.fillStyle = "#ffbc42";
          ctx.fillRect(-31, -27, 62, 11);
          circle(0, -29, 7, "#704029");
        });
        cut(152, 313, 20, -a);
        break;
      }
      case 5: {
        const nodes = [
          [145, 304],
          [192, 166],
          [318, 83],
          [447, 169],
          [495, 300],
          [402, 412],
          [225, 412],
          [324, 264],
        ];
        nodes.forEach(([x, y], j) => {
          const v = wrap(u - j / 8);
          shine(x, y, 92, 1 - ease(v * 3), j % 2 ? "#80fffc" : "#ffbe4a");
          const [X, Y] = nodes[(j + 1) % 8];
          if (v < 0.125) {
            const m = ease(v * 8);
            circle(x + (X - x) * m, y + (Y - y) * m, 9, "#fffdd1");
          }
        });
        break;
      }
      case 6: {
        piece(314, 267, 0.58 * sin(b) + 0.19 * sin(3 * b) - 0.36, () => {
          shadow();
          ctx.fillStyle = "#ba3725";
          ctx.fill(new Path2D("M0 -134L19 0L-19 0Z"));
          ctx.fillStyle = "#166360";
          ctx.fill(new Path2D("M0 134L19 0L-19 0Z"));
          circle(0, 0, 20, "#925517");
          circle(0, -3, 15, "#f3c05b");
          circle(-4, -7, 4, "#fff7cb");
        });
        cut(178, 474, 37, a);
        shine(516, 412, 45, pulse);
        break;
      }
      case 7: {
        for (let r = 0; r < 6; r++)
          for (let j = 0; j < 7; j++) {
            const k = wrap(u - (6 * j + r) / 42),
              f = 0.15 + 0.72 * (0.5 + 0.5 * cos(r * 4 + j * 9)) + 1.4 * (1 - ease(k * 4));
            const x = 190 + j * 39.65,
              y = 240 + r * 38.9;
            ctx.fillStyle = "rgba(139,255,124," + Math.min(0.9, f * 0.58) + ")";
            ctx.fillRect(x - 16, y - 15, 32, 31);
            if (k < 0.1) shine(x, y, 42, 1 - k * 10, "#9bff32");
          }
        shine(112, 302, 72, pulse);
        shine(440, 55, 61, 0.38 + 0.32 * cos(b));
        break;
      }
      case 8:
        if (sin(a + 0.25) >= 0) orbit(1);
        cut(322, 392, 29, a);
        cut(275, 409, 21, -a);
        break;
      case 9: {
        const cmd = "git log",
          n = Math.round(7 * (ease(t / 0.51) - ease((t - 0.84) / 0.16))),
          row = ease((t - 0.43) / 0.16) - ease((t - 0.72) / 0.18);
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#77ffad";
        label("> " + cmd.slice(0, n), 207, 181 + 30 * row, 30, "#92ffb2", "left");
        if (cos(5 * b) > -0.15)
          stroke(208 + (2 + n) * 18, 189 + 30 * row, 223 + (2 + n) * 18, 189 + 30 * row, 4, "#bfffb8");
        ctx.restore();
        cut(323, 496, 24, a);
        shine(124, 268, 67, pulse);
        break;
      }
      case 10: {
        cut(496, 144, 24, b);
        const dx = 75 * cos(b);
        // Extend the straight warp threads beneath the shuttle.
        ctx.drawImage(card.canvas, 221, 174, 225, 42, 221, 187, 225, 57);
        stroke(333 + dx, 211, 452, 226, 4, "#e0c599");
        ctx.save();
        ctx.translate(dx, 0);
        ctx.clip(new Path2D("M230 215 Q280 183 366 201L414 214Q360 243 267 230Z"));
        ctx.drawImage(card.canvas, 0, -28);
        ctx.restore();
        for (let j = 0; j < 5; j++) shine(228 + j * 44, 329 + 52 * sin(b + j), 33, 0.42 + 0.32 * cos(b + j));
        break;
      }
      case 11: {
        const prog = ease(t / 0.6),
          fade = 1 - ease((t - 0.79) / 0.21);
        ctx.save();
        ctx.translate(216, 298);
        ctx.transform(1, 0, 0.24, 1, 0, 0);
        ctx.globalAlpha = fade;
        for (let j = 0; j < 4; j++) {
          const f = ease(prog * 4 - j);
          stroke(0, j * 15, 108 * f, j * 15, 5, "#805234");
        }
        if (t > 0.55) {
          ctx.globalAlpha = fade * ease((t - 0.55) / 0.12);
          piece(60, 88, -0.14, () => {
            circle(0, 0, 25, "#b53123");
            stroke(-12, 0, -3, 10, 5, "#ffecb3");
            stroke(-3, 10, 14, -10, 5, "#ffecb3");
          });
        }
        ctx.restore();
        cut(111, 245, 48, -a);
        shine(467, 264, 36, pulse);
        break;
      }
      case 12: {
        const text = u < 0.5 ? "mug" : "чаша";
        shine(320, 278, 96, 0.49 + 0.29 * cos(b));
        shine(372, 168, 62, pulse);
        piece(318, 479 + sin(b) * 5, 0, () => {
          shadow();
          ctx.fillStyle = "#ffe5b1";
          ctx.fillRect(-69, -25, 138, 52);
          ctx.shadowColor = "transparent";
          label(
            text.slice(0, Math.round(text.length * (ease(t / 0.26) - ease((t - 0.84) / 0.16)))),
            0,
            11,
            32,
            "#583618",
          );
        });
        cut(448, 181, 20, a);
        break;
      }
      case 13: {
        const f = 1 - ease(Math.abs(t - 0.4) * 18);
        for (const [x, y] of [
          [261, 234],
          [328, 246],
        ])
          if (f > 0) {
            circle(x, y, 11, "#efaa8e");
            ctx.drawImage(card.canvas, x - 10, y + 18, 20, 20, x - 10, y - 10 + 9 * f, 20, 20 - 18 * f);
          }
        for (let j = 0; j < 3; j++) {
          const v = wrap(t + j / 3);
          ctx.save();
          ctx.globalAlpha = Math.sin(v * PI);
          piece(383 + 105 * v + 12 * sin(v * TAU), 221 - 156 * v, 0.25, () => {
            ctx.scale(0.66 + v, 0.66 + v);
            ctx.fillStyle = "#dc422c";
            ctx.fill(new Path2D("M0 14C-42 -14 -7 -28 0 -13C8 -28 42 -14 0 14"));
          });
          ctx.restore();
        }
        cut(216, 456, 26, b);
        shine(260, 331, 60, 0.32 + 0.24 * sin(b));
        break;
      }
      case 14: {
        const targets = [
            [192, 169],
            [417, 95],
            [448, 211],
            [201, 256],
          ],
          n = Math.floor(4 * u),
          v = ease((wrap(4 * u) - 0.44) / 0.56);
        const [x, y] = targets[n].map((a, j) => a + (targets[(n + 1) % 4][j] - a) * v);
        piece(x, y, 0, () => {
          shadow();
          stroke(55, 56, 132, 142, 31, "#894610");
          stroke(58, 57, 129, 135, 18, "#d69136");
          circle(0, 0, 79, "#8e541e");
          circle(0, 0, 74, "#ffd47d");
          circle(0, 0, 66, "#573413");
          ctx.beginPath();
          ctx.arc(0, 0, 62, 0, TAU);
          ctx.clip();
          ctx.drawImage(card.canvas, x - 41, y - 13, 82, 82, -63, -63, 126, 126);
          circle(-25, -26, 20, "#ffffff66");
        });
        cut(319, 417, 26, b);
        break;
      }
    }
    for (let j = 0; j < 7; j++) {
      const v = wrap(u + j * 0.374);
      star((j % 2 ? 577 : 38) + 26 * cos(a + j), 539 - 336 * v, 7 + j, Math.sin(v * PI) ** 3);
    }
    ctx.restore();
  };
}
