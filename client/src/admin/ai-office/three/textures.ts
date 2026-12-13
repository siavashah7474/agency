import * as THREE from "three";

// Surface textures drawn in code (nothing downloaded): wood grain, carpet, painted plaster and
// the stripes of sunlight that fall through window blinds. Each is drawn once and cached.

const cache = new Map<string, THREE.CanvasTexture>();

function make(key: string, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, repeat: [number, number] = [1, 1], color = true) {
  const k = `${key}:${repeat.join("x")}`;
  const hit = cache.get(k);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  cache.set(k, t);
  return t;
}

/** A small seeded random, so the textures look the same on every load. */
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const shade = (hex: string, amount: number) => "#" + new THREE.Color(hex).offsetHSL(0, 0, amount).getHexString();

/** Long wavy grain lines with a few darker streaks. */
export function woodTexture(base: string, seed = 7, repeat: [number, number] = [1, 1]) {
  return make(`wood:${base}:${seed}`, 512, (g, s) => {
    const r = rng(seed);
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 140; i++) {
      const y0 = r() * s;
      const amp = 2 + r() * 6;
      const freq = 0.004 + r() * 0.01;
      g.strokeStyle = shade(base, (r() - 0.6) * 0.12);
      g.globalAlpha = 0.25 + r() * 0.45;
      g.lineWidth = 0.6 + r() * 2.2;
      g.beginPath();
      for (let x = 0; x <= s; x += 8) g.lineTo(x, y0 + Math.sin(x * freq + i) * amp);
      g.stroke();
    }
    g.globalAlpha = 1;
  }, repeat);
}

/** Fine speckled carpet. */
export function carpetTexture(base: string, repeat: [number, number] = [3, 3]) {
  return make(`carpet:${base}`, 256, (g, s) => {
    const r = rng(3);
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = shade(base, (r() - 0.5) * 0.12);
      g.fillRect(r() * s, r() * s, 1.4, 1.4);
    }
  }, repeat);
}

/** Painted plaster: almost flat, with a soft mottle so the wall catches light. */
export function plasterTexture(base: string) {
  return make(`plaster:${base}`, 256, (g, s) => {
    const r = rng(11);
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    // getHexString gives sRGB (what the canvas expects); .r/.g/.b would be linear.
    const rgb = (c: THREE.Color, a: number) => `#${c.getHexString()}${Math.round(a * 255).toString(16).padStart(2, "0")}`;
    for (let i = 0; i < 120; i++) {
      const rad = 10 + r() * 30;
      const x = r() * s, y = r() * s;
      const tone = new THREE.Color(base).offsetHSL(0, 0, r() < 0.5 ? -0.025 : 0.025);
      const grad = g.createRadialGradient(x, y, 0, x, y, rad);
      grad.addColorStop(0, rgb(tone, 0.5));
      grad.addColorStop(1, rgb(tone, 0));
      g.fillStyle = grad;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  }, [2, 1]);
}

/** Warm light with the dark stripes of the blinds, faded at the far end. Used additively. */
export function sunStripesTexture() {
  return make("sun", 256, (g, s) => {
    const grad = g.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, "rgba(255,196,120,0.95)");
    grad.addColorStop(1, "rgba(255,170,90,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
    g.globalCompositeOperation = "destination-out";
    for (let y = 10; y < s; y += 22) {
      g.fillStyle = "rgba(0,0,0,0.75)";
      g.fillRect(0, y, s, 7);
    }
    // soften the left and right edges
    g.globalCompositeOperation = "destination-in";
    const side = g.createLinearGradient(0, 0, s, 0);
    side.addColorStop(0, "rgba(0,0,0,0)");
    side.addColorStop(0.12, "rgba(0,0,0,1)");
    side.addColorStop(0.88, "rgba(0,0,0,1)");
    side.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = side;
    g.fillRect(0, 0, s, s);
  });
}
