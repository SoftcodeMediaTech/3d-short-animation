// src/episode.js
import { Vector3 as Vector32 } from "three";

// src/nate.js
import * as T4 from "three";

// src/forms.js
import * as T from "three";
var V = (...p) => new T.Vector3(...p);
var pi = Math.PI;
var clamp = T.MathUtils.clamp;
function place(p, o, name, x = 0, y = 0, z = 0) {
  o.name = name;
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
var group = (p, n, ...q) => place(p, new T.Group(), n, ...q);
var paint = (name, color, roughness = 0.76, extra = {}) => new T.MeshStandardMaterial({ name, color, roughness, ...extra });
function piece(p, name, g, m, ...xyz) {
  const o = place(p, new T.Mesh(g, m), name, ...xyz);
  o.castShadow = true;
  o.receiveShadow = true;
  return o;
}
function oval(p, n, m, x, y, z, w, h, d, s = 20) {
  const g = new T.SphereGeometry(1, s, Math.max(10, s * 0.7 | 0));
  g.scale(w, h, d);
  return piece(p, n, g, m, x, y, z);
}
function pipe(p, n, m, pts, r = 2e-3, k = 8) {
  const crv = new T.CatmullRomCurve3(pts.map((x) => V(...x)));
  return piece(p, n, new T.TubeGeometry(crv, Math.max(10, pts.length * 3), r, k, false), m);
}
function grid(rows, segs, sample) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= segs; i++) {
    const u = i / segs, v = j / rows, q = sample(u, v, j);
    pos.push(q[0], q[1], q[2]);
    uv.push(q[3] ?? u, q[4] ?? v);
    if (i === segs || j === rows) continue;
    const a = j * (segs + 1) + i, b = a + 1, c = a + segs + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const geo = new T.BufferGeometry();
  geo.setIndex(idx);
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  const normals = geo.attributes.normal;
  for (let j = 0; j <= rows; j++) {
    const a = j * (segs + 1), b = a + segs, N = V().fromBufferAttribute(normals, a).add(V().fromBufferAttribute(normals, b)).normalize();
    for (const n of [a, b]) normals.setXYZ(n, N.x, N.y, N.z);
  }
  return geo;
}
function interpolate(rows, t) {
  const s = clamp(t, 0, 1) * (rows.length - 1), index = Math.min(Math.floor(s), rows.length - 2), k = s - index;
  const a = rows[Math.max(index - 1, 0)], b = rows[index], c = rows[index + 1], d = rows[Math.min(index + 2, rows.length - 1)];
  return b.map((x, j) => x + 0.5 * k * (c[j] - a[j] + k * (2 * a[j] - 5 * x + 4 * c[j] - d[j] + k * (3 * (x - c[j]) + d[j] - a[j]))));
}
function loftGeometry(profile, segs = 32, sub = 3, custom = null) {
  const rows = profile.map(([y, rx, rz = rx, z = 0, x = 0]) => [y, rx, rz, z, x]);
  const count = (rows.length - 1) * sub;
  const rings = Array.from({ length: count + 1 }, (_, i) => interpolate(rows, i / count));
  return grid(count, segs, (u, v, j) => {
    const [y, rx, rz, z, x] = rings[j], a = (u - 0.5) * 2 * pi;
    const q = [x + Math.max(1e-4, rx) * Math.sin(a), y, z + Math.max(1e-4, rz) * Math.cos(a)];
    return custom ? custom(q, a, v) : q;
  });
}
function loft(p, n, m, profile, ...arg) {
  return piece(p, n, loftGeometry(profile, ...arg), m);
}
function lock(p, n, m, profile, normal = [0, 0, 1], seg = 14, sub = 5) {
  const rows = (profile.length - 1) * sub;
  const points = Array.from({ length: rows + 1 }, (_, i) => interpolate(profile, i / rows)), frames = [];
  let prev;
  for (let j = 0; j <= rows; j++) {
    const d = V(...points[Math.min(rows, j + 1)]).sub(V(...points[Math.max(0, j - 1)])).normalize();
    const a = prev ? prev.clone().addScaledVector(d, -d.dot(prev)) : d.clone().cross(V(...normal));
    if (a.lengthSq() < 1e-6) a.copy(d).cross(V(1, 0, 0));
    a.normalize();
    const b = d.clone().cross(a).normalize();
    prev = a;
    frames.push([a, b]);
  }
  const g = grid(rows, seg, (u, v, j) => {
    const q = points[j], [a, b] = frames[j], f = u * pi * 2;
    return V(...q).addScaledVector(a, Math.cos(f) * Math.max(2e-4, q[3])).addScaledVector(b, Math.sin(f) * Math.max(2e-4, q[4])).toArray();
  });
  return piece(p, n, g, m);
}
var mix = T.MathUtils.lerp;
var smooth = (a, b, x) => {
  const p = clamp((x - a) / (b - a), 0, 1);
  return p * p * (3 - 2 * p);
};

// src/face.js
import * as T2 from "three";
var expressions = {
  bored: [0.395, -14, -7e-3, -0.032, 0, 0.72],
  focus: [0.577, -3, 0.07, -0.018, 0, 1.08],
  iknow: [0.435, -9, 0.015, 0.04, 0, 1.64],
  doze: [0, -16, -5e-3, 0, 0.07, 0.18],
  yawn: [0, 0, -0.1, 0, 1, 0.24],
  deadpan: [0.44, -5, -0.015, -0.023, 0, 0.4],
  smug: [0.54, 2, 0.085, 0.83, 0.47, 2.25],
  yikes: [0.91, 9, -0.32, -0.12, 0.4, 1.8],
  doubletake: [1.05, 16, 0.03, -0.1, 0.79, -1.4],
  sideeye: [0.51, -6, 0.08, -0.1, 0, 2.8],
  wink: [0.68, 0, 0.07, 0.7, 0.37, 1.8],
  calm: [0.63, 0, 0.03, 0.52, 0, 1.34],
  sleepy: [0.43, 0, 0.015, 0.58, 0, 0.68],
  happy: [0.55, 9, 0.06, 0.95, 0.77, 0.6],
  laugh: [0.02, 18, 0.08, 1, 1, 0.4],
  surprise: [1.1, 13, 0, 0, 0.9, 0],
  worry: [0.88, 10, -0.38, -0.45, 0.12, 0.2],
  grit: [0.61, -16, 0.39, -0.68, 0, 0.29],
  angry: [0.425, -4, 0.27, -0.45, 0, 0],
  doubt: [0.64, 5, 0.08, -0.1, 0, 2],
  talk: [0.84, 8, 0.05, 0.3, 0.34, 0.8],
  blink: [0, 0, 0, 0.49, 0, 0]
};
var names = { smirk: "smug", grin: "happy", panic: "yikes", shock: "doubletake", rage: "angry", cry: "worry", shy: "sleepy" };
function skinMap(canvas, skin) {
  const g = canvas.getContext("2d"), ink2 = "#2a1e31";
  let previous = "";
  return (state = "calm", params = {}) => {
    state = names[state] || state;
    const { blink = 0, look = state === "sideeye" ? 0.93 : 0, lookY = 0, speak = 0 } = params;
    const key = [state, blink, look, lookY, speak].join();
    if (key === previous) return false;
    previous = key;
    const [lid, bh, sl, sm, mo, uneven] = expressions[names[state] || state] || expressions.calm;
    const round = (x, y, w, h, fill2, stroke, weight) => {
      g.beginPath();
      g.ellipse(x, y, w, h, 0, 0, pi * 2);
      if (fill2) {
        g.fillStyle = fill2;
        g.fill();
      }
      if (stroke) {
        g.lineWidth = weight;
        g.strokeStyle = stroke;
        g.stroke();
      }
    };
    const line = (path, color, w) => {
      g.lineWidth = w;
      g.strokeStyle = color;
      g.stroke(new Path2D(path));
    };
    const fill = (path, color) => {
      g.fillStyle = color;
      g.fill(new Path2D(path));
    };
    const halo = (x, y, w, h, col) => {
      g.save();
      g.translate(x, y);
      g.scale(w, h);
      const a = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      a.addColorStop(0, col);
      a.addColorStop(1, col.slice(0, 7) + "00");
      round(0, 0, 1, 1, a);
      g.restore();
    };
    g.setTransform(canvas.width / 1200, 0, 0, canvas.height / 1e3, canvas.width / 2, canvas.height / 2);
    g.fillStyle = skin;
    g.fillRect(-602, -502, 1204, 1004);
    g.lineCap = "round";
    g.lineJoin = "round";
    halo(0, 20, 410, 380, "#ffedc186");
    halo(0, 316, 225, 135, "#df78553d");
    const furious = state === "angry" || state === "grit", wide = state === "surprise" || state === "doubletake", asleep = state === "doze" || state === "blink";
    if (state === "grit") {
      halo(0,27,350,228,"#f04a2247");
      line("M-33 -70 Q-16 -66 -10 -54 M33 -70 Q16 -66 10 -54", "#c37656", 6);
      line("M128 249 l13 12 M-135 245 l-11 12","#a05744", 6);
    }
    for (const d of [-1, 1]) {
      halo(206 * d, 152, 109, 31, "#eb724583");
      round(207 * d, 151, 55, 10, "#e8735260");
      for (const [x, y, r] of [[190, 132, 3.1], [220, 126, 3.5], [241, 135, 2.3]]) round(x * d, y, r, r, "#be604278");
      g.save();
      g.translate(d * 151, 53);
      const open = state === "wink" && d < 0 ? 0 : clamp((lid + d * uneven * 0.014) * (1 - blink), 0, 1.1);
      if (!asleep || state === "blink") {
        g.save();
        g.translate(0, -bh - (state === "sleepy" ? d * 5 : uneven * d * 6));
        g.scale(d, 1);
        g.rotate(-sl + 0.026 * uneven * d);
        fill("M-86 -144 Q-92 -155 -76 -160 Q0 -181 77 -151 Q91 -142 79 -137 Q11 -158 -68 -136 Q-83 -132 -86 -144", "#2f2132");
        g.restore();
      } else {
        g.save();
        g.scale(d, 1);
        fill("M-87 -146 C-93 -162 -18 -182 35 -169 Q78 -163 84 -149 Q17 -159 -60 -136 Q-84 -131 -87 -146", "#33243b");
        g.restore();
      }
      if (open < 0.065) {
        line(state === "laugh" || state === "wink" ? "M-94 13 Q0 -60 95 13" : "M-99 6 Q0 64 101 6", ink2, 9);
      } else {
        const w = wide ? 126 : 121, h = wide ? 128 : 121;
        const z = h * (1 - 2 * open), gradient = furious ? -d * 0.38 : state === "doubt" ? d * 0.18 : state === "sideeye" ? -0.11 : 0.015;
        const cover = new Path2D("M-156 " + (z - gradient * 156) + " L156 " + (z + gradient * 156) + " V162 H-156Z");
        round(0, 0, w, h, "#ffca9d", ink2, 6);
        g.save();
        g.clip();
        g.save();
        g.clip(cover);
        const grad = g.createLinearGradient(0, -h, 0, h);
        grad.addColorStop(0, "#e4d9d9");
        grad.addColorStop(0.6, "#fffafa");
        grad.addColorStop(1, "#fffaf2");
        round(0, 0, w, h, grad);
        const r = wide ? 22 : state === "focus" ? 34 : 41;
        const dx = clamp(look, -1, 1) * 59 - 10 * d, dy = clamp(lookY, -1, 1) * 49 + (wide ? 0 : 15 + Math.max(0, 0.54 - open) * 66);
        g.translate(dx, dy);
        round(0, 0, r, r, "#281f34");
        round(r * 0.27, r * 0.1, r * 0.24, r * 0.24, "#fffdf5");
        g.restore();
        g.strokeStyle = ink2;
        g.lineWidth = 12;
        g.stroke(cover);
        g.restore();
        round(0, 0, w, h, null, ink2, 5.8);
      }
      g.restore();
    }
    line("M-19 151 Q-1 162 18 151", "#bd745b", 5.8);
    g.save();
    g.translate(2 + uneven * 5, 224);
    g.rotate(-uneven * 0.035);
    let opening = clamp(mo + speak, 0, 1);
    if (["bored", "iknow", "focus", "doze", "yawn"].includes(state)) {
      if (state === "yawn") {
        round(-3, 7, 53, 67, "#391e25", ink2, 9);
        round(-1, 47, 37, 19, "#df7572");
      } else if (state === "doze") {
        round(0, 3, 19, 6, "#33263c");
      } else if (state === "iknow") {
        line("M-79 2 Q-25 20 24 15 Q69 11 84 -5", ink2, 11);
        line("M77 -12 Q91 -8 92 4", "#87503b", 6);
      } else {
        line(state === "focus" ? "M-76 3 L43 0 Q57 -1 64 1" : "M-87 10 Q-66 0 -44 0 Q29 2 73 8", ink2, 12);
      }
    } else if (state === "smug" || state === "wink" || state === "yikes" || state === "grit") {
      const tense = state === "yikes" || state === "grit";
      const y = tense ? 62 : 65 + speak * 50;
      const path = tense ? "M-109 13 Q-106 -29 -12 -26 Q116 -24 118 31 Q115 54 82 44 Q4 22 -77 43 Q-113 51 -109 13Z" : "M-124 -10 Q-29 21 124 -19 Q107 " + (y - 4) + " 14 " + y + " Q-87 " + y + " -124 -10Z";
      const mouth = new Path2D(path);
      g.fillStyle = "#3a1920";
      g.fill(mouth);
      g.save();
      g.clip(mouth);
      if (tense) {
        g.fillStyle = "#fff7df";
        g.fillRect(-140, -55, 280, 122);
        line("M-116 11 Q0 -6 128 11", "#94584a", 6);
        for (const x of [-78, -26, 29, 82]) line("M" + x + " -42 l -3 100", "#daa078", 4);
      } else {
        round(11, y + 4, 75, 26, "#f37168");
        fill("M-140 -39 H132 L113 10 Q94 23 47 27 L42 15 L34 29 Q-12 41 -95 18Z", "#fff8e7");
      }
      g.restore();
      g.strokeStyle = ink2;
      g.lineWidth = 10;
      g.stroke(mouth);
      if (!tense) line("M110 -30 Q129 -29 137 -7", "#924735", 7);
    } else if (state === "doubletake") {
      g.rotate(-0.23);
      round(13, 17, 48, 57, "#381625", ink2, 8);
      round(11, 50, 32, 15, "#ed7275");
    } else if (state === "sideeye" || state === "deadpan") {
      const k = state === "sideeye" ? 1 : 0;
      line("M-76 3 Q-55 -3 -22 0 L67 " + (k ? -9 : 3), ink2, 12);
      if (k) line("M59 -19 Q65 -9 74 -5", "#874337", 7);
    } else if (opening > 0.045) {
      const r = sm === 0 ? 34 : state === "laugh" ? 132 : 80 + sm * 20, bottom = 56 + 49 * opening;
      g.scale(r / 80, Math.max(0.22, opening));
      const mouth = new Path2D("M-80 0 Q0 " + (sm * 3 - 35 * (1 - sm)) + " 80 0 C 70 " + bottom + " -56 " + bottom + " -80 0 Z");
      g.fillStyle = "#411929";
      g.fill(mouth);
      g.save();
      g.clip(mouth);
      round(10, bottom * 0.8, 64, 30, "#f47e7c");
      if (sm > 0.1) fill("M-80 -24H80V12Q0 29 -80 12Z", "#fff9ed");
      g.restore();
      g.strokeStyle = ink2;
      g.lineWidth = 8;
      g.stroke(mouth);
    } else {
      const x = sm > 0 ? 74 : 55;
      line("M " + -x + " 0 Q -5 " + sm * 78 + " " + x + " " + -uneven * 7, ink2, 10);
      if (sm > 0.25) line("M " + (x - 6) + " " + (-uneven * 7 - 7) + " q 12 3 13 15", "#884229", 5);
    }
    g.restore();
    return true;
  };
}
function sculptFace(head, options) {
  const skin = options.skin, skinMat = paint("Skin", skin, 0.83), earMat = paint("Ear_blush", "#cc7051");
  const material = paint("Expression", skin, 0.89);
  let texture, draw;
  if (typeof Path2D !== "undefined" || options.canvas) {
    const canvas = options.canvas || document.createElement("canvas");
    canvas.width = 1536;
    canvas.height = 1280;
    texture = new T2.CanvasTexture(canvas);
    texture.colorSpace = T2.SRGBColorSpace;
    texture.anisotropy = 4;
    material.color.set(16777215);
    material.map = texture;
    draw = skinMap(canvas, skin);
  }
  const mesh = loft(head, "Face", material, [
    [-0.243, 1e-3, 1e-3, 0.038],
    [-0.235, 0.058, 0.081, 0.027],
    [-0.21, 0.115, 0.133, 0.019],
    [-0.169, 0.165, 0.173, 0.012],
    [-0.116, 0.207, 0.196, 0.013],
    [-0.056, 0.227, 0.209, 6e-3],
    [0.023, 0.233, 0.216, 0],
    [0.115, 0.221, 0.201, -0.012],
    [0.181, 0.18, 0.162, -0.017],
    [0.22, 0.112, 0.108, -0.015],
    [0.238, 2e-3, 2e-3, 0]
  ], 72, 4, ([x, y, z], angle) => [x, y, z, clamp(0.5 + angle * 0.305, 0, 1), clamp(0.5 + y * 1.64, 0, 1)]);
  mesh.userData.outline = 28e-4;
  for (const d of [-1, 1]) {
    const ear = group(head, d < 0 ? "Ear_R" : "Ear_L", d * 0.225, -0.054, -0.012);
    ear.rotation.y = d * 0.28;
    oval(ear, "Pinna", skinMat, 0, 0, 0, 0.036, 0.055, 0.03);
    oval(ear, "Concha", earMat, 6e-3 * d, 0, 0.022, 0.022, 0.034, 0.013);
    pipe(ear, "Helix", skinMat, [[d * 4e-3, -0.023, 0.034], [d * 0.018, 9e-3, 0.036], [0, 0.021, 0.037], [-0.012 * d, 0.013, 0.033]], 6e-3);
  }
  return (s, params) => {
    head.userData.expression = s;
    if (draw?.(s, params)) texture.needsUpdate = true;
  };
}
function sculptHair(head) {
  const h = group(head, "NateWalker_hair");
  const base = paint("Ink_plum", "#241c2b", 0.78), mid = paint("Plum", "#302237", 0.68), top = paint("Fringe", "#38283c", 0.66), shade = paint("Shadow_lock", "#271c2d", 0.67);
  const scalp = grid(30, 84, (u, v) => {
    const a = (u - 0.5) * 2 * pi, front = Math.max(0, Math.cos(a));
    const edge = -0.15 + 0.286 * front ** 1.7 - 0.059 * Math.exp(-(((Math.abs(a) - 1.34) / 0.21) ** 2)) + 0.012 * Math.cos(a * 4);
    const b = Math.asin(clamp((edge - 0.045) / 0.24, -1, 1)) * (1 - v) + 1.5707 * v;
    const r = 1.065 - 0.145 * Math.max(0, 1 - v * 7);
    return [r * 0.241 * Math.sin(a) * Math.cos(b), 0.045 + 0.24 * Math.sin(b), r * 0.235 * Math.cos(a) * Math.cos(b) - 0.032];
  });
  piece(h, "Hair_base", scalp, base);
  for (const d of [-1, 1]) {
    const f = (key, material, ...pts) => lock(h, key, material, pts.map(([x, y, z, r, k]) => [d * x, y, z, r, k]), [d, 0, 0.22], 22, 6);
    f("Temple", shade, [0.135, 0.196, 0.03, 0.056, 0.06], [0.187, 0.165, 0.094, 0.087, 0.056], [0.214, 0.092, 0.095, 0.084, 0.046], [0.22, 0.022, 0.078, 0.048, 0.027], [0.215, -0.044, 0.072, 1e-3, 1e-3]);
    f("Side_wave", base, [0.155, 0.19, -0.017, 0.047, 0.054], [0.203, 0.142, -0.07, 0.088, 0.042], [0.226, 0.062, -0.069, 0.08, 0.027], [0.228, -0.037, -0.044, 1e-3, 1e-3]);
    f("Nape", base, [0.092, 0.161, -0.103, 0.059, 0.055], [0.162, 0.087, -0.15, 0.084, 0.032], [0.18, -0.022, -0.15, 0.076, 0.029], [0.145, -0.126, -0.155, 0.02, 0.018], [0.139, -0.145, -0.148, 1e-3, 1e-3]);
  }
  const tuft = (key, mat, ...p) => lock(h, key, mat, p, [0, 0.1, 1], 24, 7);
  tuft("Crown", shade, [0.145, 0.198, -6e-3, 0.022, 0.035], [0.077, 0.238, 0.015, 0.055, 0.072], [-0.056, 0.242, 0.035, 0.058, 0.089], [-0.139, 0.233, 0.065, 0.025, 0.06]);
  tuft("First_flick", mid, [-0.121, 0.223, 0.029, 0.02, 0.03], [-0.092, 0.266, 0.051, 0.034, 0.032], [-0.023, 0.308, 0.055, 0.033, 0.038], [0.041, 0.313, 0.066, 0.016, 0.02], [0.076, 0.306, 0.071, 1e-3, 1e-3]);
  tuft("Second_flick", mid, [0.055, 0.205, 0.055, 0.023, 0.021], [0.113, 0.278, 0.051, 0.03, 0.035], [0.154, 0.286, 0.054, 0.018, 0.02], [0.201, 0.277, 0.057, 1e-3, 1e-3]);
  tuft("Left_arc", mid, [-0.016, 0.23, 0.028, 0.035, 0.058], [-0.112, 0.228, 0.074, 0.064, 0.079], [-0.182, 0.176, 0.117, 0.06, 0.069], [-0.225, 0.097, 0.092, 0.036, 0.047], [-0.248, 0.03, 0.056, 1e-3, 1e-3]);
  tuft("Left_bang", shade, [-7e-3, 0.228, 0.098, 0.029, 0.046], [-0.075, 0.208, 0.143, 0.056, 0.062], [-0.13, 0.14, 0.164, 0.062, 0.069], [-0.179, 0.085, 0.13, 0.035, 0.051], [-0.19, 0.04, 0.131, 1e-3, 1e-3]);
  tuft("Right_arc", shade, [0.054, 0.207, 0.095, 0.037, 0.035], [0.139, 0.18, 0.135, 0.061, 0.058], [0.181, 0.098, 0.142, 0.053, 0.051], [0.202, 0.038, 0.118, 1e-3, 1e-3]);
  tuft("Center_bang", top, [0.117, 0.204, 0.105, 0.031, 0.043], [0.064, 0.203, 0.17, 0.065, 0.067], [-8e-3, 0.169, 0.207, 0.074, 0.066], [-0.06, 0.127, 0.206, 0.048, 0.039], [-0.054, 0.067, 0.21, 1e-3, 1e-3]);
  tuft("Front_peak", shade, [0.098, 0.227, 0.142, 0.018, 0.023], [0.063, 0.243, 0.188, 0.03, 0.039], [-2e-3, 0.215, 0.229, 0.029, 0.034], [-0.068, 0.177, 0.263, 1e-3, 1e-3]);
  tuft("Right_bang", mid, [0.075, 0.231, 0.137, 0.016, 0.018], [0.125, 0.194, 0.17, 0.05, 0.054], [0.137, 0.14, 0.167, 0.044, 0.046], [0.109, 0.089, 0.185, 1e-3, 1e-3]);
  tuft("Right_tip", mid, [0.071, 0.192, 0.196, 0.021, 0.023], [0.077, 0.151, 0.222, 0.036, 0.037], [0.06, 0.114, 0.233, 0.029, 0.026], [0.074, 0.065, 0.216, 1e-3, 1e-3]);
  h.traverse((o) => {
    if (o.isMesh) o.userData.outline = 165e-5;
  });
  return h;
}

// src/wardrobe.js
import * as T3 from "three";
function wardrobe(options) {
  return {
    navy: paint("Navy", "#252e49"),
    cream: paint("Tee", "#fff4d7", 0.97),
    accent: paint("Sneaker_trim", options.jacket, 0.85),
    shadow: paint("Hood_lining", options.sleeves, 0.94),
    arm: paint("Fleece", options.sleeves, 0.92),
    stitch: paint("Denim_stitch", "#dbb587"),
    white: paint("Ivory", "#fffae9"),
    denim: paint("Denim", options.jeans, 0.95),
    wash: paint("Folded_denim", "#485e80", 0.92),
    skin: paint("Hands", options.skin, 0.85),
    trim: paint("Ribbing", options.sleeves, 0.91),
    soles: paint("Rubber", "#e7d4ae", 0.78),
    soleEdge: paint("Outsole", "#bfaa8f"),
    ferrule: paint("Brushed_metal", "#864520", 0.47, { metalness: 0.37 }),
    cord: paint("Cotton_cord", "#fff1d8", 0.85)
  };
}
var fleece = [
  [0.602, 2e-3, 2e-3, 0],
  [0.61, 0.175, 0.15, 0.012],
  [0.637, 0.194, 0.16, 0.011],
  [0.668, 0.206, 0.164, 0.011],
  [0.682, 0.217, 0.171, 0.01],
  [0.7, 0.22, 0.173, 0.01],
  [0.749, 0.219, 0.17, 0.01],
  [0.85, 0.212, 0.162, 0.01],
  [0.959, 0.212, 0.151, 5e-3],
  [1.036, 0.219, 0.144, 2e-3],
  [1.082, 0.21, 0.124, 2e-3],
  [1.126, 0.156, 0.1, 1e-3],
  [1.145, 0.091, 0.08, 0],
  [1.14, 1e-3, 1e-3, 0]
];
function fold([x, y, z], a) {
  const low = Math.max(0, Math.min(1, (0.86 - y) * 6));
  const k = 1 + 0.012 * low * Math.cos(a * 11 + 0.4) + 8e-3 * Math.sin(a * 6 + 4 * y);
  return [x * k, y + low * (5e-3 * Math.sin(a * 3) + 7e-3 * Math.cos(a - 0.5)), z * k];
}
function dress(g) {
  g.userData.drape = true;
  return g;
}
function panels(b, m) {
  const profile = [
    [0.591, 0.181, 0.155, 0.012],
    [0.602, 0.2, 0.162, 0.012],
    [0.646, 0.203, 0.164, 0.011],
    [0.666, 0.202, 0.164, 0.011],
    [0.69, 0.215, 0.168, 9e-3],
    ...fleece.slice(5, -1)
  ];
  function section(v) {
    const [y, w, r, z] = interpolate(profile, v);
    const gap = 0.06 + 4e-3 * Math.cos(26 * y) - 6e-3 * Math.sin(12 * y);
    return [y, w, r, z, Math.asin(Math.min(0.93, gap / w))];
  }
  function on(u, v) {
    const [y, w, r, z, start] = section(v), a = start + u * (2 * Math.PI - 2 * start);
    return fold([w * Math.sin(a), y, z + r * Math.cos(a)], a > Math.PI ? a - 2 * Math.PI : a);
  }
  const knit = dress(piece(b, "Waistband", grid(16, 80, (u, v) => on(u, 0.237 * v)), m.trim));
  const body = dress(piece(b, "Zip_Hoodie", grid(60, 94, (u, v) => on(u, 0.237 + 0.763 * v)), m.arm));
  body.material.side = 2;
  knit.material.side = 2;
  const series = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  for (const d of [-1, 1]) {
    const u = (1 - d) / 2;
    dress(pipe(b, "Zipper_" + d, m.navy, series(78, (v) => on(u, v)), 56e-4, 10));
    dress(pipe(b, "Binding_" + d, m.cream, series(78, (v) => {
      const [x, y, z] = on(u, v);
      return [x + 6e-3 * d, y, z + 1e-3];
    }), 26e-4));
    const side = [[0.094, 0.792, 0.163], [0.111, 0.743, 0.161], [0.136, 0.705, 0.151], [0.153, 0.688, 0.136]].map(([x, y, z]) => [x * d, y, z]);
    dress(pipe(b, "Pocket_" + d, m.shadow, side, 95e-4));
    dress(pipe(b, "Pocket_fold_" + d, m.trim, side.map(([x, y, z]) => [x + 4e-3 * d, y + 4e-3, z + 1e-3]), 7e-3));
  }
  dress(pipe(b, "Waist_seam", m.cord, series(95, (u) => {
    const p = on(u, 0.179);
    p[0] *= 1.003;
    p[2] *= 1.005;
    return p;
  }), 14e-4));
  const tee = dress(loft(b, "Cream_Tee", m.cream, [
    [0.571, 0.01, 0.01, 0.01],
    [0.58, 0.162, 0.148, 0.012],
    [0.592, 0.177, 0.15, 0.013],
    [0.71, 0.194, 0.154, 0.014],
    [0.97, 0.192, 0.136, 7e-3],
    [1.066, 0.17, 0.124, 9e-3],
    [1.103, 0.13, 0.107, 4e-3],
    [1.122, 0.087, 0.089, 4e-3],
    [1.13, 0.063, 0.068, 1e-3]
  ], 56, 4));
  loft(b, "Collar", m.cream, [[1.087, 0.094, 0.115, 5e-3], [1.094, 0.1, 0.115, 6e-3], [1.11, 0.095, 0.108, 3e-3], [1.12, 0.073, 0.082, 2e-3]], 42, 3);
  const badge = group(b, "Sleeping_cat", 0, 0.907, 0.155);
  const shape = new T3.Shape();
  shape.moveTo(-0.042, 7e-3);
  shape.lineTo(-0.036, 0.039);
  shape.lineTo(-0.016, 0.026);
  shape.quadraticCurveTo(0, 0.031, 0.016, 0.026);
  shape.lineTo(0.035, 0.039);
  shape.lineTo(0.042, 6e-3);
  shape.bezierCurveTo(0.05, -0.045, -0.05, -0.045, -0.042, 7e-3);
  const cat = piece(badge, "Cat_print", new T3.ShapeGeometry(shape, 20), m.navy);
  cat.castShadow = false;
  for (const d of [-1, 1]) pipe(badge, "Cat_eye", m.cream, [[d * 0.025, 3e-3, 2e-3], [d * 0.016, -2e-3, 2e-3], [d * 9e-3, 2e-3, 2e-3]], 23e-4);
  oval(badge, "Cat_nose", m.accent, 0, -0.01, 2e-3, 48e-4, 25e-4, 1e-3);
}
function hood(b, m) {
  const fall = loft(b, "Hood_down", m.arm, [
    [0.862, 3e-3, 3e-3, -0.149],
    [0.878, 0.061, 0.033, -0.163],
    [0.925, 0.123, 0.055, -0.166],
    [0.973, 0.144, 0.071, -0.155],
    [1.04, 0.16, 0.072, -0.139],
    [1.092, 0.164, 0.08, -0.113],
    [1.142, 0.146, 0.085, -0.087],
    [1.16, 0.111, 0.071, -0.083],
    [1.151, 0.095, 0.069, -0.09],
    [1.1, 0.084, 0.053, -0.111],
    [1.046, 4e-3, 4e-3, -0.11]
  ], 64, 4, ([x, y, z], a) => [x, y + 7e-3 * Math.cos(a * 2.5) * Math.cos(a / 2), z + 5e-3 * Math.cos(a * 6 + y * 5)]);
  fall.userData.outline = 27e-4;
  pipe(b, "Back_seam", m.trim, [[0, 0.881, -0.191], [0, 0.928, -0.22], [0, 0.979, -0.229], [0, 1.037, -0.211], [0, 1.095, -0.191], [0, 1.138, -0.169]], 25e-4);
  for (const d of [-1, 1]) {
    const edge = [
      [0.071, 1.014, 0.135, 3e-3, 5e-3],
      [0.096, 1.046, 0.129, 0.039, 0.036],
      [0.125, 1.08, 0.111, 0.061, 0.049],
      [0.117, 1.124, 0.065, 0.041, 0.041],
      [0.155, 1.134, -0.018, 0.055, 0.044],
      [0.13, 1.137, -0.102, 0.047, 0.042],
      [0.095, 1.099, -0.164, 0.035, 0.033],
      [0.013, 1.075, -0.199, 6e-3, 8e-3]
    ].map(([x, y, z, r, w]) => [d * x, y, z, r, w]);
    const roll = lock(b, "Hood_fold", m.arm, edge, [0, 1, 0], 22, 6);
    roll.userData.outline = 18e-4;
    pipe(b, "Hood_rim", m.trim, [[d * 0.066, 1.051, 0.151], [d * 0.084, 1.075, 0.147], [d * 0.14, 1.121, 0.105], [d * 0.172, 1.147, 0.042]], 22e-4);
    oval(b, "Eyelet", m.ferrule, d * 0.097, 1.052, 0.17, 0.015, 0.016, 6e-3, 18);
    const yEnd = d > 0 ? 0.875 : 0.831;
    const cord = [[d * 0.097, 1.052, 0.179], [d * 0.095, 1.044, 0.183], [d * 0.099, 1.012, 0.17], [d * 0.092, 0.97, 0.161], [d * 0.089, 0.923, 0.16], [d * 0.09, yEnd, 0.161]];
    pipe(b, "Drawstring", m.cord, cord, 58e-4, 12);
    loft(b, "Cord_tip", m.navy, [[yEnd - 0.028, 1e-3], [yEnd - 0.023, 7e-3], [yEnd - 3e-3, 8e-3], [yEnd, 6e-3]].map(([y, r]) => [y, r, r, 0.161, d * 0.09]), 14, 2);
  }
}
function torso(p, m, suit) {
  m.trim.color.copy(m.accent.color);
  m.shadow.color.set("#a9511a");
  const b = group(p, "NateWalker_jacket", 0, -1.085, 0);
  loft(b, "Neck", m.skin, [[1.073, 0.052, 0.056], [1.209, 0.055, 0.06], [1.24, 0.071, 0.064]]);
  if (suit) {
    dress(loft(b, "Uniform", m.arm, [[.585,.144,.095],[.61,.184,.121],[.675,.18,.115],[.77,.158,.119],[.9,.172,.132],[1.042,.212,.123],[1.09,.20,.107],[1.13,.108,.077],[1.14,.064,.066]]));
    loft(b, "Collar", m.accent, [[1.088,.112,.092],[1.14,.091,.077],[1.155,.068,.068]]);
    return b;
  }
  panels(b, m);
  hood(b, m);
  return b;
}
function sneaker(foot, m, d) {
  const squircle = ([x, y, z]) => {
    const t = Math.min(1, Math.max(0, 1 - (y - 0.052) / 0.076));
    const k = 1 - 0.29 * t;
    return [0.076 * Math.sign(x) * (Math.abs(x) / 0.076) ** k, y, 0.051 + 0.14 * Math.sign(z - 0.051) * (Math.abs(z - 0.051) / 0.14) ** k];
  };
  const shoe = group(foot, "Sneaker", 0, -0.108, 0);
  const outsole = loft(shoe, "Outsole", m.soleEdge, [[0, 1e-3, 1e-3, 0.05], [1e-3, 0.05, 0.109, 0.05], [2e-3, 0.068, 0.13, 0.05], [0.012, 0.071, 0.135, 0.051], [0.017, 0.07, 0.135, 0.051]], 48, 3, squircle);
  outsole.userData.outline = 27e-4;
  const rubber = loft(shoe, "Foxing", m.soles, [[0.012, 0.071, 0.135, 0.051], [0.019, 0.074, 0.137, 0.051], [0.047, 0.074, 0.137, 0.051], [0.056, 0.067, 0.132, 0.051]], 48, 3, squircle);
  rubber.userData.outline = 19e-4;
  const upper = loft(shoe, "Upper", m.white, [[0.041, 0.07, 0.131, 0.051], [0.075, 0.07, 0.13, 0.046], [0.088, 0.068, 0.119, 0.044], [0.106, 0.065, 0.097, 0.035], [0.123, 0.059, 0.07, 0.021], [0.138, 0.052, 0.051, 0.01], [0.141, 4e-3, 5e-3, 7e-3]], 48, 3, squircle);
  upper.userData.outline = 18e-4;
  for (const j of [-1, 1]) pipe(shoe, "Orange_tab", m.accent, [[j * 0.067, 0.063, 8e-3], [j * 0.071, 0.065, 0.033], [j * 0.071, 0.064, 0.058]], 5e-3);
  for (let i = 0; i < 3; i++) {
    const y = 0.119 - i * 0.01, z = 0.113 + i * 0.018;
    pipe(shoe, "Lace", m.soles, [[-0.033, y - 7e-3, z - 0.014], [0, y, z], [0.033, y - 7e-3, z - 0.014]], 37e-4);
  }
  shoe.scale.set(1.24, 1, 1.24);
  return shoe;
}
function limbGeometry(isArm) {
  return loftGeometry(isArm ? [
    [-0.417, 0.017, 0.018],
    [-0.409, 0.046, 0.046],
    [-0.392, 0.056, 0.055],
    [-0.383, 0.064, 0.066],
    [-0.368, 0.072, 0.069],
    [-0.352, 0.069, 0.067],
    [-0.336, 0.074, 0.073],
    [-0.288, 0.078, 0.077],
    [-0.26, 0.077, 0.079],
    [-0.231, 0.074, 0.075],
    [-0.203, 0.081, 0.08],
    [-0.167, 0.081, 0.08],
    [-0.132, 0.088, 0.09],
    [-0.075, 0.091, 0.094],
    [-0.03, 0.092, 0.097],
    [9e-3, 0.087, 0.09],
    [0.04, 0.069, 0.079],
    [0.062, 0.04, 0.047],
    [0.071, 2e-3, 2e-3]
  ] : [
    [-0.557, 0.064, 0.072],
    [-0.532, 0.082, 0.078],
    [-0.505, 0.086, 0.081],
    [-0.482, 0.081, 0.081],
    [-0.43, 0.075, 0.078],
    [-0.398, 0.078, 0.074],
    [-0.338, 0.078, 0.079],
    [-0.304, 0.076, 0.074],
    [-0.277, 0.081, 0.078],
    [-0.251, 0.08, 0.079],
    [-0.221, 0.084, 0.084],
    [-0.147, 0.089, 0.091],
    [-0.103, 0.086, 0.09],
    [-0.074, 0.079, 0.084],
    [-0.038, 0.063, 0.071],
    [-4e-3, 0.063, 0.061],
    [0.033, 0.048, 0.041],
    [0.059, 0.019, 0.036],
    [0.06, 1e-3, 1e-3]
  ], 28, 2);
}
function cuff(lower, m, arm) {
  if (arm) {
    const end = loft(lower, "Cuff", m.trim, [[-0.222, 9e-3], [-0.22, 0.041], [-0.215, 0.049], [-0.205, 0.051], [-0.171, 0.056], [-0.163, 0.054], [-0.161, 0.03]], 40, 3);
    end.userData.outline = 18e-4;
    for (let i = 0; i < 18; i++) {
      const a = 2 * Math.PI * i / 18;
      pipe(lower, "Rib", m.trim, [[0.05 * Math.sin(a), -0.209, 0.05 * Math.cos(a)], [0.055 * Math.sin(a), -0.175, 0.055 * Math.cos(a)]], 165e-5, 5);
    }
    loft(lower, "Wrist", m.skin, [[-0.236, 0.014], [-0.225, 0.029], [-0.202, 0.029], [-0.192, 0.015]]);
  } else {
    loft(lower, "Turnup", m.wash, [[-0.298, 1e-3], [-0.295, 0.081], [-0.285, 0.092], [-0.244, 0.09], [-0.234, 0.084], [-0.233, 5e-3]]);
  }
}

// src/comedy.js
var gagSeconds = 4.4;
var geniusSeconds = 5.2;
var loop = (t, s) => (t % s + s) % s;
var beat = (x, a, b, c, d) => smooth(a, b, x) * (1 - smooth(c, d, x));
function comedy(type, t) {
  if (type === "lazy" || type === "genius" || type === "yawn") {
    const solving = type === "genius", u = loop(t, geniusSeconds), r = u / geniusSeconds * 2 * pi;
    const eyes = solving ? beat(u, 0.88, 0.975, 2.87, 3.05) : 0;
    const head = solving ? beat(u, 1.13, 1.56, 2.72, 3.38) : 0;
    const answer = solving ? beat(u, 1.44, 1.96, 2.8, 3.46) : 0;
    const flick = solving ? beat(u, 1.84, 1.98, 2.01, 2.19) : 0;
    const drift = beat(u, 0.23, 0.78, 0.82, 1.29);
    const doze = beat(u, 3.37, 3.92, 4.18, 4.91);
    const yawn = type === "yawn" ? beat(u, 0.42, 1.67, 2.46, 3.64) : 0;
    const blink = type === "yawn" ? beat(u, 0.46, 1.42, 2.59, 3.67) : beat(u, 0.42, 0.77, 0.825, 1.05) + beat(u, 3.38, 3.81, 4.26, 4.82);
    const expression = yawn > 0.2 ? "yawn" : solving && u >= 0.94 && u < 1.83 ? "focus" : solving && u >= 1.83 && u < 3.05 ? "iknow" : doze > 0.72 ? "doze" : "bored";
    return {
      slouch: true,
      answer,
      flick,
      expression,
      blink,
      lift: -0.022 + 3e-3 * Math.sin(r) - 0.012 * doze + 5e-3 * answer,
      shift: -0.047,
      spread: 0.027,
      lean: 0.058 - 0.017 * head + 0.021 * doze,
      pitch: 0.124 - 0.044 * head + 0.047 * doze - 0.094 * yawn,
      yaw: -0.028 + 0.068 * head,
      clavicle: -0.193 + 0.026 * head,
      tilt: -0.11 + 0.105 * head + 0.033 * Math.sin(r) - 0.075 * doze,
      turn: -0.071 + 0.297 * head,
      nod: 0.064 - 0.125 * head + 0.105 * drift + 0.164 * doze - 0.213 * yawn,
      look: -0.092 + 0.89 * eyes,
      lookY: 0.07 - 0.29 * eyes
    };
  }
  if (type === "shrug") {
    const u = 2 * pi * loop(t, 2.4) / 2.4, bounce = 0.5 + 0.5 * Math.sin(u);
    return {
      lift: -0.024,
      shift: -0.024,
      spread: 0.038,
      lean: 0.064,
      pitch: 0.035,
      tilt: -0.226 + 0.04 * bounce,
      turn: -0.08,
      nod: -0.08,
      clavicle: 0.24 + 0.085 * bounce,
      shrug: 0.89 + 0.11 * bounce,
      expression: "smug",
      look: -0.34
    };
  }
  if (type === "cool") {
    const u = loop(t, 2.6), hit = beat(u, 0.36, 0.53, 0.64, 0.95);
    return {
      lift: -0.024,
      shift: 0.027,
      spread: 0.03,
      lean: -0.074,
      pitch: 0.09,
      tilt: 0.24 - 0.07 * hit,
      turn: -0.08,
      nod: -0.09 + 0.18 * hit,
      clavicle: 0.09,
      thumb: 0.9 + 0.1 * hit,
      expression: hit > 0.55 ? "wink" : "smug",
      look: -0.34
    };
  }
  if (type === "reaction") {
    const u = loop(t, gagSeconds);
    const peek = beat(u, 0.61, 0.83, 0.98, 1.23);
    const glance = beat(u, 0.36, 0.435, 0.94, 1.04);
    const wind = beat(u, 1.32, 1.48, 1.49, 1.63);
    const startle = beat(u, 1.48, 1.69, 2.16, 2.61);
    const pop = beat(u, 1.52, 1.684, 1.69, 1.89);
    const open = beat(u, 1.495, 1.717, 2.21, 2.62);
    const stiff = beat(u, 2.19, 2.57, 2.89, 3.2);
    const shrug = beat(u, 2.58, 2.92, 3.51, 4.07);
    const shrugPop = beat(u, 2.68, 2.91, 2.93, 3.19);
    const hands = beat(u, 2.57, 3.015, 3.49, 4.1);
    const blink = beat(u, 1.32, 1.41, 1.45, 1.54) + beat(u, 2.39, 2.46, 2.51, 2.59) + beat(u, 3.86, 3.94, 3.96, 4.07);
    const expression = u < 0.36 ? "smug" : u < 0.99 ? "sideeye" : u < 1.49 ? "deadpan" : u < 2.28 ? "doubletake" : u < 2.53 ? "yikes" : u < 3.12 ? "deadpan" : "smug";
    return {
      lift: -0.018 - 0.034 * wind - 0.048 * startle + 0.048 * pop - 0.01 * shrug,
      shift: 0.014 + 0.022 * peek - 0.067 * startle - 0.035 * shrug,
      spread: 0.031,
      lean: -0.034 - 0.057 * peek + 0.158 * startle + 0.061 * pop + 0.097 * shrug,
      pitch: 0.05 + 0.08 * wind - 0.13 * startle - 0.061 * pop,
      yaw: 0.08 * peek + 0.106 * startle,
      turn: -0.066 + 0.328 * peek + 0.053 * wind + 0.316 * startle + 0.118 * pop - 0.11 * shrug,
      tilt: 0.046 - 0.17 * peek + 0.065 * wind - 0.22 * startle - 0.214 * shrug - 0.065 * shrugPop,
      nod: 0.06 * peek + 0.12 * wind - 0.085 * startle - 0.054 * pop - 0.054 * shrug,
      clavicle: 0.19 * startle + 0.22 * shrug + 0.09 * shrugPop,
      shrug: hands,
      alarm: open,
      stiff,
      look: -0.16 + 1.1 * glance + 0.85 * beat(u, 1.46, 1.55, 2.14, 2.34) - 0.26 * shrug,
      blink,
      expression
    };
  }
  return {};
}

// src/nate.js
var presets = ["pocket", "lazy", "genius", "yawn", "rest", "reaction", "shrug", "cool", "wave", "explain", "think", "walk", "run", "ready", "bind"];
var lookbook = { classic: ["#df751f", "#f9a134", "#405376"], campus: ["#305866", "#449e98", "#263e58"], midnight: ["#e49c32", "#2b3c56", "#344f68"] };
var down = V(0, -1, 0);
var up = V(0, 1, 0);
var Z = V(0, 0, 1);
var Q = () => new T4.Quaternion();
var quat = (x = 0, y = 0, z = 0) => Q().setFromEuler(new T4.Euler(x, y, z, "YXZ"));
var orient = (u) => Q().setFromUnitVectors(down, u.clone().normalize());
function fingerRig(p, side, m, makeBone) {
  const s = side, hand = p.name;
  const pad = loft(p, "Palm", m.skin, [[-0.086, 0.012, 0.021], [-0.077, 0.024, 0.041], [-0.052, 0.028, 0.046], [-0.024, 0.028, 0.041], [0, 0.022, 0.032], [0.013, 0.016, 0.025]], 18, 2);
  pad.userData.outline = 17e-4;
  const digits = [];
  for (let i = 0; i < 5; i++) {
    const thumb = i === 4, len = [0.07, 0.076, 0.069, 0.055, 0.059][i], r = [0.0115, 0.012, 0.0114, 0.0101, 0.014][i];
    const joints = [];
    let prev = p;
    for (let j = 0; j < 3; j++) {
      const length = len * [0.45, 0.31, 0.24][j];
      const bone = makeBone(
        prev,
        hand + "_" + ["index", "middle", "ring", "little", "thumb"][i] + "_" + (j + 1),
        j ? 0 : thumb ? -s * 0.012 : 0,
        j ? -len * (j === 1 ? 0.45 : 0.31) : thumb ? -0.027 : -0.07 + Math.max(0, i - 1) * 4e-3,
        j ? 0 : thumb ? 0.032 : 0.032 - i * 0.0215
      );
      const w = r * (1 - j * 0.05);
      loft(bone, "Phalanx", m.skin, [[-length - w * 0.73, 1e-3], [-length - w * 0.5, w * 0.75], [-length, w * 0.96], [-length * 0.45, w], [0, w], [w * 0.57, w * 0.7], [w * 0.72, 1e-3]], 10, 1);
      joints.push(bone);
      prev = bone;
    }
    digits.push(joints);
  }
  const socket = group(p, "Grip_" + (s > 0 ? "L" : "R"), -s * 0.047, -0.07, 4e-3);
  function pose(kind, amount = 1) {
    const spread = kind === "open", grip = kind === "grip" || kind === "fist";
    for (let i = 0; i < 5; i++) {
      const thumb = i === 4, ext = kind === "point" && i === 0;
      const curl = kind === "point" ? T4.MathUtils.lerp(0.29 + 0.054 * i, ext ? 0.012 : 1.16, smooth(0.31, 0.94, amount)) : spread ? 0.32 - 0.284 * amount : ext ? 0.012 : grip || kind === "point" || kind === "thumbsUp" ? kind === "grip" ? 0.94 : 1.16 : spread ? 0.035 : 0.29 + 0.054 * i;
      digits[i].forEach((b, j) => {
        if (thumb) {
          b.rotation.set(j === 0 ? kind === "thumbsUp" ? -1.86 : kind === "pocket" ? -0.23 : -0.82 : 0.22, s * (j ? 0.14 : 0.38), -s * (j === 0 ? spread ? 0.24 : 0.53 : grip ? 0.64 : 0.1), "YXZ");
        } else b.rotation.set(j ? 0 : (i - 1.5) * (spread ? 0.025 + 0.125 * amount : 0.025), 0, -s * curl * [0.74, 1.04, 0.68][j]);
      });
    }
  }
  return { socket, pose, digits };
}
function solve(chain, start, target, pole, baseRotation, endQ) {
  const { a, b, c, len1: u, len2: v } = chain;
  const delta = target.clone().sub(start), distance = delta.length();
  const dir = distance < 1e-7 ? down.clone() : delta.normalize();
  const reach = clamp(distance, Math.abs(u - v) + 1e-5, u + v - 1e-6);
  const along = (u * u + reach * reach - v * v) / (2 * reach);
  const lateral = Math.sqrt(Math.max(0, u * u - along * along));
  const normal = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (normal.lengthSq() < 1e-7) normal.crossVectors(dir, Math.abs(dir.y) < 0.9 ? up : Z);
  const elbow = start.clone().addScaledVector(dir, along).addScaledVector(normal.normalize(), lateral);
  const end = start.clone().addScaledVector(dir, reach);
  const qa = orient(elbow.clone().sub(start)), qb = orient(end.clone().sub(elbow));
  a.quaternion.copy(baseRotation).invert().multiply(qa);
  b.quaternion.copy(qa).invert().multiply(qb);
  c.quaternion.copy(qb).invert().multiply(endQ || qb);
  chain.error = distance - reach;
}
function garment(root, skeleton, chain, mat) {
  const geo = limbGeometry(chain.arm), p = geo.attributes.position, indices = [], weights = [];
  const i = skeleton.bones.indexOf(chain.a), j = skeleton.bones.indexOf(chain.b);
  for (let k = 0; k < p.count; k++) {
    const t = smooth(chain.len1 - 0.067, chain.len1 + 0.067, -p.getY(k));
    indices.push(t === 1 ? 0 : i, t === 0 ? 0 : j, 0, 0);
    weights.push(1 - t, t, 0, 0);
  }
  geo.translate(...chain.origin.toArray());
  geo.setAttribute("skinIndex", new T4.Uint16BufferAttribute(indices, 4));
  geo.setAttribute("skinWeight", new T4.Float32BufferAttribute(weights, 4));
  const mesh = place(root, new T4.SkinnedMesh(geo, mat), chain.arm ? "Sleeve" : "Trouser");
  mesh.bind(skeleton, new T4.Matrix4());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.outline = 26e-4;
  mesh.frustumCulled = false;
  return mesh;
}
function drape(root, shirt, hip, body, skeleton) {
  const low = skeleton.bones.indexOf(hip), high = skeleton.bones.indexOf(body);
  for (const name of shirt.children.filter((o) => o.userData.drape).map((o) => o.name)) {
    const old = shirt.getObjectByName(name), geo = old.geometry, p = geo.attributes.position;
    const weights = [], indices = [];
    for (let k = 0; k < p.count; k++) {
      const w = smooth(0.608, 0.763, p.getY(k));
      weights.push(1 - w, w, 0, 0);
      indices.push(w === 1 ? 0 : low, w === 0 ? 0 : high, 0, 0);
    }
    geo.setAttribute("skinIndex", new T4.Uint16BufferAttribute(indices, 4));
    geo.setAttribute("skinWeight", new T4.Float32BufferAttribute(weights, 4));
    const mesh = place(root, new T4.SkinnedMesh(geo, old.material), name);
    mesh.bind(skeleton, new T4.Matrix4());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.userData = old.userData;
    old.removeFromParent();
  }
}
function ink(root) {
  const outlines = [], materials = /* @__PURE__ */ new Map();
  root.traverse((o) => {
    if (o.userData.outline) outlines.push(o);
  });
  for (const o of outlines) {
    const radius = o.userData.outline;
    if (!materials.has(radius)) {
      const m = new T4.MeshBasicMaterial({ name: "Ink", color: "#241a28", side: T4.BackSide });
      m.onBeforeCompile = (s) => {
        s.vertexShader = s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed += normal * " + radius.toFixed(6) + ";");
      };
      m.customProgramCacheKey = () => String(radius);
      materials.set(radius, m);
    }
    const line = o.isSkinnedMesh ? new T4.SkinnedMesh(o.geometry, materials.get(radius)) : new T4.Mesh(o.geometry, materials.get(radius));
    line.name = "InkShell";
    line.frustumCulled = false;
    line.userData.isOutline = true;
    if (o.isSkinnedMesh) line.bind(o.skeleton, o.bindMatrix);
    o.add(line);
  }
}
function createNateWalker(config = {}) {
  const opt = { skin: "#fac199", jacket: lookbook.classic[0], sleeves: lookbook.classic[1], jeans: lookbook.classic[2], outline: true, ...config };
  if (config.hoodie) opt.sleeves = config.hoodie;
  if (config.sneakers) opt.jacket = config.sneakers;
  const root = new T4.Group();
  root.name = "Nate Walker";
  const m = wardrobe(opt);
  const bones = [], byName = {};
  function bone(p, n, ...xyz) {
    const b = place(p, new T4.Bone(), n, ...xyz);
    bones.push(b);
    byName[n] = b;
    return b;
  }
  const origin = bone(root, "Root"), hip = bone(origin, "Hips", 0, 0.654, 0), spine = bone(hip, "Spine", 0, 0.169, 0);
  const body = bone(spine, "Chest", 0, 0.262, 0), neck = bone(body, "Neck_base", 0, 0.09, 0), head = bone(neck, "Head", 0, 0.229, 0.017);
  head.scale.set(0.994, 0.998, 0.99);
  const face = sculptFace(head, opt);
  const hair = sculptHair(head);
  const jacket = torso(body, m, opt.suit);
  loft(hip, "Waist", m.denim, [[-0.11, 0.052, 0.064, 0.035], [-0.084, 0.121, 0.092, 0.023], [-0.036, 0.151, 0.094], [0.035, 0.15, 0.093], [0.068, 0.127, 0.084]]);
  const chains = [], arms = [], legs = [], grips = {}, palms = {};
  for (const d of [-1, 1]) {
    const side = d > 0 ? "L" : "R";
    for (const arm of [true, false]) {
      const len1 = arm ? 0.226 : 0.279, len2 = arm ? 0.217 : 0.276;
      const parent = arm ? bone(body, side + "_Clavicle", d * 0.087, 0, 0) : hip;
      const a = bone(parent, side + (arm ? "_UpperArm" : "_Thigh"), d * (arm ? 0.108 : 0.083), 0, 0);
      const b = bone(a, side + (arm ? "_ForeArm" : "_Shin"), 0, -len1, 0), c = bone(b, side + (arm ? "_Hand" : "_Foot"), 0, -len2, 0);
      const chain = { a, b, c, d, side, arm, len1, len2, origin: V(d * (arm ? 0.195 : 0.083), arm ? 1.085 : 0.654, 0) };
      cuff(b, m, arm);
      if (arm) {
        chain.hand = fingerRig(c, d, m, bone);
        grips[side] = chain.hand.socket;
        palms[side] = c;
        chain.marker = group(body, "hand");
        chain.marker.userData.side = side;
      } else {
        chain.toe = bone(c, side + "_Toe", 0, -0.078, 0.112);
        chain.shoe = sneaker(c, m, d);
      }
      chains.push(chain);
      (arm ? arms : legs).push(chain);
    }
  }
  root.updateMatrixWorld(true);
  const skeleton = new T4.Skeleton(bones);
  for (const chain of chains) garment(root, skeleton, chain, chain.arm ? m.arm : m.denim);
  drape(root, jacket, hip, body, skeleton);
  if (opt.outline) ink(root);
  const local = (node) => root.worldToLocal(node.getWorldPosition(V()));
  function pose(t = 0, o = {}) {
    const type = o.pose || "pocket", isBind = type === "bind", run = type === "run", walking = type === "walk" || run;
    const bit = comedy(type, t);
    const cycle = o.phase ?? t * (run ? 1.62 : 1.05) * 2 * pi, sin = Math.sin(cycle);
    const life = isBind ? 0 : o.life ?? 1, breath = (o.breath ?? Math.sin(t * (bit.slouch ? 4 * pi / 5.2 : 3.34))) * life;
    const lift = walking ? run ? -0.096 + 0.023 * Math.cos(cycle * 2 + pi * 0.3) : -0.036 + 0.016 * Math.cos(cycle * 2 + pi * 0.8) : type === "ready" ? -0.025 : isBind ? 9e-3 : type === "pocket" ? 7e-3 : 0;
    hip.position.set(walking ? 0.016 * Math.cos(cycle) : bit.shift ?? 0, 0.654 + lift + (o.lift || 0) + (bit.lift ?? 0), 0);
    hip.rotation.set(0, walking ? sin * 0.06 : 0, 0);
    spine.rotation.set((o.pitch ?? 0) + (bit.pitch ?? 0) + (run ? 0.21 : 0) + breath * 7e-3, (o.yaw ?? 0) + (bit.yaw ?? 0) - (walking ? sin * 0.145 : 0), (o.lean ?? 0) + (bit.lean ?? 0), "YXZ");
    body.rotation.set(8e-3 * breath, 0, 0);
    for (const a of arms) a.a.parent.rotation.z = a.d * (type === "pocket" ? -0.207 : bit.clavicle ?? 0);
    neck.rotation.set(0, 0, 0);
    head.rotation.set((o.nod ?? 0) + (bit.nod ?? 0) + 0.014 * breath + (type === "think" ? 0.085 : 0), (o.turn ?? 0) + (bit.turn ?? 0) + (type === "think" ? -0.18 : 0), (o.tilt ?? 0) + (bit.tilt ?? 0) + (type === "wave" ? -0.078 : type === "think" ? 0.105 : 0), "YXZ");
    const phase = (t + 1.77) % 4.09, blink = o.blink ?? bit.blink ?? life * clamp(1 - Math.abs(phase - 0.156) / 0.082, 0, 1);
    face(o.expression ?? bit.expression ?? (type === "pocket" ? "sleepy" : type === "wave" ? "happy" : type === "think" ? "doubt" : "calm"), { look: bit.look, lookY: bit.lookY, ...o, blink });
    if (walking) {
      let maxHip = hip.position.y;
      for (let i = 0; i < 2; i++) {
        const p = ((cycle / (2 * pi) + i * 0.5) % 1 + 1) % 1, s = run ? 0.35 : 0.58, l = run ? 0.298 : 0.188;
        const r = clamp((p - s) / (1 - s), 0, 1);
        const z = p <= s ? (1 - 2 * p / s) * l : (2 * smooth(0, 1, r) - 1) * l;
        maxHip = Math.min(maxHip, 0.108 + Math.sin(pi * r) * (run ? 0.195 : 0.089) + Math.sqrt(0.553 ** 2 - (Math.abs(z) + 6e-3) ** 2 - 0.05 ** 2));
      }
      hip.position.y = maxHip;
    }
    if (isBind) {
      for (const c of chains) {
        c.a.quaternion.identity();
        c.b.quaternion.identity();
        c.c.quaternion.identity();
        if (c.arm) c.hand.pose("relax");
      }
    } else {
      const inverse = root.getWorldQuaternion(Q()).invert();
      const orientation = (node) => inverse.clone().multiply(node.getWorldQuaternion(Q()));
      const pelvis = orientation(hip);
      for (const l of legs) {
        const d = l.d;
        const phaseStep = cycle + (d < 0 ? pi : 0);
        const q = (phaseStep / (2 * pi) % 1 + 1) % 1;
        const support = run ? 0.35 : 0.58, len = run ? 0.298 : 0.188;
        const fraction = clamp((q - support) / (1 - support), 0, 1);
        const flying = walking ? Math.sin(pi * fraction) : 0;
        const step = walking ? (q < support ? 1 - 2 * q / support : -1 + 2 * smooth(0, 1, fraction)) * len : 0;
        const extra = type === "ready" ? 0.092 : bit.spread ?? 0;
        const z0 = walking ? step : type === "pocket" ? 0 : d * (0.023 + extra);
        const target = V(d * (type === "pocket" ? 0.1 : 0.114 + extra), 0.108 + flying * (run ? 0.195 : 0.089), z0);
        if (o.feet?.[l.side]) target.fromArray(o.feet[l.side]);
        const start = local(l.a);
        solve(l, start, target, V(d * 0.12, 0, 1), pelvis, quat(0.28 * flying * (1 - fraction * 2), d * 0.12, 0));
      }
      for (const a of arms) {
        const { d, side } = a, start = local(a.a);
        let target = V(0.269 * d, 0.677, 0.061 + breath * 9e-3), palm = quat(-0.14, d * 0.09, d * 0.085), kind = "relax", pole = V(d * 0.5, -0.88, -0.74);
        if (walking) {
          const swing = -Math.cos(cycle) * d;
          target.set(d * 0.267, 0.684 + (run ? 0.26 : 0.068) * Math.max(0, swing) + 0.044 * swing * swing, (run ? 0.195 : 0.064) + (run ? 0.224 : 0.186) * swing);
          kind = run ? "grip" : "relax";
          palm = quat(-0.26 - (run ? 0.94 : 0.38) * swing, 0, 0);
        }
        if (type === "wave" && d === 1) {
          target.set(0.485 + 0.029 * Math.sin(6 * t), 1.325, 0.15);
          palm = quat(0, -pi / 2, pi).premultiply(quat(0, 0, -0.17 + Math.sin(6 * t) * 0.31));
          kind = "open";
          pole.set(0.7, -1, -0.32);
        }
        if (type === "wave" && d !== 1) {
          target.z += 0.013;
          target.y += 5e-3;
        }
        if (type === "think" && d === -1) {
          target.set(-0.099, 1.105, 0.231);
          palm = quat(-2.68, 0.18, 0.37);
          kind = "point";
        }
        if (type === "explain") {
          if (d === 1) {
            target.set(0.396, 1.117, 0.293);
            palm = quat(-2.72, -0.34, 0.34);
            kind = "point";
          } else {
            target.set(-0.389, 0.952, 0.299);
            palm = quat(-1.75, -0.62, 1.28);
            kind = "open";
          }
        }
        if (type === "rest") {
          target.x += d * 6e-3;
          target.z += d * 0.028;
          target.y += 9e-3 * d;
        }
        if (type === "ready") {
          target.set(d * 0.26, 0.993, 0.329);
          palm = quat(-2.16, -d * 0.31, 0);
          kind = "fist";
        }
        let handBlend = 1;
        if (bit.expression) {
          target.set(0.29 * d + (bit.shift ?? 0) * 0.38, 0.686 + (bit.lift ?? 0) + 4e-3 * d, 0.106 + breath * 6e-3);
          target.y += start.y - (1.085 + (bit.lift ?? 0));
          const change = (amount, x, y, z, rotation, style, axis) => {
            if (!amount) return;
            target.lerp(V(x, y, z), amount);
            palm.slerp(rotation, amount);
            pole.lerp(axis, amount);
            if (amount > 0.035) {
              kind = style;
              handBlend = amount;
            }
          };
          change(bit.stiff, d * 0.343, 0.809, 0.24, quat(-1.24, -d * 0.34, d * 0.15), "relax", V(d * 0.48, -1, -0.2));
          change(bit.alarm, d * 0.397 - 0.051, 1.115 + 0.063 * d, 0.244, quat(0, -d * pi / 2, pi).premultiply(quat(0, 0, -d * 0.41)), "open", V(0.85 * d, -1, 0.22));
          const outward = quat(0, -d * 0.47, d * 1.784).multiply(quat(0, pi, 0));
          change(bit.shrug, d * 0.469 - 0.018, 1.116 + 0.035 * d, 0.191, outward, "open", V(0.11 * d, -1, -0.22));
          if (bit.slouch) {
            target.copy(start).add(V(d * 0.082, -0.411, d > 0 ? 0.084 : 0.086));
            palm = quat(0.018, d * 0.24, -d * 0.021);
            pole.set(d * 0.67, -0.64, -0.84);
            if (d === 1) change(
              bit.answer,
              0.387 + 8e-3 * bit.flick,
              1.001 + 0.018 * bit.flick,
              0.242,
              quat(-0.05, -0.37, 2.44 + 0.099 * bit.flick),
              "point",
              V(0.19, -1, -0.22)
            );
          }
          if (bit.thumb) {
            if (d === 1) change(bit.thumb, 0.344, 1.06, 0.308, quat(-1.51, -0.92, 0), "thumbsUp", V(0.83, -1, -0.21));
            else change(bit.thumb, -0.237, 0.79, 0.119, quat(-0.53, 0.3, 0.39), "relax", V(-1, 0, -0.32));
          }
        }
        if (type === "pocket") {
          if (d === 1) {
            target.set(0.173, 0.747, 0.142);
            pole.set(1, -0.17, -0.39);
            palm = quat(0.65, -0.615, -0.92);
            kind = "pocket";
          } else {
            target.set(-0.253, 0.64, 0.06);
            pole.set(-0.7, -0.64, -0.89);
            palm = quat(0.05, -0.23, -0.058);
          }
        }
        const custom = o.hands?.[side];
        if (custom) {
          if (custom.target) target.fromArray(custom.target);
          if (custom.pole) pole.fromArray(custom.pole);
          if (custom.rotation) palm = quat(...custom.rotation);
          if (custom.kind) kind = custom.kind;
        }
        solve(a, start, target, pole, orientation(a.a.parent), palm);
        a.hand.pose(kind, handBlend);
      }
    }
    root.updateMatrixWorld(true);
    for (const a of arms) {
      const palm = a.c.localToWorld(V(0, -0.052, 0));
      a.marker.position.copy(body.worldToLocal(palm));
    }
    root.updateMatrixWorld(true);
    skeleton.update();
    return root;
  }
  function colorway(name) {
    if (!lookbook[name]) throw Error("Unknown outfit " + name);
    for (const [i, mat] of [m.accent, m.arm, m.denim].entries()) mat.color.set(lookbook[name][i]);
    m.trim.color.copy(m.accent.color);
    m.shadow.color.set(name === "classic" ? "#a9511a" : name === "campus" ? "#214d53" : "#101d2e");
  }
  function dispose() {
    const all = /* @__PURE__ */ new Set([skeleton]);
    root.traverse((o) => {
      for (const ref of [o.geometry, o.material, o.material?.map]) if (ref) all.add(ref);
    });
    all.forEach((o) => o.dispose?.());
    root.removeFromParent();
  }
  pose(0);
  return { root, pose, body, head, hair, jacket, hip, spine, arms, legs, feet: legs.map((l) => l.c), grips, palms, skeleton, bones: byName, materials: m, colorway, dispose };
}

// src/episode.js
function mountNateWalker(cast, { worldScale = 2.05, ...design } = {}) {
  const a = createNateWalker(design);
  cast.add(a.root);
  function act(t, x, z, expression, o = {}) {
    const { y = 0, heading = 0, scale = 1, visible = true, ...pose } = o;
    a.root.visible = visible;
    a.root.position.set(x, y, z);
    a.root.rotation.y = heading;
    a.root.scale.setScalar(worldScale * scale);
    a.pose(t, { ...pose, expression });
    return a.body;
  }
  act(0, 0, 0);
  return Object.assign(act, a);
}
function nateProbes(name, a) {
  const parts = [];
  function point(node, label, r, y = 0, z = 0, x = 0) {
    parts.push([node, label, r, new Vector32(x, y, z)]);
  }
  point(a.head, "head", 0.229, 0, 4e-3);
  point(a.head, "hair", 0.137, 0.19, 0.044);
  for (const d of [-1, 1]) point(a.head, "hair", 0.085, 0.175, 0.095, d * 0.15);
  point(a.head, "hair", 0.117, 0.192, -0.046);
  for (const d of [-1, 1]) point(a.body, "hood", 0.104, -0.06, -0.133, d * 0.059);
  for (const y of [-0.322, -0.17, -0.055]) point(a.body, "hoodie", 0.189, y);
  for (const chain of [...a.arms, ...a.legs]) {
    for (let k = 0; k < 5; k++) {
      point(chain.a, chain.arm ? "sleeve" : "thigh", chain.arm ? 0.093 : 0.085, -chain.len1 * k / 4);
      point(chain.b, chain.arm ? "forearm" : "shin", chain.arm ? 0.076 : 0.072, -chain.len2 * k / 4);
    }
    if (chain.arm) {
      point(chain.c, "palm", 0.049, -0.053);
      for (const f of chain.hand.digits) point(f[2], "finger", 0.015, -0.012);
    } else for (const z of [-0.025, 0.055, 0.12]) point(chain.c, "shoe", 0.067, -0.041, z);
  }
  return { name, root: a.root, parts };
}
export {
  createNateWalker,
  expressions,
  gagSeconds,
  geniusSeconds,
  lookbook,
  mountNateWalker,
  nateProbes,
  presets
};
