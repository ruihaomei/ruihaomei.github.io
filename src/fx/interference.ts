// The research page's one effect: thin-film interference, the physics of the Measurement paper.
// A film of slowly varying thickness d(x, y) reflects red, green and blue light; each colour's
// intensity follows 1/2 + 1/2 cos(4 pi n d cos(theta) / lambda), so the fringes are the colours a
// soap film or an oil slick shows. The pointer is the light source: moving it changes the angle
// theta and slides the fringes. Half resolution, at most 30 frames a second, paused off screen;
// it moves only while the pointer moves over it and rests otherwise; one still frame under
// reduced motion or on touch; the CSS ground stays if WebGL is missing.
const VERT = `attribute vec2 p; varying vec2 uv; void main(){ uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `precision mediump float;
varying vec2 uv;
uniform vec2 res; uniform vec2 light; uniform float time; uniform vec3 ground; uniform vec3 tint;
float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 q){ float a = 0.5, s = 0.0; for (int k = 0; k < 4; k++){ s += a * noise(q); q *= 2.03; a *= 0.5; } return s; }
void main(){
  vec2 q = uv * vec2(res.x / res.y, 1.0);
  float d = 0.55 + 0.42 * fbm(q * 1.6 + vec2(time * 0.018, -time * 0.011)) + 0.12 * q.y;
  vec2 L = light * vec2(res.x / res.y, 1.0);
  float r = length(q - L);
  float ct = cos(clamp(r * 0.9, 0.0, 1.2));
  float opd = 4.0 * 3.14159265 * 1.33 * d * ct;
  vec3 lam = vec3(0.62, 0.53, 0.46);
  vec3 I = 0.5 + 0.5 * cos(opd / lam * 1.7);
  float glow = exp(-r * r * 2.2);
  float lum = dot(I, vec3(0.299, 0.587, 0.114));
  vec3 Ic = mix(vec3(lum), I, 0.55);            // keep the fringes soft, never a rainbow
  Ic.b = min(Ic.b, Ic.g);                         // no violet or magenta: blue never above green
  vec3 film = mix(tint, Ic, 0.6);
  float a = 0.30 + 0.45 * glow;
  vec3 col = mix(ground, film, a * smoothstep(0.0, 0.25, uv.y));
  gl_FragColor = vec4(col, 1.0);
}`;

const hex = (h: string) => { const m = h.trim().replace('#', ''); const n = parseInt(m.length === 3 ? m.split('').map((c) => c + c).join('') : m, 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

export function initInterference(host: HTMLElement) {
  const canvas = host.querySelector<HTMLCanvasElement>('canvas.interf');
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
  if (!gl) return;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const pr = gl.createProgram()!; gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(pr, n);
  const cs = getComputedStyle(document.documentElement);
  gl.uniform3fv(U('ground'), hex(cs.getPropertyValue('--p-bg') || '#111111'));
  gl.uniform3fv(U('tint'), hex(cs.getPropertyValue('--fx-tint').trim() || cs.getPropertyValue('--p-accent') || '#a08672'));
  host.classList.add('is-live');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let w = 0, h = 0, lx = 0.7, ly = 0.7, tx = 0.7, ty = 0.7, visible = true, last = 0, raf = 0, moved = 0;
  const t0 = performance.now();
  const size = () => {
    const r = host.getBoundingClientRect();
    w = Math.max(2, Math.round(r.width * 0.5)); h = Math.max(2, Math.round(r.height * 0.5));
    canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h);
    gl.uniform2f(U('res'), w, h);
  };
  const draw = (now: number) => {
    lx += (tx - lx) * 0.08; ly += (ty - ly) * 0.08;
    gl.uniform2f(U('light'), lx, ly);
    gl.uniform1f(U('time'), (now - t0) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const loop = (now: number) => {
    raf = 0;
    if (!visible || now - moved > 2500) return; // rests when the pointer is still: no endless motion
    if (now - last > 33) { last = now; draw(now); }
    raf = requestAnimationFrame(loop);
  };
  size(); draw(t0 + 4000);
  new ResizeObserver(() => { size(); draw(performance.now()); }).observe(host);
  if (reduced || !fine) return;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height;
    moved = performance.now();
    if (!raf) raf = requestAnimationFrame(loop);
  });
}
