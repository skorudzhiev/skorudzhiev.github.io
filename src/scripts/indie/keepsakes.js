import { ease, surface } from "./paper.js";

// The four props share a 300-unit cutting mat, independent of pixel density.
const waves = new Path2D(
  "M0 237L33 218L53 235L78 229L101 213L123 221L148 240L189 230L214 219L231 218L260 228L300 240V310H0Z",
);
const boat = new Path2D("M0 0H300V205L255 224L227 226L219 246L41 249L0 210Z");
const drawer = new Path2D("M110 184L132 204L274 193L276 247L133 262L110 244Z");
const wingL = new Path2D("M0 45L70 50L87 96L88 128L67 146L0 133Z");
const wingR = new Path2D("M300 45L230 50L213 96L212 128L238 146L300 133Z");
const letter = new Path2D("M125 118.4Q145 113 179.5 119.5L168.5 153L111 144.3Z");

export function keepsake(img, kind) {
  const size = Math.min(600, img.naturalWidth);
  const c = surface(size, size);
  c.scale(size / 300, size / 300);
  const original = surface(size, size);
  original.drawImage(img, 0, 0, size, size);
  function print() {
    c.drawImage(original.canvas, 0, 0, 300, 300);
  }
  function move(path, x, y, angle, dx = 0, dy = 0) {
    c.save();
    c.translate(x + dx, y + dy);
    c.rotate(angle);
    c.translate(-x, -y);
    c.clip(path);
    print();
    c.restore();
  }
  function wheel(x, y, r, turn) {
    const path = new Path2D();
    path.arc(x, y, r, 0, 2 * Math.PI);
    move(path, x, y, turn);
  }
  function erase(path) {
    c.save();
    c.clip(path);
    c.clearRect(0, 0, 300, 300);
    c.restore();
  }
  function lantern(x, y, r, strength) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "#fff4b1");
    g.addColorStop(0.4, "#ffc33a95");
    g.addColorStop(1, "#ffaa2a00");
    c.save();
    c.globalCompositeOperation = "source-atop";
    c.globalAlpha = strength;
    c.fillStyle = g;
    c.fillRect(0, 0, 300, 300);
    c.restore();
  }
  function draw(t) {
    const a = (2 * Math.PI * t) / 5;
    c.clearRect(0, 0, 300, 300);
    if (kind === "shipped") {
      c.save();
      c.translate(147, 232 + Math.sin(2 * a) * 3);
      c.rotate(0.049 * Math.sin(a));
      c.translate(-147, -232);
      move(boat, 0, 0, 0);
      wheel(155, 221, 10, a);
      wheel(174, 209, 9, -a);
      c.restore();
      move(waves, 0, 0, 0);
      return;
    }
    print();
    if (kind === "active") {
      wheel(164, 36, 21, a);
      wheel(134, 121, 22, -a);
      lantern(124, 76, 67, 0.4 + 0.29 * Math.sin(a * 2));
      lantern(137, 122, 44, 0.3 + 0.2 * Math.cos(a * 2));
    } else if (kind === "archive") {
      const open = ease((1 - Math.cos(a)) * 0.5);
      // A fresh filing slip peeks up from behind the brass handle.
      c.save();
      c.translate(167, 196 - 26 * open);
      c.rotate(-0.08 - 0.09 * open);
      c.fillStyle = "#fff1ce";
      c.shadowColor = "#4b210879";
      c.shadowBlur = 6;
      c.fillRect(0, -19, 54, 51);
      c.fillStyle = "#a43d22";
      c.fillRect(32, -23, 18, 6);
      c.fillStyle = "#b69163";
      for (let i = 0; i < 4; i++) c.fillRect(6, -11 + i * 7, 35 - (i % 2) * 8, 1.5);
      c.restore();
      move(drawer, 0, 0, 0, 5 * open, 5 * open);
    } else {
      erase(wingL);
      erase(wingR);
      const flap = 0.155 * Math.sin(3 * a) * Math.pow(0.5 + 0.5 * Math.cos(a), 2);
      move(wingL, 85, 113, flap);
      move(wingR, 215, 113, -flap);
      // A sealed letter lifts out and settles back against the lip of the slot.
      const hop = 1 - ease(Math.abs((t % 5) - 1.4) / 1.35);
      if (hop > 0) {
        c.save();
        c.clip(new Path2D("M120 115H182L171 155L109 146Z"));
        const lacquer = c.createLinearGradient(115, 130, 165, 155);
        lacquer.addColorStop(0, "#5c0703");
        lacquer.addColorStop(1, "#b21d1e");
        c.fillStyle = lacquer;
        c.fillRect(108, 115, 78, 43);
        c.fillStyle = "#200a02";
        c.fillRect(107, 115, 86, 12);
        c.fillStyle = "#d89444";
        c.fillRect(107, 127, 86, 6);
        c.fillStyle = "#ffdfa1";
        c.fillRect(107, 127, 86, 1);
        c.fillStyle = "#761006";
        c.fillRect(107, 133, 86, 2);
        c.fillStyle = "#de4a38";
        c.fillRect(107, 140, 86, 1);
        c.restore();
        c.shadowColor = "#43180280";
        c.shadowBlur = 7;
        c.shadowOffsetY = 3;
        move(letter, 146, 130, 0.18 * Math.sin(a * 3) * hop, 7 * hop, -24 * hop);
        c.shadowColor = "transparent";
      }
      lantern(151, 10, 14, 0.32 + 0.3 * Math.sin(a * 3));
    }
  }
  c.canvas.setAttribute("aria-hidden", "true");
  img.parentElement.querySelector("canvas")?.remove();
  img.after(c.canvas);
  return draw;
}
