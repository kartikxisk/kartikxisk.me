// Bakes a small slice of Delhi around Connaught Place for the home page hero.
//
//   node scripts/bake-city.mjs /path/to/delhiverse
//
// Reads the Delhiverse tiles (formats: delhiverse/docs/ARCHITECTURE.md, section 3) and
// writes public/city/delhi.bin, a raw-deflate file read by components/city/engine.ts.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { deflateRawSync, constants } from "node:zlib";
import { createRequire } from "node:module";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "../delhiverse");
const { lonLatToWorld, worldToTile } = await import(path.join(root, "src/core/geo.js"));
const require = createRequire(path.join(root, "package.json"));
const earcutModule = await import(require.resolve("earcut"));
const earcut = earcutModule.default ?? earcutModule;

const [CX, CZ] = lonLatToWorld(77.219, 28.6315); // Connaught Place
const UNIT = 0.25; // metres per stored coordinate step
const SOUTH = 6500;

/** How much detail survives at a distance from the centre. */
const keepBuilding = (dx, dz, area, height) => {
  const d = Math.hypot(dx, dz);
  if (dz < -2200 || d > SOUTH) return false;
  if (d < 1700) return area > 30;
  if (d < 2800) return area > 140 || height > 14;
  if (d < 4200) return area > 420 || height > 18;
  return area > 900 || height > 24;
};

const ringArea = (r) => {
  let a = 0;
  for (let i = 0, n = r.length; i < n; i++) {
    const [x1, z1] = r[i];
    const [x2, z2] = r[(i + 1) % n];
    a += x1 * z2 - x2 * z1;
  }
  return a / 2;
};

/** Drop vertices that sit closer than `tol` metres to the line between their neighbours. */
const simplify = (ring, tol) => {
  let out = ring;
  for (let pass = 0; pass < 3; pass++) {
    const next = out.filter((p, i) => {
      const a = out[(i - 1 + out.length) % out.length];
      const b = out[(i + 1) % out.length];
      if (pass % 2 === i % 2) return true;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / len > tol;
    });
    if (next.length < 4) return out;
    out = next;
  }
  return out;
};

const buildings = [];
const readBuildings = (zoom) => {
  const [tx0, ty0] = worldToTile(CX - SOUTH, CZ - 2400, zoom).map(Math.floor);
  const [tx1, ty1] = worldToTile(CX + SOUTH, CZ + SOUTH, zoom).map(Math.floor);
  for (let x = tx0; x <= tx1; x++)
    for (let y = ty0; y <= ty1; y++) {
      const file = path.join(root, `public/data/b/${zoom}/${x}/${y}.bin`);
      if (!existsSync(file)) continue;
      const b = readFileSync(file);
      const n = b.readUInt32LE(4);
      const nRings = b.readUInt32LE(8);
      const ox = b.readFloatLE(16);
      const oz = b.readFloatLE(20);
      const unit = b.readFloatLE(24);
      const ringAt = 32 + n * 8;
      let ring = 0;
      let v = ringAt + nRings * 2;
      for (let i = 0; i < n; i++) {
        const at = 32 + i * 8;
        const height = b.readUInt16LE(at) / 10;
        const rings = [];
        for (let k = 0, m = b.readUInt8(at + 4); k < m; k++) {
          const count = b.readUInt16LE(ringAt + ring++ * 2);
          const pts = [];
          for (let j = 0; j < count; j++, v += 4) pts.push([ox + b.readInt16LE(v) * unit - CX, oz + b.readInt16LE(v + 2) * unit - CZ]);
          rings.push(pts);
        }
        if (!rings[0] || rings[0].length < 3) continue;
        const area = Math.abs(ringArea(rings[0]));
        const cx = rings[0].reduce((s, p) => s + p[0], 0) / rings[0].length;
        const cz = rings[0].reduce((s, p) => s + p[1], 0) / rings[0].length;
        if (!keepBuilding(cx, cz, area, height)) continue;
        const d = Math.hypot(cx, cz);
        const tol = d < 1700 ? 0.7 : d < 3000 ? 1.6 : 3;
        const kept = rings.filter((r, k) => k === 0 || (Math.abs(ringArea(r)) > 60 && d < 2500)).map((r) => simplify(r, tol));
        buildings.push({ height: Math.max(3, height), rings: kept, cx, cz, area });
      }
    }
};
readBuildings(13);
readBuildings(15);
buildings.sort((a, b) => Math.hypot(a.cx, a.cz) - Math.hypot(b.cx, b.cz));

// Roads: kinds 0-5 of layer 0, see delhiverse/src/core/formats.js
const WIDTH = [18, 14, 12, 9, 7, 4.5];
const roads = [];
const seen = new Set();
{
  const [tx0, ty0] = worldToTile(CX - SOUTH, CZ - 2400, 13).map(Math.floor);
  const [tx1, ty1] = worldToTile(CX + SOUTH, CZ + SOUTH, 13).map(Math.floor);
  for (let x = tx0; x <= tx1; x++)
    for (let y = ty0; y <= ty1; y++) {
      const file = path.join(root, `public/data/v/13/${x}/${y}.bin`);
      if (!existsSync(file)) continue;
      const b = readFileSync(file);
      const nF = b.readUInt32LE(4);
      const nP = b.readUInt32LE(8);
      let part = 0;
      let c = 32 + nF * 12 + nP * 4;
      for (let i = 0; i < nF; i++) {
        const at = 32 + i * 12;
        const layer = b.readUInt8(at);
        const kind = b.readUInt8(at + 1);
        const flags = b.readUInt8(at + 2);
        const stride = flags & 16 ? 12 : 8;
        for (let k = 0, m = b.readUInt16LE(at + 4); k < m; k++) {
          const count = b.readUInt32LE(32 + nF * 12 + part++ * 4);
          if (layer === 0 && kind <= 5 && !(flags & 2)) {
            const pts = [];
            for (let j = 0; j < count; j++) pts.push([b.readFloatLE(c + j * stride) - CX, b.readFloatLE(c + j * stride + 4) - CZ]);
            const key = `${count}:${pts[0]}:${pts[count - 1]}`;
            if (!seen.has(key)) {
              seen.add(key);
              roads.push({ kind, pts });
            }
          }
          c += count * stride;
        }
      }
    }
}
const roadSegments = [];
for (const { kind, pts } of roads) {
  const limit = kind <= 2 ? SOUTH : kind <= 4 ? 3800 : 1700;
  let last = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i];
    if (i < pts.length - 1 && Math.hypot(p[0] - last[0], p[1] - last[1]) < (kind <= 2 ? 14 : 10)) continue;
    const mx = (p[0] + last[0]) / 2;
    const mz = (p[1] + last[1]) / 2;
    if (Math.hypot(mx, mz) < limit && mz > -2200) roadSegments.push([last[0], last[1], p[0], p[1], WIDTH[kind]]);
    last = p;
  }
}

// Structure of arrays, so each stream compresses well. All little-endian int16/uint16.
const q = (v) => Math.max(-32767, Math.min(32767, Math.round(v / UNIT)));
const heights = [], ringCounts = [], ringLengths = [], coords = [], triCounts = [], tris = [];
for (const b of buildings) {
  heights.push(Math.round(b.height * 10));
  ringCounts.push(b.rings.length);
  const flat = [];
  const holes = [];
  let px = 0, pz = 0;
  b.rings.forEach((r, k) => {
    if (k) holes.push(flat.length / 2);
    ringLengths.push(r.length);
    for (const [x, z] of r) {
      const X = q(x), Z = q(z);
      coords.push((X - px) << 16 >> 16, (Z - pz) << 16 >> 16);
      px = X; pz = Z;
      flat.push(X, Z);
    }
  });
  const t = earcut(flat, holes);
  triCounts.push(t.length / 3);
  tris.push(...t);
}
const segs = roadSegments.flatMap(([a, b, c, d, w]) => [q(a), q(b), q(c), q(d), Math.round(w * 10)]);
const streams = [heights, ringCounts, ringLengths, coords, triCounts, tris, segs];
const head = new Uint32Array(streams.map((s) => s.length));
const body = Buffer.concat([Buffer.from(head.buffer), ...streams.map((s) => Buffer.from(Int16Array.from(s).buffer))]);
const packed = deflateRawSync(body, { level: constants.Z_BEST_COMPRESSION });
writeFileSync(new URL("../public/city/delhi.bin", import.meta.url), packed);

console.log({ buildings: buildings.length, vertices: coords.length / 2, triangles: tris.length / 3, roads: roadSegments.length, rawKB: body.length >> 10, packedKB: packed.length >> 10 });
console.log("tall buildings near the centre:");
for (const b of buildings.filter((b) => b.height > 45 && Math.hypot(b.cx, b.cz) < 2600).sort((a, b) => b.height - a.height).slice(0, 24))
  console.log(Math.round(b.cx), Math.round(b.cz), `${Math.round(b.height)}m`, `${Math.round(b.area)}m2`);
