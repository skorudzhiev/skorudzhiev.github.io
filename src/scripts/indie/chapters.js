// Timeline in seconds, drawing in the original illustration's coordinate space.
export function makeScene(canvas, art, plates, parts, ch, night) {
  const ctx = canvas.getContext("2d", { alpha: false }),
    w = 1585,
    h = 992,
    TAU = 2 * Math.PI;
  canvas.width = w;
  canvas.height = h;
  function layer(x = 0, y = 0, width = w, height = h) {
    const el = document.createElement("canvas");
    el.width = width;
    el.height = height;
    const c = el.getContext("2d");
    c.translate(-x, -y);
    return c;
  }
  const still = layer();
  still.drawImage(art, 0, 0, w, h);
  const sid = 2 * ch + Number(night),
    tile = sid > 5 ? sid - 1 : sid;
  function patch(
    sheet,
    col,
    row,
    cols,
    rows,
    originX,
    originY,
    side,
    left,
    top,
    W,
    H,
    feather = 5,
    contour = null,
  ) {
    const c = layer(left - 15, top - 15, W + 30, H + 30),
      u = sheet.width / cols,
      v = sheet.height / rows;
    c.drawImage(sheet, col * u + 1.6, row * v + 1.6, u - 3.2, v - 3.2, originX, originY, side, side);
    c.globalCompositeOperation = "destination-in";
    c.filter = "blur(" + feather + "px)";
    if (contour) c.fill(new Path2D(contour));
    else c.fillRect(left, top, W, H);
    still.drawImage(c.canvas, left - 15, top - 15);
  }
  // Position of the cable wheels, scale of the miniature, track slope, curvature, travel.
  const [cx, cy, scale, slope, bend, center, extent] = [
    [1061, 307, 1, -0.169, -0.00078, 1058, 64],
    [1061, 308, 1, -0.168, -0.00073, 1058, 64],
    [1051, 269, 0.94, -0.155, -0.00053, 1036, 40],
    [1052, 270, 0.94, -0.155, -0.00053, 1036, 40],
    [1060, 295, 0.98, -0.158, -0.00029, 1069, 62],
    [1060, 295, 1, -0.169, -0.0004, 1069, 62],
    [1048, 270, 0.84, -0.109, -0.00029, 1051, 37],
    [1049, 271, 0.85, -0.109, -0.00029, 1051, 37],
    [1044, 284, 0.94, -0.165, -0.00042, 1014, 63],
    [1044, 285, 0.96, -0.165, -0.00042, 1014, 63],
  ][sid];
  const boxes = [
    [899, 218],
    [899, 218],
    [879, 171],
    [879, 171],
    [900, 200],
    [861, 185],
    [861, 185],
    [880, 181],
    [880, 181],
  ];
  if (sid === 5) {
    const clean = layer(970, 268, 168, 173);
    clean.drawImage(plates, 960, 256);
    clean.globalCompositeOperation = "destination-in";
    clean.filter = "blur(4px)";
    clean.fillRect(1000, 275, 117, 131);
    still.drawImage(clean.canvas, 970, 268);
  } else
    patch(
      plates,
      tile % 3,
      Math.floor(tile / 3),
      3,
      3,
      ...boxes[tile],
      320,
      cx - 52,
      cy - 19,
      104,
      Math.round(105 * scale) + 27,
      3,
    );
  // Reuse the carriage outline as a die for the nine other casts.
  const car = layer(0, 0, 120, 134);
  car.translate(-1000, -275);
  car.clip(
    new Path2D(
      "M1034 297 C1034 281 1051 280 1060 290 C1066 276 1083 280 1083 294 C1083 305 1078 307 1073 307 L1075 313 Q1088 313 1088 322 Q1106 325 1103 336 L1104 361 L1106 364 L1105 383 Q1103 391 1087 391 Q1081 404 1075 392 L1044 392 Q1038 402 1032 391 Q1016 391 1015 385 L1013 364 L1017 360 L1018 336 Q1011 333 1021 328 L1034 321 Q1032 314 1045 314 L1049 308 Q1035 308 1034 297Z M1056 306 L1051 314 L1068 314 L1063 305 L1061 302 Z",
    ),
    "evenodd",
  );
  car.drawImage(art, 1060 - cx / scale, 295 - cy / scale, w / scale, h / scale);
  let prop;
  function piece(path, x, y, W, H) {
    const c = layer(x, y, W, H);
    c.clip(new Path2D(path));
    c.drawImage(art, 0, 0, w, h);
    return c.canvas;
  }
  function fillBehind(col, ox, oy, x, y, W, H, contour, blur = 2) {
    patch(parts, col, Number(night), 4, 2, ox, oy, 270, x, y, W, H, blur, contour);
  }
  if (ch === 0) {
    const shape = "M875 422L970 386L933 459L916 445L901 456L900 430Z";
    prop = piece(shape, 865, 375, 115, 98);
    fillBehind(0, 820, 304, 867, 377, 115, 96, "M868 422L976 380L936 466L915 451L896 463L895 434Z");
  } else if (ch === 1) {
    prop = piece(
      "M872 336 Q865 352 879 359L880 375 Q850 377 850 387L850 422H865V444H831V496H877V473H913V420H930V387 Q929 378 891 374L891 359Q908 352 895 336L890 339Q898 351 885 353Q873 351 879 338Z",
      818,
      330,
      123,
      172,
    );
    fillBehind(
      1,
      751,
      288,
      813,
      326,
      120,
      174,
      "M867 335L903 335 906 362 897 368 938 380 937 429 921 429 919 477 882 478 882 500 824 500 824 440 858 440 858 429 843 425 843 375 871 369Z",
      1.8,
    );
  } else if (ch === 3) {
    prop = piece("M1162 642L1270 630L1221 686L1213 679L1185 692L1187 654Z", 1157, 620, 120, 84);
    fillBehind(
      2,
      1080,
      509,
      1152,
      618,
      132,
      90,
      "M1158 639L1277 624L1222 690L1210 685L1182 696L1182 658Z",
      2,
    );
  } else if (ch === 4) {
    const c = layer(0, 0, 140, 50),
      r = Number(night);
    c.drawImage(
      parts,
      parts.width * 0.75 + 2,
      (r * parts.height) / 2 + 2,
      parts.width / 4 - 4,
      parts.height / 2 - 4,
      -64,
      -80,
      270,
      270,
    );
    prop = c.canvas;
  }
  const { sin, cos, PI, pow } = Math;
  function bloom(x, y, r, brightness, rgb = "255,179,68") {
    if (brightness <= 0.002) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(" + rgb + "," + Math.min(1, brightness) + ")");
    g.addColorStop(0.38, "rgba(" + rgb + "," + brightness * 0.33 + ")");
    g.addColorStop(1, "rgba(" + rgb + ",0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function spark(x, y, r, a) {
    bloom(x, y, r * 1.7, a * 0.55);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(r, r);
    ctx.globalAlpha = a;
    ctx.fillStyle = "#fffbda";
    ctx.beginPath();
    ctx.moveTo(-0.78, 0);
    ctx.quadraticCurveTo(0, -0.04, 0, -1.2);
    ctx.quadraticCurveTo(0.04, 0, 0.78, 0);
    ctx.quadraticCurveTo(0, 0.04, 0, 1.2);
    ctx.quadraticCurveTo(-0.04, 0, -0.78, 0);
    ctx.fill();
    ctx.restore();
  }
  // Project a small brass moon on an inclined, near-circular orbit. Hide its far side behind the globe.
  function satellite(a) {
    const u = 162 * cos(a),
      v = 63 * sin(a),
      Z = 149 * sin(a),
      s = 1 / (1 - Z / 1100);
    const x = 1294 + s * (0.948 * u + 0.318 * v),
      y = 389 + s * (-0.318 * u + 0.948 * v);
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    if (Z < 0) {
      const clip = new Path2D();
      clip.rect(0, 0, w, h);
      clip.arc(1294, 389, 91.5, 0, TAU);
      ctx.clip(clip, "evenodd");
    }
    if (Z > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(1294, 389, 91, 0, TAU);
      ctx.clip();
      ctx.globalCompositeOperation = "multiply";
      bloom(x + 9, y + 8, 26, 0.48, "40,7,30");
      ctx.restore();
    }
    const r = 10 * s;
    const g = ctx.createRadialGradient(x - r * 0.43, y - r * 0.56, 0.35, x, y, r);
    [
      [0, "#fffce2"],
      [0.13, "#fff8b2"],
      [0.33, "#f9b234"],
      [0.77, "#aa450d"],
      [0.94, "#582702"],
      [1, "#ffd267"],
    ].forEach(([p, c]) => g.addColorStop(p, c));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.globalCompositeOperation = "screen";
    bloom(x - 3, y - 3, 27, 0.28);
    ctx.restore();
  }
  // A rigid folded airplane follows a closed 3D flight path with banking at the turns.
  function flight(a, homeX, homeY, studio) {
    let u = (1 - cos(a)) / 2,
      k = sin(a),
      z = k * 0.22,
      dx = u * (studio ? 235 : 86),
      dy = -u * (studio ? 290 : 123) + k * (studio ? 58 : 14);
    ctx.save();
    ctx.translate(homeX + dx, homeY + dy);
    ctx.rotate(-0.25 * u - 0.19 * k);
    ctx.scale(1 + z, (1 + z) * (0.86 + 0.14 * cos(a * 2)));
    ctx.shadowColor = "rgba(25,12,8,.35)";
    ctx.shadowOffsetX = 4 + u * 5;
    ctx.shadowOffsetY = 6 + 14 * u;
    ctx.shadowBlur = 6 + u * 10;
    ctx.drawImage(prop, -prop.width / 2, -prop.height / 2);
    ctx.restore();
  }
  function teeth(x, y, r, angle, num) {
    // A machined bevel on each tooth picks up light as it turns past the key light.
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const p = new Path2D(),
      step = TAU / num;
    for (let j = 0; j < num; j++)
      for (const [f, d] of [
        [-0.5, 0.82],
        [-0.26, 0.82],
        [-0.18, 1],
        [0.18, 1],
        [0.26, 0.82],
      ]) {
        const phi = (j + f) * step;
        p.lineTo(r * d * cos(phi), r * d * sin(phi));
      }
    p.closePath();
    p.moveTo(0.66 * r, 0);
    p.arc(0, 0, 0.66 * r, 0, TAU);
    const g = ctx.createLinearGradient(-r * cos(angle), r * sin(angle), r * cos(angle), -r * sin(angle));
    ["#753500", "#ffbd32", "#fff3ad", "#b15b0c", "#f9b738"].forEach((col, j) => g.addColorStop(j / 4, col));
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#733602";
    ctx.stroke(p);
    ctx.fillStyle = g;
    ctx.fill(p, "evenodd");
    for (let j = 0; j < 6; j++) {
      ctx.fillRect(-3, 0, 6, r * 0.73);
      ctx.rotate(TAU / 6);
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.26, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#542600";
    ctx.fillRect(-r * 0.125, -1.7, r * 0.25, 3.4);
    ctx.restore();
  }
  function workshop(t, a) {
    // The clock ticks eight times. The hands each have a separate pivot.
    const tickPos = t * 2,
      clock = ((Math.floor(tickPos) + Math.min(1, (tickPos % 1) * 3) ** 0.48) * TAU) / 16;
    ctx.save();
    ctx.translate(1354, 307);
    const face = ctx.createRadialGradient(-12, -19, 6, 0, 0, 64);
    face.addColorStop(0, night ? "#fffbd8" : "#fff4d8");
    face.addColorStop(0.83, night ? "#ffd55c" : "#f9dfae");
    face.addColorStop(1, night ? "#df7e10" : "#daaf76");
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.arc(0, 0, 61.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#41220f";
    for (let i = 0; i < 12; i++) {
      ctx.fillRect(-2, -59, 4, 10);
      ctx.rotate(PI / 6);
    }
    for (const [ang, len, wide] of [
      [-0.97, 33, 7],
      [clock + 0.9, 47, 5],
    ]) {
      ctx.save();
      ctx.rotate(ang);
      ctx.lineWidth = wide;
      ctx.strokeStyle = "#46260c";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(0, -len);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = "#ffc447";
    ctx.strokeStyle = "#71370c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(1336, 499, 100, 144, 48);
    ctx.clip();
    ctx.fillStyle = "#301805";
    ctx.fillRect(1330, 495, 116, 156);
    teeth(1390, 574, 66, -a, 12);
    ctx.restore();
    flight(a, 922, 424, false);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const [i, [x, y]] of [
      [311, 544],
      [372, 543],
      [424, 585],
      [379, 580],
      [416, 653],
      [389, 482],
      [774, 548],
      [1358, 312],
    ].entries()) {
      let strength = pow(0.5 + 0.5 * cos(a * 2 - i * 0.6 - 1), 22);
      bloom(x, y, i < 5 ? 33 : 72, 0.8 * strength, i === 5 ? "130,255,194" : "255,204,88");
    }
    spark(100, 504, 17, pow(0.5 + 0.5 * sin(a), 15));
    spark(997, 487, 15, pow(0.5 + 0.5 * sin(2 * a), 10));
    ctx.restore();
  }
  function arcade(t, a) {
    ctx.save();
    ctx.translate(885, 339);
    ctx.rotate(0.208 * sin(2 * a) + 0.035 * sin(4 * a));
    ctx.drawImage(prop, -67, -9);
    ctx.restore();
    // A drifting soap bubble splits into two above the glass machine.
    for (let j = 0; j < 3; j++) {
      const u = (t / 4 + j / 3) % 1;
      for (let side of u < 0.53 ? [0] : [-1, 1]) {
        const v = Math.max(0, u - 0.53),
          x = 265 + 48 * sin(6 * u + j * 2) + v * side * 122,
          y = 431 - 196 * u - 30 * sin(u * PI) + v * v * 195;
        const r = (17 + j * 4) * (side ? 0.69 : 1);
        ctx.save();
        ctx.globalAlpha = Math.min(1, u * 7, (1 - u) * 7);
        const g = ctx.createRadialGradient(x - 5, y - 7, 1, x, y, r);
        g.addColorStop(0, "#ffffffaa");
        g.addColorStop(0.52, "#ffa6d052");
        g.addColorStop(0.88, "#84ebff85");
        g.addColorStop(1, "#ffecdb");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 0.76 * r, 3.6, 4.6);
        ctx.strokeStyle = "#fff9de";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const lamps = [
      [1315, 219],
      [1451, 296],
      [1450, 450],
      [1312, 523],
      [1180, 449],
      [1180, 293],
    ];
    lamps.forEach(([x, y], i) => {
      const pulse = pow(0.5 + 0.5 * cos(a * 2 - (TAU * i) / 6), 9);
      bloom(x, y, 82, 0.98 * pulse);
      spark(x - 9, y - 9, 24, pulse);
      const f = (((a * 2) / TAU) * 6 + 6 - i) % 6;
      if (f < 1) {
        const phi = ((i + f) * TAU) / 6;
        spark(1315 + 155 * sin(phi), 370 - 151 * cos(phi), 14, 0.96);
      }
    });
    ctx.restore();
  }
  function studio(a) {
    // A local terminal typing cycle with a blinking caret.
    ctx.save();
    ctx.translate(340, 444);
    ctx.rotate(-0.055);
    ctx.font = "bold 20px Menlo,monospace";
    ctx.fillStyle = night ? "#94ff9c" : "#9af6ae";
    ctx.shadowColor = "#69ff93";
    ctx.shadowBlur = 0;
    const s = "git log".slice(0, Math.floor(8 * Math.min(1, Math.max(0, 1.4 - 1.42 * cos(a * 2)))));
    ctx.fillStyle = "#191e1c";
    ctx.fillRect(-5, 9, 47, 15);
    ctx.fillStyle = "#9af6ae";
    ctx.fillText(s, 0, 10);
    if (cos(a * 8) > -0.15) ctx.fillRect(s.length * 12, 15, 12, 3);
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++)
      bloom(661 + i * 39, 513 + 30 * sin(i + a), 65, 0.52 * pow(0.5 + 0.5 * cos(2 * a - i * 0.8), 5));
    spark(940, 473, 16, pow(0.5 + 0.5 * sin(a * 3), 17));
    bloom(1453, 209, 74, pow(0.5 + 0.5 * sin(a), 6) * 0.6);
    ctx.restore();
    flight(a, 1217, 662, true);
  }
  function attic(a) {
    // Lids close slowly at bedtime. Mask only the eyes, preserving the stitched face.
    const b = night
      ? Math.min(1, Math.max(0, (sin(a - 0.9) + 0.25) * 6))
      : pow(0.5 + 0.5 * cos(a * 2 - 0.45), 115);
    ctx.save();
    ctx.globalAlpha = b;
    for (const x of [772, 826]) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, night ? 503 : 500, 14, 12, 0, 0, TAU);
      ctx.clip();
      ctx.drawImage(prop, 711, 475);
      ctx.restore();
    }
    ctx.restore();
    // A searching line travels down the convex reading lens.
    ctx.save();
    ctx.beginPath();
    ctx.arc(1254, 427, 93, 0, TAU);
    ctx.clip();
    const pos = 434 - 66 * cos(2 * a),
      wave = ctx.createLinearGradient(0, pos - 20, 0, pos + 20);
    wave.addColorStop(0, "#ffc50000");
    wave.addColorStop(0.48, "#fff688c9");
    wave.addColorStop(0.57, "#ffcf30eb");
    wave.addColorStop(1, "#ff9b0000");
    ctx.fillStyle = wave;
    ctx.fillRect(1140, pos - 20, 250, 40);
    ctx.globalCompositeOperation = "screen";
    bloom(1254 + 75 * sin(a), 412 - 48 * cos(a), 60, 0.48, "255,252,238");
    ctx.restore();
    // Two little inventory stamps alternately light up as the corresponding mug is found.
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    [
      [314, 443],
      [407, 446],
      [306, 538],
    ].forEach(([x, y], j) => {
      let k = pow(0.5 + 0.5 * cos(2 * a - j * 1.22), 12);
      bloom(x, y, 59, k * 0.68);
      spark(x + 16, y - 18, 12, k);
    });
    bloom(791, 438, 69, 0.15 + 0.17 * b);
    spark(608, 471, 14, pow(0.5 + 0.5 * cos(2 * a + 1), 14));
    ctx.restore();
  }
  const stars = [
    [440, 82],
    [480, 58],
    [548, 50],
    [685, 75],
    [731, 59],
    [889, 74],
    [1009, 75],
    [1171, 82],
    [1248, 123],
    [1302, 143],
    [1319, 119],
    [1351, 99],
    [1383, 110],
    [493, 209],
    [539, 225],
    [668, 205],
    [792, 220],
    [852, 207],
    [1026, 201],
    [1113, 160],
    [986, 218],
    [1056, 206],
    [1169, 132],
  ];
  // Periodic pendulum. Integrate the tangential acceleration of the carriage before playback.
  const n = 1440,
    dt = 8 / n,
    angles = [];
  let swing = 0,
    vel = 0;
  function track(t) {
    return center - extent * cos((TAU * t) / 8 + 0.15 * sin((TAU * 2 * t) / 8));
  }
  for (let i = -n * 3; i < n; i++) {
    const t = i * dt,
      acc = (track(t + dt) - 2 * track(t) + track(t - dt)) / (dt * dt);
    vel += dt * (-39 * sin(swing) - 2.5 * vel + (acc * cos(swing)) / 46);
    swing += vel * dt;
    if (i >= 0) angles.push(swing);
  }
  return function drawFrame(seconds, reduce = false) {
    if (reduce) {
      ctx.drawImage(art, 0, 0, w, h);
      return;
    }
    const t = ((seconds % 8) + 8) % 8,
      a = (t * TAU) / 8;
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(still.canvas, 0, 0);
    const x = track(t),
      dx = x - cx,
      y = cy + slope * dx + bend * dx * dx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angles[Math.round(t / dt) % n]);
    ctx.scale(scale, scale);
    ctx.drawImage(car.canvas, -60, -20);
    ctx.globalCompositeOperation = "screen";
    bloom(0, 53, 60, 0.23 + 0.08 * sin(4 * a));
    ctx.restore();
    if (ch === 0) workshop(t, a);
    if (ch === 1) arcade(t, a);
    if (ch === 3) studio(a);
    if (ch === 4) attic(a);
    if (ch === 2) {
      satellite(a - 0.85);
      ctx.globalCompositeOperation = "screen";
      // A column of light rolls through the illustrated contribution calendar.
      for (let col = 0; col < 13; col++)
        for (let row = 0; row < 6; row++) {
          const xx = 648 + col * 17.65,
            yy = 428 + row * 19.22 + 1.6 * pow((col - 6) / 6, 2) - 0.14 * col;
          const phase = 2 * a - col * 0.32 - row * 0.2;
          const beam = pow(0.5 + 0.5 * cos(phase), 10);
          const blink = pow(0.5 + 0.5 * cos(a * (2 + ((col + row) % 3)) + col * 8.322 + row * 5.7), 8);
          ctx.fillStyle = "rgba(200,255,90," + (0.43 * beam + 0.27 * blink) + ")";
          ctx.fillRect(xx + 1, yy + 1, 15.2, 16.9);
          bloom(xx + 8, yy + 9, 21, 0.11 * beam, "168,255,28");
        }
      // Needle catches a moving shaft of light. The four compass letters stay still.
      const scan = (1 - cos(a)) / 2;
      spark(368 + 53 * scan, 501 - 53 * scan, 17, pow(sin(a), 4));
      bloom(363, 488, 100, 0.1 + 0.08 * cos(2 * a));
      for (const [i, [xx, yy]] of [
        [1510, 338],
        [1504, 347],
        [1499, 353],
        [1491, 359],
        [1479, 363],
        [1467, 365],
        [1452, 364],
      ].entries()) {
        bloom(xx, yy, 12, 0.58 * pow((1 + cos(a * 3 - i * 0.52)) / 2, 5), "254,125,255");
      }
      for (const [i, [xx, yy]] of [
        [155, 616],
        [386, 611],
        [605, 450],
        [789, 639],
        [873, 582],
        [665, 581],
        [532, 309],
        [1150, 646],
        [1435, 671],
      ].entries())
        bloom(xx, yy, 44, 0.12 + 0.07 * cos(i + 4 * a) + 0.035 * sin(11 * a + i));
      spark(574, 235, 16, pow(0.5 + 0.5 * cos(a * 2 - 2.7), 18));
      spark(1444, 356, 13, pow(0.5 + 0.5 * sin(a * 2), 24));
    }
    ctx.globalCompositeOperation = "screen";
    if (night)
      for (const [i, [sx, sy]] of stars.entries())
        if (sy < 82 || sx > 1220)
          spark(sx, sy, 7 + 2 * sin(32 * i), 0.91 * pow(0.5 + 0.5 * sin(a * (2 + (i % 4)) + i * 13.53), 14));
    for (let i = 0; i < 20; i++) {
      const s = i * 99.78,
        b = pow((1 + sin(a * (2 + (i % 2)) + s)) / 2, 2);
      const xx = 82 + ((i * 137) % 1390) + 27 * cos(a + s) + 11 * cos(3 * a + s),
        yy = 292 + ((i * 159) % 389) + 24 * sin(2 * a + s) + 10 * sin(a + s);
      bloom(xx, yy, night ? 13 : 7, b * (night ? 0.56 : 0.35));
      bloom(xx, yy, night ? 3 : 2, b, "255,243,156");
    }
    ctx.globalCompositeOperation = "source-over";
  };
}
