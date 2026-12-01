import * as THREE from './vendor/three.module.js';

/* =====================================================================
   Text (Hungarian by default, add ?lang=en to the URL for English).
   Written for people with no AI / IT background.
   ===================================================================== */
const TEXT = {
  hu: {
    title: 'Írj egy számjegyet!',
    hint: 'Rajzolj egyetlen számjegyet (0-tól 9-ig) az ujjaddal a fehér lapra, aztán nyomd meg a Mehet gombot.',
    clear: 'Törlés', go: 'Mehet', skip: 'Ugrás a végére', replay: 'Még egyszer', again: 'Új rajz',
    idleText: 'Érintsd meg a képernyőt a kezdéshez.',
    idleTitleDisplay: 'Írj egy számjegyet!',
    idleTextDisplay: 'Használd hozzá a tabletet!',
    watchTitle: 'Nézd a nagy képernyőt!',
    watchText: 'Ott látod, hogyan ismeri fel a gép a rajzodat.',
    doneTitle: 'Kész!',
    doneText: (d) => `A gép tippje: ${d}. Rajzolj egy újat, és nézd meg, mit szól hozzá!`,
    empty: 'Nem látok rajzot, rajzolj kicsit nagyobban!',
    error: 'Nem érem el a szervert.',
    phases: {
      intro: ['Így néz ki a hálózat egyben',
        'Ennyi történik a gépben egy szempillantás alatt: a rajzod rétegről rétegre átfut ezeken a tömbökön. Minden fehér kocka egy jelzés. Most szétszedjük, és lassítva, lépésről lépésre megnézzük.'],
      input: ['Ezt rajzoltad',
        'A gép a rajzodat 28 × 28 apró négyzetre bontja. Minden négyzet csak egy szám: mennyire világos.'],
      conv1: ['1. Mintakeresés',
        'Nyolc kis minta-kereső csúszik végig a rajzon. Mindegyik mást keres: egyenes vonalat, ferde vonalat, ívet. Ahol megtalálja a mintáját, ott a saját képén kivilágosodik.'],
      pool1: ['2. Tömörítés',
        'Minden 2 × 2-es négyzetből csak a legvilágosabb marad meg. A képek fele akkorák lesznek, de a fontos részek megmaradnak.'],
      conv2: ['3. Összetettebb minták',
        'Egy újabb kereső-sor már nem a rajzot nézi, hanem az előző nyolc képet egyszerre. Az egyszerű vonalakból összetettebb formákat ismer fel: hurkot, sarkot, kereszteződést.'],
      pool2: ['4. Újabb tömörítés',
        'A képek tovább zsugorodnak. Ami megmarad: milyen formák vannak a rajzon, és nagyjából hol.'],
      flat: ['5. Egy sorba rendezés',
        'A 16 kis kép összes négyzetét (400 darabot) sorba rakjuk. Innentől a gép már nem képet lát, hanem egy 400 számból álló listát.'],
      fc1: ['6. Mérlegelés',
        '32 döntéshozó egység mindegyike össze van kötve mind a 400 számmal. Minél világosabb egy vonal, annál erősebben hat az a szám az egységre; a sötét vonalak alig vagy egyáltalán nem számítanak.'],
      out: ['7. A döntés',
        'Mind a 32 egység mind a tíz számjegyhez kapcsolódik. A világos vonalak egy számjegy mellett szólnak. Ahogy a vonalak beérkeznek, a sávokon látszik, hogyan alakul a szavazás.'],
    },
    layer: {
      input: 'A rajzod', conv1: 'Minták', pool1: 'Tömörítve', conv2: 'Összetett minták', pool2: 'Tömörítve',
      flat: '400 szám', fc1: '32 egység', out: 'Számjegyek',
    },
    result: (d) => `Szerintem ez egy ${d}${['-s', '-es', '-es', '-as', '-es', '-ös', '-os', '-es', '-as', '-es'][d]}!`,
    conf: (p) => `A szavazatok ${p}%-a szólt emellett.`,
  },
  en: {
    title: 'Write a digit!',
    hint: 'Draw a single digit (0 to 9) with your finger on the white sheet, then tap Go.',
    clear: 'Clear', go: 'Go', skip: 'Skip to the end', replay: 'Watch again', again: 'Draw another',
    idleText: 'Touch the screen to start.',
    idleTitleDisplay: 'Write a digit!',
    idleTextDisplay: 'Use the tablet to draw it!',
    watchTitle: 'Watch the big screen!',
    watchText: 'See how the computer recognises your drawing.',
    doneTitle: 'Done!',
    doneText: (d) => `The computer’s guess: ${d}. Draw another one and see what it says!`,
    empty: 'I can’t see a drawing, try drawing a bit bigger!',
    error: 'Cannot reach the server.',
    phases: {
      intro: ['The whole network at once',
        'This all happens in the blink of an eye: your drawing runs through these blocks layer by layer. Each white cube is a signal. Now we take it apart and watch it step by step, in slow motion.'],
      input: ['This is what you drew',
        'The computer splits your drawing into 28 × 28 tiny squares. Each square is just one number: how bright it is.'],
      conv1: ['1. Looking for patterns',
        'Eight small pattern-finders slide over your drawing. Each looks for something different: a straight line, a slanted line, a curve. Where it finds its pattern, its own picture lights up.'],
      pool1: ['2. Shrinking',
        'From every 2 × 2 square, only the brightest one is kept. The pictures become half the size, but the important parts stay.'],
      conv2: ['3. More complex patterns',
        'A second row of pattern-finders looks at all eight pictures at once, not at your drawing. From simple lines it recognises more complex shapes: loops, corners, crossings.'],
      pool2: ['4. Shrinking again',
        'The pictures shrink further. What remains: which shapes are in the drawing, and roughly where.'],
      flat: ['5. Lining everything up',
        'All the squares of the 16 small pictures (400 of them) are lined up. From now on the computer does not see a picture, only a list of 400 numbers.'],
      fc1: ['6. Weighing it up',
        'Each of the 32 decision units is connected to all 400 numbers. The brighter a line, the more that number pushes the unit; dark lines barely matter, or not at all.'],
      out: ['7. The decision',
        'All 32 units connect to all ten digits. Bright lines argue for a digit. As the lines come in, the bars show how the vote is shifting.'],
    },
    layer: {
      input: 'Your drawing', conv1: 'Patterns', pool1: 'Shrunk', conv2: 'Complex patterns', pool2: 'Shrunk',
      flat: '400 numbers', fc1: '32 units', out: 'Digits',
    },
    result: (d) => `I think it’s a ${d}!`,
    conf: (p) => `${p}% of the votes went to this digit.`,
  },
};
const PARAMS = new URLSearchParams(location.search);
const T = TEXT[PARAMS.get('lang') === 'en' ? 'en' : 'hu'];
// ?mode=tablet: only the drawing; ?mode=display: only the animation (big screen); default: both
const MODE = ['tablet', 'display'].includes(PARAMS.get('mode')) ? PARAMS.get('mode') : 'combined';
const EXPORT = PARAMS.has('export'); // ?export=1: record each run to a video file
document.body.classList.add('mode-' + MODE);
document.documentElement.lang = T === TEXT.en ? 'en' : 'hu';

const $ = (id) => document.getElementById(id);
$('t-title').textContent = T.title;
$('t-hint').textContent = T.hint;
$('btn-clear').textContent = T.clear;
$('btn-go').textContent = T.go;
$('btn-skip').textContent = T.skip;
$('btn-replay').querySelector('span').textContent = T.replay;
$('btn-again').querySelector('span').textContent = T.again;
$('btn-new').querySelector('span').textContent = T.again;
$('btn-skip-remote').textContent = T.skip;
$('attract-title').textContent = T.title;
$('attract-text').textContent = T.idleText;

/* =====================================================================
   Drawing pad
   ===================================================================== */
const pad = $('pad');
const pctx = pad.getContext('2d');
let drawing = false;
let last = null;

function clearPad() {
  pctx.fillStyle = '#fff';
  pctx.fillRect(0, 0, pad.width, pad.height);
  $('btn-go').disabled = true;
  $('pad-msg').textContent = '';
}

function padPos(e) {
  const r = pad.getBoundingClientRect();
  return { x: (e.clientX - r.left) * pad.width / r.width, y: (e.clientY - r.top) * pad.height / r.height };
}

function strokeTo(p) {
  pctx.strokeStyle = '#111';
  pctx.lineWidth = pad.width * 0.065; // ~2 px wide once the digit is scaled into MNIST's 20 px box
  pctx.lineCap = 'round';
  pctx.lineJoin = 'round';
  pctx.beginPath();
  pctx.moveTo(last.x, last.y);
  pctx.lineTo(p.x, p.y);
  pctx.stroke();
  last = p;
}

pad.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  pad.setPointerCapture(e.pointerId);
  drawing = true;
  last = padPos(e);
  strokeTo({ x: last.x + 0.01, y: last.y }); // a tap leaves a dot
  $('btn-go').disabled = false;
  $('pad-msg').textContent = '';
});
pad.addEventListener('pointermove', (e) => {
  if (!drawing) return;
  const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  for (const ev of events) strokeTo(padPos(ev));
});
for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
  pad.addEventListener(type, () => { drawing = false; });
}
$('btn-clear').addEventListener('click', clearPad);

$('btn-go').addEventListener('click', async () => {
  $('btn-go').disabled = true;
  try {
    const res = await fetch(MODE === 'tablet' ? 'api/submit' : 'api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: pad.toDataURL('image/png') }),
    });
    const d = await res.json();
    if (d.error === 'empty') {
      $('pad-msg').textContent = T.empty;
      $('btn-go').disabled = false;
      return;
    }
    if (MODE === 'tablet') tabletSubmitted(d);
    else showViz(d);
  } catch (err) {
    console.error(err);
    $('pad-msg').textContent = T.error;
    $('btn-go').disabled = false;
  }
});


/* =====================================================================
   Scene basics. Everything is grayscale: black = 0, white = strongest.
   ===================================================================== */
const renderer = new THREE.WebGLRenderer({ canvas: $('three'), antialias: true, preserveDrawingBuffer: EXPORT });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setClearColor(0x000000);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400);

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const tone = (v, max) => Math.pow(clamp01(v / max), 0.8); // activation -> gray level 0..1
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
const _qSpin = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0), _centre = new THREE.Vector3();
const FRONT = 0.12; // lines start/end just in front of the tiles

// Gray levels of connection lines, as they look on screen (0 = black, 1 = white).
const LINE_MIN = 0.22;      // weakest line of the sliding-window steps (linear value, as before)
const DENSE_MIN = 0.13;     // weakest of the 12,800 lines (400 -> 32)
const OUT_MIN = 0.3;        // weakest of the 320 lines (32 -> 10)
const toLinear = (g) => (g <= 0.04045 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4));
// curve < 1 brightens mid values, curve = 1 keeps only the strong lines bright
const lineGray = (s, floor, curve = 0.5) => toLinear(floor + (1 - floor) * Math.pow(clamp01(s), curve));

// Lines are combined with MAX blending: where lines cross, the brighter one shows.
// So thousands of dark lines stay dark instead of adding up to white.
const lineMaterial = () => new THREE.LineBasicMaterial({
  vertexColors: true, transparent: true, depthWrite: false,
  blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation,
});

// One tile = a flat cube. Gray fill per tile, thin outline so empty tiles stay visible.
// uWire = 1: empty tiles show only their outline (see-through 3D blocks of the intro).
// uPx = 1: the outline is about 1 screen pixel wide, whatever the tile size (thin tiles of the 400-line).
function tileMaterial(edge, pixelEdge = false) {
  return new THREE.ShaderMaterial({
    uniforms: { uFade: { value: 0 }, uEdge: { value: edge }, uFill: { value: 1 }, uWire: { value: 0 }, uPx: { value: pixelEdge ? 1 : 0 } },
    vertexShader: /* glsl */`
      attribute float aGray;
      varying float vGray;
      varying vec2 vUv;
      void main() {
        vGray = aGray;
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform float uFade;
      uniform float uEdge;
      uniform float uFill;
      uniform float uWire;
      uniform float uPx;
      varying float vGray;
      varying vec2 vUv;
      void main() {
        vec2 d = min(vUv, 1.0 - vUv);
        float e;
        if (uPx > 0.5) {
          vec2 px = d / max(fwidth(vUv), vec2(1e-5)); // distance to the tile edge in screen pixels
          e = 1.0 - smoothstep(0.5, 1.5, min(px.x, px.y));
        } else {
          e = 1.0 - smoothstep(0.04, 0.1, min(d.x, d.y));
        }
        float g = vGray * uFill;
        if (uWire > 0.5 && g < 0.06 && e < 0.5) discard;
        float o = g + e * uEdge * (1.0 + uWire) * (1.0 - 0.6 * g);
        gl_FragColor = vec4(vec3(o * uFade), 1.0);
      }`,
  });
}

// A layer of one or more square maps made of tiles. maps[m] = centre of map m.
// block = { cx, cy, cz, cell }: where the layer sits as a 3D block in the intro (see layoutBlocks).
class Grid {
  constructor({ maps, H, W, cell, edge = 0.24, tile = [cell * 0.84, cell * 0.84, cell * 0.5], block = null, pixelEdge = false }) {
    Object.assign(this, { maps, H, W, cell, block, count: maps.length * H * W });
    const geo = new THREE.BoxGeometry(1, 1, 1);
    this.gray = new Float32Array(this.count);
    this.attr = new THREE.InstancedBufferAttribute(this.gray, 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aGray', this.attr);
    this.mat = tileMaterial(edge, pixelEdge);
    this.mesh = new THREE.InstancedMesh(geo, this.mat, this.count);
    this.mesh.frustumCulled = false;
    this.tile = new THREE.Vector3(...tile);
    this.resetMatrices();
    this.mesh.visible = false;
    scene.add(this.mesh);
  }
  index(m, y, x) { return (m * this.H + y) * this.W + x; }
  pos(m, y, x, out = new THREE.Vector3()) { // flat-map position; fractional y/x allowed
    const c = this.maps[m];
    return out.set(c.x + (x + 0.5 - this.W / 2) * this.cell, c.y + (this.H / 2 - y - 0.5) * this.cell, 0);
  }
  blockPos(m, y, x, out = new THREE.Vector3()) { // 3D-block position (maps stacked in depth, map 0 nearest the viewer)
    const b = this.block, M = this.maps.length;
    return out.set(b.cx + (x + 0.5 - this.W / 2) * b.cell, b.cy + (this.H / 2 - y - 0.5) * b.cell, b.cz + ((M - 1) / 2 - m) * b.cell);
  }
  setMatrix(i, position, scale) { this.mesh.setMatrixAt(i, _m4.compose(position, _q, scale)); }
  resetMatrices() {
    for (let m = 0; m < this.maps.length; m++) for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
      this.setMatrix(this.index(m, y, x), this.pos(m, y, x, tmpA), this.tile);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  // t = 0: 3D block, t = 1: flat maps. The maps peel off the block one after the other.
  morph(t) {
    const M = this.maps.length, bc = this.block.cell * 0.8;
    for (let m = 0; m < M; m++) {
      const tm = ease(clamp01((t - (M > 1 ? (m / (M - 1)) * 0.45 : 0)) / 0.55));
      _s.set(lerp(bc, this.tile.x, tm), lerp(bc, this.tile.y, tm), lerp(bc, this.tile.z, tm));
      for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
        const p = this.blockPos(m, y, x, tmpA).lerp(this.pos(m, y, x, tmpB), tm);
        p.z += Math.sin(tm * Math.PI) * 1.2; // small arc towards the viewer
        this.setMatrix(this.index(m, y, x), p, _s);
      }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  set(m, y, x, g) { this.gray[this.index(m, y, x)] = g; }
  clear() { this.gray.fill(0); this.commit(); }
  commit() { this.attr.needsUpdate = true; }
  spin(angle, centre = null) { // 3D block, turned around a vertical axis through `centre` (default: its own centre)
    const b = this.block, M = this.maps.length;
    _qSpin.setFromAxisAngle(_up, -angle);
    _s.setScalar(b.cell * 0.8);
    if (centre) _centre.copy(centre); else _centre.set(b.cx, b.cy, b.cz);
    for (let m = 0; m < M; m++) for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
      const p = this.blockPos(m, y, x, tmpA).sub(_centre).applyQuaternion(_qSpin).add(_centre);
      this.mesh.setMatrixAt(this.index(m, y, x), _m4.compose(p, _qSpin, _s));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  setFade(f) { this.mat.uniforms.uFade.value = f; this.mesh.visible = f > 0.001; }
  setFill(f) { this.mat.uniforms.uFill.value = f; }
  setWire(on) { this.mat.uniforms.uWire.value = on ? 1 : 0; }
  top() { return Math.max(...this.maps.map((c) => c.y)) + this.H * this.cell / 2; }
  left() { return Math.min(...this.maps.map((c) => c.x)) - this.W * this.cell / 2; }
  right() { return Math.max(...this.maps.map((c) => c.x)) + this.W * this.cell / 2; }
}

// Centres of `n` maps in a rows x cols grid, starting at x0, vertically centred on y = 0.
function gridOf(n, cols, size, gap, x0, extraLeft = 0) {
  const rows = Math.ceil(n / cols), out = [];
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    out.push({
      x: x0 + extraLeft + size / 2 + c * (size + gap + extraLeft),
      y: ((rows - 1) / 2 - r) * (size + gap),
    });
  }
  return out;
}

function makeWindow() { // white outline that slides over a map
  const w = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
    new THREE.LineBasicMaterial({ color: 0xffffff }));
  w.visible = false;
  scene.add(w);
  return w;
}
function placeWindow(win, grid, m, k, x, y) {
  const c = grid.cell;
  win.scale.set(k * c, k * c, c * 0.6);
  grid.pos(m, y + (k - 1) / 2, x + (k - 1) / 2, win.position);
  win.position.z = 0.02;
  win.visible = true;
}

function makeLabel(text, height, { color = '#9a9a9a', weight = 600, anchorLeft = false } = {}) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = `${weight} 64px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.font = font;
  c.width = Math.ceil(ctx.measureText(text).width) + 16;
  c.height = 90;
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 8, c.height / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  s.scale.set(height * c.width / c.height, height, 1);
  if (anchorLeft) s.center.set(0, 0.5);
  s.visible = false;
  scene.add(s);
  return s;
}

class Lines { // lines rebuilt every frame (sliding-window steps)
  constructor(max) {
    this.max = max;
    this.pos = new Float32Array(max * 6);
    this.col = new Float32Array(max * 6);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.obj = new THREE.LineSegments(g, lineMaterial());
    this.obj.frustumCulled = false;
    scene.add(this.obj);
    this.n = 0;
  }
  clear() { this.n = 0; }
  add(a, b, strength) {
    if (this.n >= this.max || strength <= 0) return;
    const k = this.n++ * 6, s = LINE_MIN + (1 - LINE_MIN) * Math.min(1, strength);
    this.pos.set([a.x, a.y, a.z, b.x, b.y, b.z], k);
    this.col.fill(s, k, k + 6);
  }
  commit() {
    const g = this.obj.geometry;
    g.setDrawRange(0, this.n * 2);
    g.attributes.position.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
  }
}

class FixedLines { // a fixed, ordered set of lines; reveal(n) shows the first n
  constructor(count) {
    this.count = count;
    this.pos = new Float32Array(count * 6);
    this.col = new Float32Array(count * 6);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.obj = new THREE.LineSegments(g, lineMaterial());
    this.obj.frustumCulled = false;
    scene.add(this.obj);
    this.reveal(0);
  }
  set(i, a, b, gray) {
    this.pos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
    this.col.fill(gray, i * 6, i * 6 + 6);
  }
  commit() {
    this.obj.geometry.attributes.position.needsUpdate = true;
    this.obj.geometry.attributes.color.needsUpdate = true;
  }
  reveal(n) { this.obj.geometry.setDrawRange(0, Math.max(0, Math.min(this.count, n)) * 2); }
  setTint(k) { this.obj.material.color.setScalar(k); }
}

/* =====================================================================
   Layout: left -> right, each step smaller, ending in lines of squares.
   The `block` options place the first layers as tight 3D blocks for the intro.
   ===================================================================== */
const G = {};
const BC = 0.2; // cube size of the intro blocks
let x = 0;

G.input = new Grid({ maps: [{ x: 4.48, y: 0 }], H: 28, W: 28, cell: 0.32, edge: 0.2 });
x = G.input.right() + 2.6;

// layer 1: each of the 8 maps has its 5x5 pattern-finder (kernel) drawn just left of it
const K_CELL = 0.12, K_SIZE = 5 * K_CELL, K_GAP = 0.22, C1_CELL = 0.085, C1_SIZE = 24 * C1_CELL;
const c1maps = gridOf(8, 2, C1_SIZE, 0.45, x, K_SIZE + K_GAP);
G.kern = new Grid({ maps: c1maps.map((c) => ({ x: c.x - C1_SIZE / 2 - K_GAP - K_SIZE / 2, y: c.y })), H: 5, W: 5, cell: K_CELL, edge: 0.2 });
G.conv1 = new Grid({ maps: c1maps, H: 24, W: 24, cell: C1_CELL });
x = G.conv1.right() + 2.4;

G.pool1 = new Grid({ maps: gridOf(8, 2, 1.8, 0.4, x), H: 12, W: 12, cell: 0.15 });
x = G.pool1.right() + 2.6;
const HUB_X = G.pool1.right() + 1.3; // where layer 2's inputs meet

G.conv2 = new Grid({ maps: gridOf(16, 4, 1.4, 0.3, x), H: 10, W: 10, cell: 0.14 });
x = G.conv2.right() + 2.2;

G.pool2 = new Grid({ maps: gridOf(16, 4, 1.2, 0.3, x), H: 5, W: 5, cell: 0.24 });
x = G.pool2.right() + 3.5;
const BLOCKS = [G.input, G.conv1, G.pool1, G.conv2, G.pool2];

// Intro layout: the network seen from its output end. The input is at the back, facing the viewer;
// each following block sits in front of the previous one, a bit lower and to the right,
// so the smallest block is nearest to the viewer.
{
  let cz = 0, cx = 0, cy = 0, prevDepth = 0;
  BLOCKS.forEach((g, L) => {
    const depth = g.maps.length * BC;
    if (L > 0) { // the first block moves further aside so the drawing behind it stays visible
      cz += prevDepth / 2 + 0.6 + depth / 2; cx += L === 1 ? 1.8 : 0.6; cy -= L === 1 ? 1.3 : 0.4;
    }
    g.block = g.introBlock = { cx, cy, cz, cell: BC };
    prevDepth = depth;
  });
}
// Idle layout: all five blocks nested as in the intro, moved far aside (so each idle camera sees
// only its own part), turning together as one around IDLE_CENTRE.
const IDLE_SHIFT = -60;
for (const g of BLOCKS) g.idleBlock = { ...g.introBlock, cx: g.introBlock.cx + IDLE_SHIFT };
const IDLE_CENTRE = new THREE.Vector3();
let IDLE_RADIUS = 0;
{
  const pts = [];
  for (const g of BLOCKS) { // corners of each block
    const b = g.idleBlock, hx = g.W * BC / 2, hy = g.H * BC / 2, hz = g.maps.length * BC / 2;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) pts.push(new THREE.Vector3(b.cx + sx * hx, b.cy + sy * hy, b.cz + sz * hz));
  }
  new THREE.Box3().setFromPoints(pts).getCenter(IDLE_CENTRE);
  for (const p of pts) IDLE_RADIUS = Math.max(IDLE_RADIUS, Math.hypot(p.x - IDLE_CENTRE.x, p.z - IDLE_CENTRE.z), Math.abs(p.y - IDLE_CENTRE.y));
}

// The 400 values, top to bottom. FLAT_COLUMNS = 4: four columns of 100 (bigger, easier to see);
// FLAT_COLUMNS = 1: one long line. Each tile is always one of the 400 numbers.
const FLAT_COLUMNS = 4;
const FLAT_ROWS = 400 / FLAT_COLUMNS, FLAT_GAP = 0.6; // distance between the column centres
const FLAT_HALF = (FLAT_COLUMNS - 1) * FLAT_GAP / 2;  // half the width of the column group
const FLAT_X = x + FLAT_HALF;                         // centre of the group
G.flat = new Grid({
  maps: Array.from({ length: FLAT_COLUMNS }, (_, c) => ({ x: FLAT_X - FLAT_HALF + c * FLAT_GAP, y: 0 })),
  H: FLAT_ROWS, W: 1, cell: 12 / FLAT_ROWS, edge: 0.25, pixelEdge: true, tile: [0.42, 12 / FLAT_ROWS * 0.75, 0.1],
});
const flatPos = (i, out) => G.flat.pos(Math.floor(i / FLAT_ROWS), i % FLAT_ROWS, 0, out); // number i -> its tile
x += 5 + 2 * FLAT_HALF;

const FC1_X = x;
G.fc1 = new Grid({ maps: [{ x: FC1_X, y: 0 }], H: 32, W: 1, cell: 0.3, edge: 0.3 });
x += 5;

// output: 10 squares that fill up from the bottom with the vote share, label, bar
const OUT_X = x, OUT_SIZE = 0.66, OUT_PITCH = 0.85;
const outs = [];
const fillGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0); // grows upwards
const barGeo = new THREE.BoxGeometry(1, 0.26, 0.05).translate(0.5, 0, 0);
for (let i = 0; i < 10; i++) {
  const y = (4.5 - i) * OUT_PITCH;
  const frame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(OUT_SIZE, OUT_SIZE, OUT_SIZE * 0.4)),
    new THREE.LineBasicMaterial({ color: 0x777777 }));
  frame.position.set(OUT_X, y, 0);
  const fill = new THREE.Mesh(fillGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
  fill.position.set(OUT_X, y - OUT_SIZE * 0.45, 0);
  fill.scale.set(OUT_SIZE * 0.9, 0.0001, OUT_SIZE * 0.3);
  const label = makeLabel(String(i), 0.6, { color: '#ffffff', weight: 700, anchorLeft: true });
  label.position.set(OUT_X + 0.6, y, 0);
  const bar = new THREE.Mesh(barGeo, new THREE.MeshBasicMaterial({ color: 0x555555 }));
  bar.position.set(OUT_X + 1.15, y, 0);
  for (const o of [frame, fill, bar]) { o.visible = false; scene.add(o); }
  outs.push({ frame, fill, label, bar, pos: new THREE.Vector3(OUT_X - OUT_SIZE / 2, y, 0) });
}
const RIGHT_END = OUT_X + 4.4;

const windows = Array.from({ length: 16 }, makeWindow);
const lines = new Lines(800);
const denseLines = new FixedLines(32 * 400); // 400 -> 32, every connection
const outLines = new FixedLines(10 * 32);    // 32 -> 10, every connection

const titles = {};
const addTitle = (key, x, y) => { titles[key] = makeLabel(T.layer[key], 0.45); titles[key].position.set(x, y, 0); };
addTitle('input', (G.input.left() + G.input.right()) / 2, G.input.top() + 0.6);
for (const k of ['conv1', 'pool1', 'conv2', 'pool2']) addTitle(k, (G[k].left() + G[k].right()) / 2, G[k].top() + 0.6);
addTitle('flat', FLAT_X, G.flat.top() + 0.5);
addTitle('fc1', FC1_X, G.fc1.top() + 0.5);
addTitle('out', OUT_X + 0.8, 4.5 * OUT_PITCH + 0.9);

const glow = (() => { // soft white glow behind the winning square
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,.55)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  s.visible = false;
  scene.add(s);
  return s;
})();

/* =====================================================================
   Data -> visuals
   ===================================================================== */
let D = null;
const maxOf = (a) => Math.max(1e-6, ...a.flat(3));
const front = (v) => { v.z = FRONT; return v; };

function prepare(d) {
  D = d;
  D.m1 = maxOf(d.conv1); // conv1 and pool1 share a scale
  D.m2 = maxOf(d.conv2); // conv2 and pool2 share a scale
  D.mf = maxOf(d.fc1);
  D.flat = d.pool2.flat(2);

  // Vote share: each digit's net votes (sum of all its connections, below zero counts as zero)
  // as a part of all digits' votes. This is what the bars and the squares show.
  D.share = voteShare(d.logits) || d.probs;

  // Fixed offsets (biases) of the two last layers. They let the squares fill up while the lines
  // arrive and still end exactly on the final values. Older servers do not send them:
  // then the units use 0, and the digits' offsets are worked out from the final scores.
  D.b1 = d.fc1_bias || new Array(32).fill(0);
  D.b2 = d.fc2_bias || d.logits.map((v, c) => v - d.fc2_contrib[c].reduce((a, b) => a + b, 0));

  // 400 -> 32: every connection, ordered from the left: number by number, each fans out to all 32 units.
  // Brightness = how much it pushes the unit.
  const m1 = Math.max(1e-6, ...d.fc1_contrib.flat());
  for (let i = 0; i < 400; i++) for (let j = 0; j < 32; j++) {
    denseLines.set(i * 32 + j, front(flatPos(i, tmpA)), front(G.fc1.pos(0, j, 0, tmpB)),
      lineGray(d.fc1_contrib[j][i] / m1, DENSE_MIN, 1));
  }
  denseLines.commit();
  buildOutLines(-1);
}

// Vote share: each digit's net votes (below zero counts as zero) as a part of all digits' votes.
function voteShare(scores) {
  const votes = scores.map((v) => Math.max(0, v));
  const total = votes.reduce((a, b) => a + b, 0);
  return total > 0 ? votes.map((v) => v / total) : null;
}

// 32 -> 10: every connection, ordered from the left: unit by unit, each fans out to all 10 digits.
// winner >= 0 dims the other digits' lines.
function buildOutLines(winner) {
  const m2 = Math.max(1e-6, ...D.fc2_contrib.flat());
  for (let j = 0; j < 32; j++) for (let c = 0; c < 10; c++) {
    const g = lineGray(D.fc2_contrib[c][j] / m2, OUT_MIN) * (winner < 0 || winner === c ? 1 : 0.25);
    outLines.set(j * 10 + c, front(G.fc1.pos(0, j, 0, tmpA)), outs[c].pos, g);
  }
  outLines.commit();
}

function paintAll(grid, data, max) {
  for (let m = 0; m < grid.maps.length; m++) for (let y = 0; y < grid.H; y++) for (let x = 0; x < grid.W; x++) {
    grid.set(m, y, x, tone(data[m][y][x], max));
  }
  grid.commit();
}

function resetScene() {
  for (const g of Object.values(G)) { g.clear(); g.setFade(0); g.setFill(1); g.setWire(false); }
  G.flat.resetMatrices();
  // intro: the first layers as 3D blocks, showing the finished result
  for (const b of BLOCKS) { b.block = b.introBlock; b.morph(0); b.setWire(true); }
  paintAll(G.input, [D.input], 1);
  paintAll(G.conv1, D.conv1, D.m1);
  paintAll(G.pool1, D.pool1, D.m1);
  paintAll(G.conv2, D.conv2, D.m2);
  paintAll(G.pool2, D.pool2, D.m2);
  D.kernels1.forEach((k, m) => { // weights: mid-gray = 0, white = positive, black = negative
    const a = Math.max(1e-6, ...k.flat().map(Math.abs));
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) G.kern.set(m, y, x, 0.5 + 0.5 * k[y][x] / a);
  });
  G.kern.commit();
  buildOutLines(-1);
  denseLines.reveal(0); denseLines.setTint(1); outLines.setTint(1);
  outLines.reveal(0);
  for (const o of outs) {
    o.frame.visible = o.fill.visible = o.bar.visible = o.label.visible = false;
    o.frame.material.color.set(0x777777);
    o.fill.scale.y = 0.0001;
    o.bar.scale.x = 0.001;
    o.bar.material.color.set(0x555555);
  }
  Object.values(titles).forEach((s) => { s.visible = false; });
  windows.forEach((w) => { w.visible = false; });
  glow.visible = false;
  lines.clear(); lines.commit();
}

function showShare(c, share) { // fill square c and its bar to `share` (0..1)
  const o = outs[c];
  o.fill.scale.y = Math.max(0.0001, OUT_SIZE * 0.9 * share);
  o.bar.scale.x = Math.max(0.001, share * 3);
}

/* =====================================================================
   Animation timeline. dur = animated part, hold = pause to read the text.
   ===================================================================== */
function frameView(xl, xr, height) { // camera that fits [xl, xr] and the given height
  const look = new THREE.Vector3((xl + xr) / 2, 0, 0);
  const dist = Math.max((xr - xl) * 0.85 + 4, height * 1.75);
  const pos = new THREE.Vector3(-0.32, 0.2, 1).normalize().multiplyScalar(dist).add(look);
  return { look, pos, dist };
}
const introView = (() => { // looking from the output end back towards the input
  const a = G.input.block, b = G.pool2.block;
  const look = new THREE.Vector3((a.cx + b.cx) / 2, (a.cy + b.cy) / 2 - 0.3, (a.cz + b.cz) / 2);
  const pos = new THREE.Vector3(-0.3, 0.24, 1).normalize().multiplyScalar(20).add(look);
  return { look, pos, dist: 20 };
})();

// A window slides over `src`; every stop fills one pixel in each map of `dst`.
function scanPhase(key, dur, hold, src, dst, k, stride, getData, getMax, view, links) {
  return {
    key, dur, hold, view,
    enter() {
      this.n = 0;
      dst.setFade(1);
      titles[key].visible = true;
      if (key === 'conv1') G.kern.setFade(1);
    },
    update(p) {
      const data = getData(), max = getMax(), N = dst.H * dst.W;
      const n = Math.min(N, Math.floor(p * N));
      for (let i = this.n; i < n; i++) {
        const x = i % dst.W, y = Math.floor(i / dst.W);
        for (let m = 0; m < dst.maps.length; m++) dst.set(m, y, x, tone(data[m][y][x], max));
      }
      if (n > this.n) dst.commit();
      this.n = n;
      lines.clear();
      windows.forEach((w) => { w.visible = false; });
      if (n < N) {
        const x = n % dst.W, y = Math.floor(n / dst.W);
        links(x, y, x * stride, y * stride, data, max);
      }
      lines.commit();
    },
  };
}

const PHASES = [
  {
    key: 'intro', dur: 2.5, hold: 4, view: introView,
    update(p) { for (const b of BLOCKS) b.setFade(ease(p)); },
  },
  {
    key: 'unwrap', dur: 5, hold: 0.5, view: frameView(G.input.left(), G.pool2.right(), 10),
    enter() { this.cleared = false; },
    update(p) { // the blocks come apart into flat maps, one layer after the other
      if (this.cleared) return; // finished; nothing changes during the pause
      BLOCKS.forEach((b, L) => b.morph(clamp01((p - L * 0.07) / 0.72)));
      if (p >= 0.75) BLOCKS.forEach((b) => b.setWire(false));
      // the finished result fades away; the steps below build it up again
      const f = 1 - ease(clamp01((p - 0.8) / 0.2));
      for (const b of BLOCKS.slice(1)) b.setFill(f);
      if (p >= 1) {
        this.cleared = true;
        for (const b of BLOCKS.slice(1)) { b.clear(); b.setFill(1); }
      }
    },
  },
  {
    key: 'input', dur: 1, hold: 3, view: frameView(G.input.left(), G.input.right(), 10),
    enter() { titles.input.visible = true; },
    update() {},
  },
  scanPhase('conv1', 14, 3, G.input, G.conv1, 5, 1, () => D.conv1, () => D.m1,
    frameView(G.input.left(), G.conv1.right(), 10),
    (x, y, sx, sy, data, max) => {
      placeWindow(windows[0], G.input, 0, 5, sx, sy);
      const from = front(tmpC.copy(windows[0].position));
      for (let m = 0; m < 8; m++) {
        const kc = front(G.kern.pos(m, 2, 2, tmpA));
        lines.add(from, kc, 0.3);
        lines.add(kc, front(G.conv1.pos(m, y, x, tmpB)), 0.15 + 0.85 * tone(data[m][y][x], max));
      }
    }),
  scanPhase('pool1', 6, 3, G.conv1, G.pool1, 2, 2, () => D.pool1, () => D.m1,
    frameView(G.conv1.left(), G.pool1.right(), 10),
    (x, y, sx, sy, data, max) => {
      for (let m = 0; m < 8; m++) {
        placeWindow(windows[m], G.conv1, m, 2, sx, sy);
        lines.add(front(tmpA.copy(windows[m].position)), front(G.pool1.pos(m, y, x, tmpB)), 0.2 + 0.8 * tone(data[m][y][x], max));
      }
    }),
  scanPhase('conv2', 10, 3, G.pool1, G.conv2, 3, 1, () => D.conv2, () => D.m2,
    frameView(G.pool1.left(), G.conv2.right(), 10),
    (x, y, sx, sy, data, max) => {
      // all 8 windows feed one meeting point, which feeds all 16 new maps
      const hub = tmpC.set(HUB_X, 0, FRONT);
      for (let m = 0; m < 8; m++) {
        placeWindow(windows[m], G.pool1, m, 3, sx, sy);
        hub.y += windows[m].position.y / 16;
      }
      for (let m = 0; m < 16; m++) hub.y += G.conv2.pos(m, y, x, tmpA).y / 32;
      for (let m = 0; m < 8; m++) lines.add(front(tmpA.copy(windows[m].position)), hub, 0.3);
      for (let m = 0; m < 16; m++) lines.add(hub, front(G.conv2.pos(m, y, x, tmpB)), 0.12 + 0.88 * tone(data[m][y][x], max));
    }),
  scanPhase('pool2', 5, 3, G.conv2, G.pool2, 2, 2, () => D.pool2, () => D.m2,
    frameView(G.conv2.left(), G.pool2.right(), 9),
    (x, y, sx, sy, data, max) => {
      for (let m = 0; m < 16; m++) {
        placeWindow(windows[m], G.conv2, m, 2, sx, sy);
        lines.add(front(tmpA.copy(windows[m].position)), front(G.pool2.pos(m, y, x, tmpB)), 0.2 + 0.8 * tone(data[m][y][x], max));
      }
    }),
  {
    key: 'flat', dur: 6, hold: 3, view: frameView(G.pool2.left(), FLAT_X + FLAT_HALF + 1, 13),
    enter() {
      titles.flat.visible = true;
      for (let i = 0; i < 400; i++) G.flat.gray[i] = tone(D.flat[i], D.m2);
      G.flat.commit();
      G.flat.setFade(1);
    },
    update(p) { // every tile flies from its small map into the line, top to bottom
      const startScale = tmpC.set(G.pool2.cell * 0.84, G.pool2.cell * 0.84, G.pool2.cell * 0.5);
      for (let i = 0; i < 400; i++) {
        const t = ease(clamp01((p - (i / 400) * 0.55) / 0.45));
        const m = Math.floor(i / 25), r = i % 25;
        const from = G.pool2.pos(m, Math.floor(r / 5), r % 5, tmpA);
        const to = flatPos(i, tmpB);
        from.lerp(to, t);
        from.z += Math.sin(t * Math.PI) * 1.2; // small arc towards the viewer
        G.flat.setMatrix(i, from, _s.set(lerp(startScale.x, G.flat.tile.x, t), lerp(startScale.y, G.flat.tile.y, t), lerp(startScale.z, G.flat.tile.z, t)));
      }
      G.flat.mesh.instanceMatrix.needsUpdate = true;
      G.pool2.setFade(1 - 0.75 * ease(p));
    },
  },
  {
    key: 'fc1', dur: 11, hold: 3, view: frameView(FLAT_X - FLAT_HALF - 1.5, FC1_X + 1.5, 13),
    enter() { titles.fc1.visible = true; G.fc1.setFade(1); this.n = 0; this.sum = new Array(32).fill(0); },
    update(p) {
      // one line at a time: slow at first so each line is visible, then faster
      const N = 400 * 32, n = Math.floor(Math.pow(p, 1.8) * N);
      for (let k = this.n; k < n; k++) { // add up what has arrived at each unit so far
        const i = Math.floor(k / 32), j = k % 32;
        this.sum[j] += D.fc1_contrib[j][i];
      }
      this.n = n;
      denseLines.reveal(n);
      // each unit glows with its running total (below zero = dark); at the end this is its real value
      for (let j = 0; j < 32; j++) G.fc1.set(0, j, 0, tone(Math.max(0, this.sum[j] + D.b1[j] * (n / N)), D.mf));
      G.fc1.commit();
    },
  },
  {
    key: 'out', dur: 13, hold: 2.5, view: frameView(FLAT_X - FLAT_HALF - 1, RIGHT_END, 13),
    enter() {
      titles.out.visible = true;
      for (const o of outs) o.frame.visible = o.fill.visible = o.bar.visible = o.label.visible = true;
      denseLines.setTint(0.45); // step back the 400 -> 32 lines
      this.n = 0;
      this.sum = new Array(10).fill(0);
      this.shown = new Array(10).fill(0);
    },
    update(p) { // lines arrive one by one; the squares and bars follow the vote as it stands so far
      const N = 32 * 10, n = Math.floor(Math.pow(p, 1.15) * N);
      for (let k = this.n; k < n; k++) {
        const j = Math.floor(k / 10), c = k % 10;
        this.sum[c] += D.fc2_contrib[c][j];
      }
      this.n = n;
      outLines.reveal(n);
      const share = voteShare(this.sum.map((v, c) => v + D.b2[c] * (n / N))) || new Array(10).fill(0);
      for (let c = 0; c < 10; c++) {
        this.shown[c] += (share[c] - this.shown[c]) * 0.18; // glide, so the bars move smoothly
        showShare(c, this.shown[c]);
      }
    },
  },
  {
    key: 'result', dur: Infinity, hold: 0, view: frameView(G.input.left(), RIGHT_END, 12),
    enter() {
      for (let c = 0; c < 10; c++) showShare(c, D.share[c]);
      outLines.reveal(320);
      buildOutLines(D.pred);
      const w = outs[D.pred];
      w.frame.material.color.set(0xffffff);
      w.bar.material.color.set(0xffffff);
      glow.position.set(OUT_X, w.frame.position.y, -0.1);
      glow.visible = true;
      $('res-main').textContent = T.result(D.pred);
      $('res-sub').textContent = T.conf(Math.round(D.share[D.pred] * 100));
      $('result').classList.remove('hidden');
      clearTimeout(captionTimer);
      $('caption').style.opacity = 0;
      $('btn-skip').classList.add('hidden');
      $('btn-replay').classList.remove('hidden');
      $('btn-again').classList.remove('hidden');
      onResult();
    },
    update(t) { glow.scale.setScalar(2.2 * (1 + 0.1 * Math.sin(t * 3))); },
  },
];

let phaseIdx = -1;
let phaseT = 0;
let captionTimer = 0;

function setCaption(key) {
  const cap = $('caption');
  cap.style.opacity = 0;
  clearTimeout(captionTimer);
  captionTimer = setTimeout(() => {
    $('cap-title').textContent = T.phases[key][0];
    $('cap-text').textContent = T.phases[key][1];
    cap.style.opacity = 1;
  }, 350);
}

function startPhase(i) {
  phaseIdx = i;
  phaseT = 0;
  const ph = PHASES[i];
  ph.enter?.call(ph);
  if (ph.key in T.phases) setCaption(ph.key); // steps without their own text keep the previous one
}

function skipToEnd() {
  while (PHASES[phaseIdx].dur !== Infinity) {
    PHASES[phaseIdx].update(1);
    startPhase(phaseIdx + 1);
  }
}

function tick(dt) {
  if (phaseIdx < 0) return;
  const ph = PHASES[phaseIdx];
  phaseT += dt;
  if (ph.dur === Infinity) { ph.update(phaseT); return; }
  ph.update(Math.min(1, phaseT / ph.dur));
  if (phaseT >= ph.dur + ph.hold) startPhase(phaseIdx + 1);
}

// --- camera: glide towards the current phase's view ---------------------
const camLook = new THREE.Vector3(), camPos = new THREE.Vector3();
const goalLook = new THREE.Vector3(), goalPos = new THREE.Vector3();
let clockT = 0;

function cameraGoal() {
  const ph = PHASES[Math.max(0, phaseIdx)], v = ph.view;
  goalLook.copy(v.look);
  goalPos.copy(v.pos);
  const s = v.dist * (ph.dur === Infinity ? -0.06 : 0.07); // + : room for the caption on top; - : room for the result below
  goalLook.y += s; goalPos.y += s;
  if (ph.dur === Infinity) goalPos.x += Math.sin(clockT * 0.25) * v.dist * 0.08; // slow sway at the end
  if (ph.key === 'intro') goalPos.x += Math.sin(clockT * 0.4) * 1.5;               // slow drift around the blocks
  const f = Math.max(1, 1.45 / camera.aspect); // portrait screens: step back
  goalPos.sub(goalLook).multiplyScalar(f).add(goalLook);
}

function updateCamera(dt, snap = false) {
  cameraGoal();
  const k = snap ? 1 : 1 - Math.exp(-dt * 1.6);
  camLook.lerp(goalLook, k);
  camPos.lerp(goalPos, k);
  camera.position.copy(camPos);
  camera.lookAt(camLook);
}

/* =====================================================================
   Screens
   ===================================================================== */
const EXPORT_W = 1920, EXPORT_H = 1080;
let exporting = null; // recorder state while a video is being recorded, else null

function resize() {
  const w = exporting ? EXPORT_W : window.innerWidth, h = exporting ? EXPORT_H : window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

function showScreen(id) {
  for (const s of ['draw-screen', 'viz-screen', 'watch-screen']) $(s).classList.toggle('active', s === id);
}

function play() {
  resetScene();
  $('result').classList.add('hidden');
  $('btn-skip').classList.remove('hidden');
  $('btn-replay').classList.add('hidden');
  $('btn-again').classList.add('hidden');
  clockT = 0;
  if (EXPORT) startExport();
  startPhase(0);
  updateCamera(0, true);
}

function showViz(d, image = pad.toDataURL('image/png')) {
  prepare(d);
  $('inset').src = image;
  showScreen('viz-screen');
  resize();
  play();
}

// called when the result appears
let displaySeq = 0; // big screen mode: number of the drawing that is playing
function onResult() {
  if (MODE === 'display' && displaySeq > 0) {
    fetch('api/done', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seq: displaySeq }) })
      .catch(() => {});
  }
  if (exporting) exporting.stopAt = performance.now() + 5000; // keep the result in the video for 5 s
}

$('btn-skip').addEventListener('click', skipToEnd);
window.addEventListener('keydown', (e) => {
  if (MODE !== 'tablet' && playing() && [' ', 'Enter', 'ArrowRight'].includes(e.key)) { e.preventDefault(); skipToEnd(); }
});
$('btn-replay').addEventListener('click', play);
$('btn-again').addEventListener('click', () => {
  if (exporting) stopExport(exporting.stopAt > 0); // keep the video only if it reached the result
  phaseIdx = -1;
  clearTimeout(captionTimer);
  showScreen('draw-screen');
  clearPad();
});

/* =====================================================================
   Idle mode: after IDLE_MS without a touch, the 3D blocks turn in place while the
   network reads the digits 0-9 one by one; the last layers are shown at the side.
   ?idle=30 sets the wait in seconds.
   ===================================================================== */
const IDLE_MS = 1000 * Math.max(5, parseFloat(PARAMS.get('idle')) || 60);
const IDLE_DIGIT_S = 4.5; // seconds per digit
const IDLE_FULL_NETWORK = true; // idle screen: network signature in the bottom-left corner (false: hide it)
const IDLE_SPIN = 0.12;    // turning speed of the blocks (radians per second; 0.12 = one turn in about 50 s)
let lastActivity = performance.now();
let idle = null;          // state while idle mode runs, else null
const idleCache = {};     // digit -> server result, asked once per digit

const playing = () => phaseIdx >= 0 && PHASES[phaseIdx].dur !== Infinity;

for (const type of ['pointerdown', 'pointermove', 'keydown', 'wheel']) {
  window.addEventListener(type, () => { lastActivity = performance.now(); }, { passive: true });
}

setInterval(() => {
  const now = performance.now();
  if (MODE === 'tablet') { tabletIdleCheck(now); return; }
  if (idle || exporting) return;
  if (playing()) { lastActivity = now; return; } // never interrupt the animation
  if (now - lastActivity > IDLE_MS) startIdle();
}, 1000);

function digitImage(d) { // a printed digit, black on white, like a drawing
  const c = document.createElement('canvas'); c.width = c.height = 280;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 280, 280);
  g.fillStyle = '#000'; g.font = '600 200px system-ui, -apple-system, "Segoe UI", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(d), 140, 150);
  return c;
}

function localInput(c) { // fallback without the server: just shrink the picture to 28 x 28
  const s = document.createElement('canvas'); s.width = s.height = 28;
  const g = s.getContext('2d');
  g.drawImage(c, 0, 0, 28, 28);
  const px = g.getImageData(0, 0, 28, 28).data, out = [];
  for (let y = 0; y < 28; y++) { out.push([]); for (let x = 0; x < 28; x++) out[y].push(1 - px[(y * 28 + x) * 4] / 255); }
  return { input: out };
}

async function idleData(d) {
  try { // a real handwritten digit from the MNIST test set (server: /api/sample)
    const r = await (await fetch('api/sample/' + d)).json();
    if (!r.error) return r;
  } catch (err) { /* fall back to a printed digit */ }
  if (idleCache[d]) return idleCache[d];
  const c = digitImage(d);
  try {
    const res = await fetch('api/predict', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: c.toDataURL('image/png') }),
    });
    const r = await res.json();
    if (!r.error) return (idleCache[d] = r);
  } catch (err) { /* server not reachable: show the picture only */ }
  return localInput(c);
}

function paintLayer(L, d) {
  const key = ['input', 'conv1', 'pool1', 'conv2', 'pool2'][L], b = BLOCKS[L];
  if (!d[key]) { b.clear(); return; }
  if (L === 0) paintAll(b, [d.input], 1);
  else paintAll(b, d[key], maxOf(L <= 2 ? d.conv1 : d.conv2));
}

function idleScene() {
  for (const g of Object.values(G)) { g.clear(); g.setFade(0); g.setFill(1); g.setWire(false); }
  G.flat.resetMatrices();
  for (const b of BLOCKS) { b.block = b.idleBlock; b.morph(0); b.setWire(true); b.setFade(1); }
  denseLines.reveal(0); outLines.reveal(0);
  lines.clear(); lines.commit();
  for (const o of outs) {
    o.frame.visible = o.fill.visible = o.bar.visible = o.label.visible = false;
    o.fill.scale.y = 0.0001;
    o.bar.scale.x = 0.001;
  }
  Object.values(titles).forEach((sp) => { sp.visible = false; });
  windows.forEach((w) => { w.visible = false; });
  glow.visible = false;
}

// The decision for one digit (side panel): the 32 units, all their connections to the 10 digits, the vote.
function idleSidePanel(d) {
  if (!d.fc1_contrib) return false; // no server data
  prepare(d);
  outLines.reveal(320);
  buildOutLines(D.pred);
  for (let j = 0; j < 32; j++) G.fc1.set(0, j, 0, tone(D.fc1[j], D.mf));
  G.fc1.commit(); G.fc1.setFade(1);
  titles.fc1.visible = titles.out.visible = true;
  outs.forEach((o, c) => {
    o.frame.visible = o.fill.visible = o.bar.visible = o.label.visible = true;
    o.frame.material.color.set(c === D.pred ? 0xffffff : 0x777777);
    o.bar.material.color.set(c === D.pred ? 0xffffff : 0x555555);
  });
  glow.position.set(OUT_X, outs[D.pred].frame.position.y, -0.1);
  glow.visible = true;
  return true;
}

function startIdle() {
  if (MODE === 'tablet') { showAttract(); return; }
  phaseIdx = -1;
  clearTimeout(captionTimer);
  idle = { t: 0, digit: -1, next: 0, waves: [], side: null, share: null, shown: new Array(10).fill(0) };
  showScreen('viz-screen');
  $('caption').style.opacity = 0;
  $('result').classList.add('hidden');
  $('inset').style.visibility = 'hidden';
  ['btn-skip', 'btn-replay', 'btn-again'].forEach((id) => $(id).classList.add('hidden'));
  $('idle-title').textContent = MODE === 'display' ? T.idleTitleDisplay : T.title;
  $('idle-text').textContent = MODE === 'display' ? T.idleTextDisplay : T.idleText;
  $('idle').classList.remove('hidden');
  $('idle-digit').classList.remove('hidden');
  $('idle-net').classList.add('hidden');
  idleDigitCtx.fillStyle = '#000'; idleDigitCtx.fillRect(0, 0, DIGIT_PX, DIGIT_PX);
  idleScene();
  idleNextDigit();
}

function leaveIdle() {
  idle = null;
  $('idle').classList.add('hidden');
  $('idle-digit').classList.add('hidden');
  $('idle-net').classList.add('hidden');
  $('inset').style.visibility = '';
  renderer.setScissorTest(false);
  resize();
}

function stopIdle() { // combined mode: a touch goes to a clean drawing sheet
  leaveIdle();
  showScreen('draw-screen');
  clearPad();
  lastActivity = performance.now();
}
$('viz-screen').addEventListener('pointerdown', () => { if (idle && MODE === 'combined') stopIdle(); });

async function idleNextDigit() {
  const st = idle;
  st.digit = (st.digit + 1) % 10;
  st.next = st.t + IDLE_DIGIT_S;
  const d = await idleData(st.digit);
  if (idle !== st) return; // idle mode ended while waiting for the server
  // the input changes first, then each block a moment later, then the side panel
  st.waves = BLOCKS.map((b, L) => ({ L, d, at: st.t + L * 0.35, start: -1 }));
  st.side = { d, at: st.t + BLOCKS.length * 0.35, start: -1 };
}

function idleTick(dt) {
  const st = idle;
  st.t += dt;
  for (const w of st.waves) {
    if (w.start < 0 && st.t >= w.at) {
      paintLayer(w.L, w.d);
      if (w.L === 0) drawIdleDigit(w.d.input);
      w.start = st.t;
    }
    if (w.start >= 0) BLOCKS[w.L].setFill(0.3 + 0.7 * ease(clamp01((st.t - w.start) / 0.5))); // short flash
  }
  if (st.side && st.side.start < 0 && st.t >= st.side.at) {
    st.side.start = st.t;
    if (idleSidePanel(st.side.d)) {
      st.share = D.share.slice();
      if (IDLE_FULL_NETWORK) drawSignature(st.side.d);
    }
  }
  if (st.side && st.side.start >= 0) { // all connections change together, with a short flash
    const f = 0.25 + 0.75 * ease(clamp01((st.t - st.side.start) / 0.6));
    outLines.setTint(f);
  }
  if (st.share) for (let c = 0; c < 10; c++) { // bars glide to the new vote
    st.shown[c] += (st.share[c] - st.shown[c]) * Math.min(1, dt * 5);
    showShare(c, st.shown[c]);
  }
  for (const b of BLOCKS) b.spin(st.t * IDLE_SPIN, IDLE_CENTRE); // one block, turning as a whole
  if (st.t >= st.next) idleNextDigit();
}

// Idle picture, left to right: the digit (a plain picture) | the blocks (turning) | the decision (still).
// On a portrait screen: digit and blocks on top, the decision below.
const panelCam = new THREE.PerspectiveCamera(45, 1, 0.1, 400);
const idleDigitCtx = $('idle-digit').getContext('2d');
const DIGIT_PX = 560; // size of the digit picture (canvas pixels)

const IDLE_DIGIT_THRESHOLD = 0.55; // digit picture: pixels brighter than this are white, the rest black (only the picture)

function drawIdleDigit(input) { // the 28 x 28 digit as sharp black-and-white squares
  const N = DIGIT_PX, img = idleDigitCtx.createImageData(N, N), px = img.data;
  for (let py = 0; py < N; py++) for (let qx = 0; qx < N; qx++) {
    const g = input[Math.floor(py * 28 / N)][Math.floor(qx * 28 / N)] > IDLE_DIGIT_THRESHOLD ? 255 : 0, o = (py * N + qx) * 4;
    px[o] = px[o + 1] = px[o + 2] = g; px[o + 3] = 255;
  }
  idleDigitCtx.putImageData(img, 0, 0);
}

let idleDigitPlace = '';
function placeIdleDigit(a, textRoom) { // centre the picture in area a, above the bottom text
  const key = a.join(',');
  if (key === idleDigitPlace) return;
  idleDigitPlace = key;
  const s = Math.min(a[2] * 0.7, (a[3] / textRoom) * 0.55), el = $('idle-digit').style;
  el.width = el.height = s + 'px';
  el.left = a[0] + (a[2] - s) / 2 + 'px';
  el.top = a[1] + (a[3] / textRoom - s) / 2 + 'px';
}
const FOV_T = 2 * Math.tan((45 / 2) * Math.PI / 180); // visible height = FOV_T x distance

// fit a box of size (sx, sy) into a camera with this aspect
const fitDist = (sx, sy, aspect) => Math.max(sx / (FOV_T * aspect), sy / FOV_T);

function viewport(x, yTop, w, h, fullH) { // yTop counts from the top; WebGL counts from the bottom
  renderer.setViewport(x, fullH - yTop - h, w, h);
  renderer.setScissor(x, fullH - yTop - h, w, h);
}

function renderIdle() {
  const W = window.innerWidth, H = window.innerHeight, wide = W >= H;
  const textRoom = 1.25; // leave the bottom of the screen for the text
  let a, b, c; // [x, yTop, w, h] of: digit picture, blocks, decision
  if (wide) {
    const w1 = Math.round(W * 0.22), w2 = Math.round(W * 0.43);
    a = [0, 0, w1, H]; b = [w1, 0, w2, H]; c = [w1 + w2, 0, W - w1 - w2, H];
  } else {
    const h1 = Math.round(H * 0.5), w1 = Math.round(W * 0.35);
    a = [0, 0, w1, h1]; b = [w1, 0, W - w1, h1]; c = [0, h1, W, H - h1];
  }
  placeIdleDigit(a, textRoom);
  const sw = Math.round(Math.min(SIG_MAX_W, wide ? W * 0.24 : a[2] - 28)), sh = Math.round(sw * SIG_RATIO);
  placeSignature(wide ? [14, H - sh - 14, sw, sh] : [14, Math.round(a[3] * 0.62), sw, sh]);
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, W, H);
  renderer.clear(); // the digit area is HTML; keep the canvas black behind it
  renderer.setScissorTest(true);

  // the blocks, turning together
  viewport(...b, H);
  camera.aspect = b[2] / b[3]; camera.updateProjectionMatrix();
  const d = 2 * IDLE_RADIUS + 1;
  const blook = tmpC.copy(IDLE_CENTRE); blook.y -= d * 0.12;
  camera.position.set(-0.3, 0.24, 1).normalize().multiplyScalar(fitDist(d, d * textRoom, camera.aspect) * 0.95).add(blook);
  camera.lookAt(blook);
  renderer.render(scene, camera);

  // the decision: 32 units -> 10 digits, still, changing with the digit
  viewport(...c, H);
  panelCam.aspect = c[2] / c[3]; panelCam.updateProjectionMatrix();
  const spanX = RIGHT_END - FC1_X + 2.5, spanY = 13; // includes the labels above the columns
  const plook = tmpC.set((FC1_X - 1 + RIGHT_END) / 2, 0.3 - spanY * 0.12, 0);
  panelCam.position.set(-0.15, 0.06, 1).normalize().multiplyScalar(fitDist(spanX, spanY * textRoom, panelCam.aspect) * 1.05).add(plook);
  panelCam.lookAt(plook);
  renderer.render(scene, panelCam);

}

/* ---------------------------------------------------------------------
   Network signature (bottom-left corner of the idle screen): the whole network as a graph,
   each layer one column, but only what is active for the current digit: the nodes that fire
   and the connections that carry signal (weight x input > 0). Redrawn once per digit.
   --------------------------------------------------------------------- */
const SIG_MAX_W = 360, SIG_RATIO = 250 / 360; // largest size in CSS pixels (width; height = width x ratio)
const SIG_LAYERS = [[1, 28], [8, 24], [8, 12], [16, 10], [16, 5], [32, 1], [10, 1]]; // [maps, size]
const sigCanvas = $('idle-net');
const sigCtx = sigCanvas.getContext('2d');
const SIG_PAD = 8;

let sigPlace = '';
function placeSignature(r) {
  const key = r.join(',');
  if (key === sigPlace) return;
  sigPlace = key;
  const el = sigCanvas.style;
  el.left = r[0] + 'px'; el.top = r[1] + 'px'; el.width = r[2] + 'px'; el.height = r[3] + 'px';
}

function drawSignature(d) {
  if (!d.kernels2 || !d.fc1_contrib) { sigCanvas.classList.add('hidden'); return; } // older server
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  const SIG_W = sigCanvas.clientWidth || SIG_MAX_W, SIG_H = sigCanvas.clientHeight || SIG_MAX_W * SIG_RATIO;
  if (sigCanvas.width !== Math.round(SIG_W * pr) || sigCanvas.height !== Math.round(SIG_H * pr)) {
    sigCanvas.width = Math.round(SIG_W * pr); sigCanvas.height = Math.round(SIG_H * pr);
  }
  const g = sigCtx;
  g.setTransform(pr, 0, 0, pr, 0, 0);
  g.clearRect(0, 0, SIG_W, SIG_H);
  const colX = (L) => SIG_PAD + L * (SIG_W - 2 * SIG_PAD) / 6;
  const ys = SIG_LAYERS.map(([M, H]) => { const n = M * H * H; return (i) => SIG_PAD + (i + 0.5) * (SIG_H - 2 * SIG_PAD) / n; });
  const I = (M, H, m, y, x) => (m * H + y) * H + x;

  // collect the active connections per layer pair: [from index, to index, strength]
  const groups = [[], [], [], [], [], []];
  const k1 = d.kernels1, k2 = d.kernels2;
  for (let o = 0; o < 8; o++) for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    if (d.conv1[o][y][x] <= 0) continue; // the node does not fire: none of its inputs are shown
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const v = k1[o][i][j] * d.input[y + i][x + j];
      if (v > 0) groups[0].push([I(1, 28, 0, y + i, x + j), I(8, 24, o, y, x), v]);
    }
  }
  const pool = (src, M, Ho, gi) => {
    for (let c = 0; c < M; c++) for (let y = 0; y < Ho; y++) for (let x = 0; x < Ho; x++) {
      let best = -1, bi = 0, bj = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (src[c][2 * y + i][2 * x + j] > best) { best = src[c][2 * y + i][2 * x + j]; bi = i; bj = j; }
      if (best > 0) groups[gi].push([I(M, 2 * Ho, c, 2 * y + bi, 2 * x + bj), I(M, Ho, c, y, x), best]);
    }
  };
  pool(d.conv1, 8, 12, 1);
  for (let o = 0; o < 16; o++) for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) {
    if (d.conv2[o][y][x] <= 0) continue;
    for (let c = 0; c < 8; c++) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const v = k2[o][c][i][j] * d.pool1[c][y + i][x + j];
      if (v > 0) groups[2].push([I(8, 12, c, y + i, x + j), I(16, 10, o, y, x), v]);
    }
  }
  pool(d.conv2, 16, 5, 3);
  for (let j = 0; j < 32; j++) if (d.fc1[j] > 0) for (let i = 0; i < 400; i++) if (d.fc1_contrib[j][i] > 0) groups[4].push([i, j, d.fc1_contrib[j][i]]);
  for (let c = 0; c < 10; c++) for (let j = 0; j < 32; j++) if (d.fc2_contrib[c][j] > 0) groups[5].push([j, c, d.fc2_contrib[c][j]]);

  // lines: per layer pair, bucketed by strength (one path per bucket keeps it fast)
  const maxAlpha = [0.12, 0.6, 0.08, 0.7, 0.3, 0.85];
  groups.forEach((list, L) => {
    if (!list.length) return;
    const vals = list.map((e) => e[2]).sort((a, b) => a - b);
    const ref = vals[Math.floor(vals.length * 0.98)] || vals[vals.length - 1];
    const B = 8, paths = Array.from({ length: B }, () => new Path2D());
    const x0 = colX(L), x1 = colX(L + 1), y0 = ys[L], y1 = ys[L + 1];
    for (const [a, b, v] of list) {
      const k = Math.min(B - 1, Math.floor(Math.min(1, v / ref) * B));
      paths[k].moveTo(x0, y0(a)); paths[k].lineTo(x1, y1(b));
    }
    g.lineWidth = L >= 4 ? 0.6 : 0.4;
    paths.forEach((p, k) => {
      const t = (k + 1) / B;
      g.strokeStyle = `rgba(255,255,255,${(0.04 + maxAlpha[L] * t * t).toFixed(3)})`;
      g.stroke(p);
    });
  });

  // the 10 output boxes are always visible (outline); the input column gets one thin frame
  // (784 separate boxes would only merge into a white line)
  g.lineWidth = 1;
  g.strokeStyle = 'rgba(255,255,255,0.28)';
  g.strokeRect(colX(0) - 2.5, ys[0](0) - 2, 5, ys[0](783) - ys[0](0) + 4);
  const os = 7;
  for (let c = 0; c < 10; c++) g.strokeRect(colX(6) - os / 2 - 0.5, ys[6](c) - os / 2 - 0.5, os + 1, os + 1);

  // nodes: only the ones that fire, brightness = activation
  const acts = [d.input.flat(), d.conv1.flat(2), d.pool1.flat(2), d.conv2.flat(2), d.pool2.flat(2), d.fc1, D.share];
  acts.forEach((a, L) => {
    const m = Math.max(1e-6, ...a), n = a.length;
    const s = Math.max(1.2, Math.min(L === 6 ? os : 4, (SIG_H - 2 * SIG_PAD) / n * 0.8));
    for (let i = 0; i < n; i++) {
      if (a[i] <= 0) continue;
      const v = Math.round(90 + 165 * clamp01(a[i] / m));
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(colX(L) - s / 2, ys[L](i) - s / 2, s, s);
    }
  });
  sigCanvas.classList.remove('hidden');
  sigCanvas.classList.remove('sig-in'); void sigCanvas.offsetWidth; sigCanvas.classList.add('sig-in'); // fade in
}

/* =====================================================================
   Tablet mode (?mode=tablet): draw, send, watch the big screen, draw again.
   ===================================================================== */
let tabletState = 'draw'; // draw | watching | done
let tabletSeq = 0, tabletPred = 0, tabletSince = 0;

function showAttract() { // blurred sheet + invitation
  tabletState = 'draw';
  showScreen('draw-screen');
  clearPad();
  $('draw-screen').classList.add('blurred');
  $('attract').classList.remove('hidden', 'gone');
}
$('attract').addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  $('draw-screen').classList.remove('blurred');
  $('attract').classList.add('gone'); // fades out, then lets touches through to the sheet
  lastActivity = performance.now();
});

function tabletSubmitted(r) {
  tabletState = 'watching';
  tabletSeq = r.seq; tabletPred = r.pred; tabletSince = performance.now();
  $('watch-img').src = pad.toDataURL('image/png');
  $('watch-title').textContent = T.watchTitle;
  $('watch-text').textContent = T.watchText;
  $('btn-new').classList.add('hidden');
  $('btn-skip-remote').classList.remove('hidden');
  showScreen('watch-screen');
  pollTablet();
}

async function pollTablet() {
  if (tabletState !== 'watching') return;
  try {
    const s = await (await fetch('api/state?since=' + tabletSeq)).json();
    if (s.done >= tabletSeq) { tabletDone(); return; }
  } catch (err) { /* try again */ }
  if (performance.now() - tabletSince > 180000) { tabletDone(); return; } // the big screen did not answer
  setTimeout(pollTablet, 1000);
}

function tabletDone() {
  tabletState = 'done';
  $('watch-title').textContent = T.doneTitle;
  $('watch-text').textContent = T.doneText(tabletPred);
  $('btn-skip-remote').classList.add('hidden');
  $('btn-new').classList.remove('hidden');
  lastActivity = performance.now();
}
$('btn-skip-remote').addEventListener('click', () => { // ask the big screen to jump to the result
  $('btn-skip-remote').classList.add('hidden');
  fetch('api/skip', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ seq: tabletSeq }) })
    .catch(() => {});
});
$('btn-new').addEventListener('click', () => {
  tabletState = 'draw';
  showScreen('draw-screen');
  clearPad();
});

function tabletIdleCheck(now) {
  if (tabletState === 'watching') { lastActivity = now; return; }
  if ($('draw-screen').classList.contains('blurred')) return; // already idle
  if (now - lastActivity > IDLE_MS) showAttract();
}

/* =====================================================================
   Big screen mode (?mode=display): wait for drawings from the tablet and play them.
   ===================================================================== */
let displayLastSeq = -1;
async function pollDisplay() {
  try {
    const s = await (await fetch('api/state?since=' + Math.max(0, displayLastSeq))).json();
    if (displayLastSeq < 0) displayLastSeq = s.seq; // do not replay a drawing from before this page opened
    else if (s.seq > displayLastSeq && s.result) {
      displayLastSeq = displaySeq = s.seq;
      if (idle) leaveIdle();
      showViz(s.result, s.image);
    } else if (s.skip >= displaySeq && displaySeq > 0 && playing()) {
      skipToEnd(); // the tablet asked to jump to the result
    }
  } catch (err) { /* server not reachable: try again */ }
  setTimeout(pollDisplay, 500);
}

/* =====================================================================
   Video export (?export=1): each run is recorded at 1920 x 1080, with the texts,
   and downloaded a few seconds after the result appears.
   ===================================================================== */
function videoType() {
  for (const t of ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']) {
    if (window.MediaRecorder && MediaRecorder.isTypeSupported(t)) return t;
  }
  return '';
}

function startExport() {
  if (exporting) stopExport(false);
  if (!window.MediaRecorder) { console.warn('This browser cannot record video.'); return; }
  const out = document.createElement('canvas');
  out.width = EXPORT_W; out.height = EXPORT_H;
  const type = videoType();
  const rec = new MediaRecorder(out.captureStream(60), type ? { mimeType: type, videoBitsPerSecond: 16e6 } : undefined);
  const st = { out, ctx: out.getContext('2d'), rec, chunks: [], type: rec.mimeType || type || 'video/webm', stopAt: 0, save: true, pred: D.pred };
  rec.ondataavailable = (e) => { if (e.data.size) st.chunks.push(e.data); };
  rec.onstop = () => { if (st.save) downloadVideo(new Blob(st.chunks, { type: st.type }), st); };
  exporting = st;
  renderer.setPixelRatio(1);
  resize();
  rec.start(1000);
  $('rec').classList.remove('hidden');
}

function stopExport(save = true) {
  const st = exporting;
  if (!st) return;
  exporting = null;
  st.save = save;
  st.rec.stop();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  resize();
  $('rec').classList.add('hidden');
}

function downloadVideo(blob, st) {
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `mnist3d-${st.pred}-${stamp}.${st.type.includes('mp4') ? 'mp4' : 'webm'}`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 10000);
}

function wrapLines(g, text, maxWidth) {
  const words = text.split(' '), lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (g.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// One video frame: the 3D picture plus the texts that are on the page (same places as on screen).
function composeFrame() {
  const g = exporting.ctx, W = EXPORT_W, H = EXPORT_H, v = Math.min(W, H) / 100; // v = 1vmin
  const font = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  g.drawImage(renderer.domElement, 0, 0, W, H);

  const img = $('inset'); // the drawing, white on black, top-right
  if (img.complete && img.naturalWidth) {
    const s = 13 * v, x = W - 3 * v - s, y = 3 * v;
    g.filter = 'invert(1)'; g.drawImage(img, x, y, s, s); g.filter = 'none';
    g.strokeStyle = '#555'; g.lineWidth = 1.5; g.strokeRect(x, y, s, s);
  }

  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.shadowColor = '#000'; g.shadowBlur = 10;
  const op = parseFloat(getComputedStyle($('caption')).opacity) || 0;
  if (op > 0.01) {
    g.globalAlpha = op;
    let y = 3.5 * v + 3.6 * v;
    g.fillStyle = '#fff'; g.font = `700 ${3.6 * v}px ${font}`;
    g.fillText($('cap-title').textContent, W / 2, y);
    y += 0.8 * v + 2.3 * v * 1.45;
    g.fillStyle = '#d6d6d6'; g.font = `400 ${2.3 * v}px ${font}`;
    for (const line of wrapLines(g, $('cap-text').textContent, W * 0.64)) { g.fillText(line, W / 2, y); y += 2.3 * v * 1.45; }
    g.globalAlpha = 1;
  }

  if (!$('result').classList.contains('hidden')) {
    const base = H - 12 * v;
    g.fillStyle = '#aaa'; g.font = `400 ${2.5 * v}px ${font}`;
    g.fillText($('res-sub').textContent, W / 2, base - 0.6 * v);
    g.shadowColor = 'rgba(255,255,255,.35)'; g.shadowBlur = 22;
    g.fillStyle = '#fff'; g.font = `800 ${7.5 * v}px ${font}`;
    g.fillText($('res-main').textContent, W / 2, base - 2.5 * v * 1.3 - 1.2 * v);
  }
  g.shadowBlur = 0;
}

/* =====================================================================
   Loop
   ===================================================================== */
// ?speed=0.7 slows the animation down, ?speed=2 speeds it up
const SPEED = Math.max(0.1, parseFloat(PARAMS.get('speed')) || 1);
let lastT = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000) * SPEED;
  lastT = now;
  if (idle) {
    idleTick(dt);
    renderIdle();
  } else if (phaseIdx >= 0) {
    clockT += dt;
    tick(dt);
    updateCamera(dt);
    renderer.render(scene, camera);
    if (exporting) {
      composeFrame();
      if (exporting.stopAt && now > exporting.stopAt) stopExport(true);
    }
  }
  requestAnimationFrame(loop);
}

clearPad();
resize();
if (MODE === 'tablet') showAttract();
if (MODE === 'display') { startIdle(); pollDisplay(); }
requestAnimationFrame(loop);
