const SHAPE = new Path2D(
  "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
);
const SHAPE_WIDTH = 24;
const SHAPE_TOP = 2.85;
const SHAPE_HEIGHT = 18.3;

const BAYER = (() => {
  let m = [[0]];
  while (m.length < 8) {
    const n = m.length;
    const next = Array.from({ length: n * 2 }, () => new Array(n * 2));
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        next[y][x] = 4 * m[y][x];
        next[y][x + n] = 4 * m[y][x] + 2;
        next[y + n][x] = 4 * m[y][x] + 3;
        next[y + n][x + n] = 4 * m[y][x] + 1;
      }
    }
    m = next;
  }
  return Float32Array.from(m.flat(), (v) => (v + 0.5) / 64);
})();

const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (255 << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16);
};
const BLUE = ["#0a0c16", "#1a2058", "#3540b4", "#5865f2", "#a7b0ff", "#f1f3ff"].map(rgb);
const BLOOD = ["#0a0c16", "#45091a", "#941028", "#dc1f3c", "#ff6d7c", "#ffe3e4"].map(rgb);

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function blurred(source, radius) {
  const canvas = document.createElement("canvas");
  canvas.width = source.width;
  canvas.height = source.height;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  const steps = 10;
  pen.globalCompositeOperation = "lighter";
  pen.globalAlpha = 1 / (steps * 2 + 1);
  for (let i = -steps; i <= steps; i++) pen.drawImage(source, (i / steps) * radius, 0);
  const second = document.createElement("canvas");
  second.width = source.width;
  second.height = source.height;
  const brush = second.getContext("2d", { willReadFrequently: true });
  brush.globalCompositeOperation = "lighter";
  brush.globalAlpha = 1 / (steps * 2 + 1);
  for (let i = -steps; i <= steps; i++) brush.drawImage(canvas, 0, (i / steps) * radius);
  return second;
}

function coverage(canvas) {
  const { data } = canvas.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, canvas.width, canvas.height);
  const out = new Float32Array(canvas.width * canvas.height);
  for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] / 255;
  return out;
}

export function pour(canvas) {
  const pen = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const full = Number(canvas.dataset.level);
  const roof = Number(canvas.dataset.roof);
  const light = { x: -0.5, y: -0.75, toX: -0.5, toY: -0.75 };
  const liquid = { level: still.matches ? full : 0, tilt: 0, speed: 0 };
  let field = null;
  let seen = true;
  let running = false;
  let last = 0;
  let pushed = 0;

  function measure() {
    const box = canvas.parentElement.getBoundingClientRect();
    const floor = canvas.nextElementSibling.offsetTop;
    const cell = box.width < 700 ? 4 : box.width > 2200 ? 7 : 5;
    const cols = Math.ceil(box.width / cell);
    const rows = Math.ceil(floor / cell);
    const room = (floor - roof) / cell - 7;
    const width = Math.min(cols * 0.86, (room * SHAPE_WIDTH) / SHAPE_HEIGHT);
    const scale = width / SHAPE_WIDTH;
    const height = SHAPE_HEIGHT * scale;
    const left = (cols - width) / 2;
    const top = roof / cell + (room - height) / 2;
    const shape = document.createElement("canvas");
    shape.width = cols;
    shape.height = rows;
    const brush = shape.getContext("2d", { willReadFrequently: true });
    brush.translate(left, top - SHAPE_TOP * scale);
    brush.scale(scale, scale);
    brush.fill(SHAPE);
    const inside = coverage(shape);
    const round = coverage(blurred(shape, scale * 1.5));
    const soft = coverage(blurred(shape, scale * 0.5));
    const size = cols * rows;
    const nx = new Float32Array(size);
    const ny = new Float32Array(size);
    const glow = new Float32Array(size);
    for (let y = 0; y < rows; y++) {
      const fall = 1 - smooth(rows * 0.8, rows - 1, y);
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        if (inside[i] > 0.5) {
          nx[i] = ((round[i + 1] || 0) - (round[i - 1] || 0)) * 3.4 + ((soft[i + 1] || 0) - (soft[i - 1] || 0)) * 1.3;
          ny[i] = ((round[i + cols] || 0) - (round[i - cols] || 0)) * 3.4 + ((soft[i + cols] || 0) - (soft[i - cols] || 0)) * 1.3;
        } else {
          const dx = (x - cols / 2) / (width * 0.78);
          const dy = (y - top - height * 0.45) / (height * 0.72);
          glow[i] = 0.27 * Math.exp(-(dx * dx + dy * dy) * 1.25) * fall;
        }
      }
    }
    canvas.width = cols;
    canvas.height = rows;
    canvas.style.width = `${cols * cell}px`;
    canvas.style.height = `${rows * cell}px`;
    const image = pen.createImageData(cols, rows);
    field = { cols, rows, inside, nx, ny, glow, top, height, left, width, image, pixels: new Uint32Array(image.data.buffer) };
  }

  function draw(now) {
    const { cols, rows, inside, nx, ny, glow, top, height, left, width, pixels, image } = field;
    const t = now / 1000;
    const surface = top + height * (1 - liquid.level);
    const wave = new Float32Array(cols);
    const sway = new Float32Array(cols);
    for (let x = 0; x < cols; x++) {
      const u = (x - left) / width - 0.5;
      wave[x] = surface + liquid.tilt * u * height + Math.sin(u * 9 + t * 1.5) * height * 0.014 + Math.sin(u * 21 - t * 2.1) * height * 0.007;
      sway[x] = Math.sin(x * 0.021 + t * 0.12) * 0.09;
    }
    for (let y = 0; y < rows; y++) {
      const row = (y & 7) << 3;
      const roll = 1 + Math.sin(y * 0.034 - t * 0.09) * 0.09;
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        let ramp = BLUE;
        let value;
        if (inside[i] > 0.5) {
          value = clamp(0.56 - (nx[i] * light.x + ny[i] * light.y) * 1.5) * 0.84 + 0.1;
          const depth = y - wave[x];
          if (depth > 0) {
            ramp = BLOOD;
            value = value * 0.84 + 0.36 * Math.exp(-depth / (height * 0.03));
          } else {
            value -= 0.14 * Math.exp(depth / (height * 0.05));
          }
        } else {
          value = glow[i] * (roll + sway[x]);
        }
        const scaled = clamp(value) * 5;
        const step = scaled | 0;
        pixels[i] = ramp[step + (scaled - step > BAYER[row | (x & 7)] ? 1 : 0)];
      }
    }
    pen.putImageData(image, 0, 0);
  }

  function frame(now) {
    if (!seen || document.hidden || still.matches) {
      running = false;
      return;
    }
    requestAnimationFrame(frame);
    if (now - last < 41) return;
    last = now;
    light.x += (light.toX - light.x) * 0.08;
    light.y += (light.toY - light.y) * 0.08;
    liquid.level += (full - liquid.level) * 0.035;
    liquid.speed += (pushed - liquid.tilt) * 0.05 - liquid.speed * 0.07;
    liquid.tilt += liquid.speed;
    pushed *= 0.9;
    draw(now);
  }

  function start() {
    if (still.matches) {
      liquid.level = full;
      draw(0);
    } else if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  }

  addEventListener("pointermove", (e) => {
    if (!seen) return;
    light.toX = (e.clientX / innerWidth) * 1.6 - 0.8;
    light.toY = -0.75 + (e.clientY / innerHeight) * 0.5;
    pushed = Math.max(-0.16, Math.min(0.16, pushed + e.movementX * 0.0009));
  }, { passive: true });
  let waiting = 0;
  new ResizeObserver(() => {
    clearTimeout(waiting);
    waiting = setTimeout(() => {
      measure();
      draw(last);
    }, 80);
  }).observe(canvas.parentElement);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) start();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => document.hidden || start());
  still.addEventListener("change", start);
  measure();
  start();
}

document.fonts.ready.then(() => {
  for (const canvas of document.querySelectorAll("canvas[data-level]")) pour(canvas);
});
