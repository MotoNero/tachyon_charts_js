// The data of the large examples, computed away from the page: hills, bodies, fields and point clouds of millions of
// values take up to seconds, which on the main thread would freeze the showroom. The example worker runs these
// functions; they use no DOM, so they run in a worker as well as in a test.
import { Point3D } from '@tachyon-charts/3d';
import { Colormap, SeededRandom } from '@tachyon-charts/core';

/** Points with a color each, as a point cloud takes them. */
export interface LandscapeArrays {
  readonly x: Float64Array;
  readonly y: Float64Array;
  readonly z: Float64Array;
  readonly colors: Uint8Array;
}

/**
 * The points of a scanned landscape: hills and ripples over -1 to 1, colored by height. A fixed number of parts with a
 * random generator each, so that the points are those of the .NET version.
 */
export function landscapeArrays(count: number, report: (share: number) => void = () => undefined): LandscapeArrays {
  const x = new Float64Array(count);
  const y = new Float64Array(count);
  const z = new Float64Array(count);
  const colors = new Uint8Array(count * 4);
  const viridis = Colormap.builtIn('viridis');
  const parts = 32;
  for (let part = 0; part < parts; part++) {
    const random = new SeededRandom(part);
    const end = Math.trunc((count * (part + 1)) / parts);
    for (let i = Math.trunc((count * part) / parts); i < end; i++) {
      const a = random.nextDouble() * 2 - 1;
      const b = random.nextDouble() * 2 - 1;
      const height =
        0.45 * Math.sin(a * 4) * Math.cos(b * 3) + 0.15 * Math.sin((a + b) * 11) + 0.02 * random.nextDouble();
      x[i] = a;
      y[i] = b;
      z[i] = height;
      const color = viridis.sample((height + 0.65) / 1.3);
      colors[i * 4] = color.r;
      colors[i * 4 + 1] = color.g;
      colors[i * 4 + 2] = color.b;
      colors[i * 4 + 3] = color.a;
    }
    report((part + 1) / parts);
  }
  return { x, y, z, colors };
}

/** The landscape as the bytes of a LAS file of format 2 with colors of 16 bits, as a scanner writes it: millimeters from an origin. */
export function landscapeLasBytes(count: number): Uint8Array<ArrayBuffer> {
  const points = landscapeArrays(count);
  const record = 26;
  const offset = 227;
  const bytes = new Uint8Array(offset + count * record);
  const view = new DataView(bytes.buffer);
  bytes.set([76, 65, 83, 70], 0);
  view.setUint8(24, 1);
  view.setUint8(25, 2);
  view.setUint16(94, offset, true);
  view.setUint32(96, offset, true);
  view.setUint8(104, 2);
  view.setUint16(105, record, true);
  view.setUint32(107, count, true);
  for (let i = 0; i < 3; i++) {
    view.setFloat64(131 + i * 8, 0.001, true);
    view.setFloat64(155 + i * 8, 0, true);
  }
  const colors = points.colors;
  for (let i = 0; i < count; i++) {
    const at = offset + i * record;
    view.setInt32(at, Math.round((points.x[i] as number) * 1000), true);
    view.setInt32(at + 4, Math.round((points.y[i] as number) * 1000), true);
    view.setInt32(at + 8, Math.round((points.z[i] as number) * 1000), true);
    view.setUint16(at + 20, (colors[i * 4] as number) * 257, true);
    view.setUint16(at + 22, (colors[i * 4 + 1] as number) * 257, true);
    view.setUint16(at + 24, (colors[i * 4 + 2] as number) * 257, true);
  }
  return bytes;
}

// A body with a shell, a rippled inside and two bright spots, from 0 to 1.
function bodyAt(a: number, b: number, c: number): number {
  const radius = Math.sqrt(a * a + b * b * 1.5 + c * c * 1.2);
  const shell = Math.exp(-Math.pow((radius - 0.8) / 0.05, 2));
  const inside = radius < 0.8 ? 0.25 + 0.08 * Math.sin(a * 9) * Math.sin(b * 8) * Math.sin(c * 7) : 0;
  const spot = Math.exp(-((a - 0.3) * (a - 0.3) + (b + 0.2) * (b + 0.2) + (c - 0.1) * (c - 0.1)) / 0.02);
  const second = 0.95 * Math.exp(-((a + 0.35) * (a + 0.35) + (b - 0.15) * (b - 0.15) + (c + 0.25) * (c + 0.25)) / 0.01);
  return Math.min(Math.max(Math.max(Math.max(shell * 0.75, inside), Math.max(spot, second)), 0), 1);
}

/** The values of a body on a raster of a side, as 16-bit values like a scanner stores them. */
export function bodyValues(side: number): Uint16Array<ArrayBuffer> {
  const values = new Uint16Array(side * side * side);
  for (let z = 0; z < side; z++) {
    for (let y = 0; y < side; y++) {
      for (let x = 0; x < side; x++) {
        const a = (2 * x) / (side - 1) - 1;
        const b = (2 * y) / (side - 1) - 1;
        const c = (2 * z) / (side - 1) - 1;
        values[z * side * side + y * side + x] = Math.trunc(bodyAt(a, b, c) * 60_000);
      }
    }
  }
  return values;
}

/** The heights of a field over 0 to 6 on a square raster: hills and a bump, row by row. */
export function fieldValues(side: number): Float32Array<ArrayBuffer> {
  const values = new Float32Array(side * side);
  for (let row = 0; row < side; row++) {
    const y = (row * 6) / side;
    for (let column = 0; column < side; column++) {
      const x = (column * 6) / side;
      values[row * side + column] =
        Math.sin(x) * Math.cos(y * 1.3) + 0.6 * Math.exp(-((x - 2) * (x - 2) + (y - 4) * (y - 4)));
    }
  }
  return values;
}

/** Points of four clusters with a bell-shaped spread each, x and y side by side. */
export function clusterPoints(count: number): { x: Float64Array<ArrayBuffer>; y: Float64Array<ArrayBuffer> } {
  const clusters = [
    [3, 3, 0.9],
    [7, 6.5, 0.6],
    [2.5, 7.5, 0.35],
    [5, 5, 2.2],
  ] as const;
  const random = new SeededRandom(1);
  const bell = (): number => {
    let sum = -6;
    for (let i = 0; i < 12; i++) {
      sum += random.nextDouble();
    }
    return sum;
  };
  const x = new Float64Array(count);
  const y = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    const [cx, cy, spread] = clusters[random.nextInt(4)] as readonly [number, number, number];
    x[i] = cx + bell() * spread;
    y[i] = cy + bell() * spread;
  }
  return { x, y };
}

/** The labels of the synthetic head: a focus and a cavity, each an ellipsoid in shares of the volume. */
export function headLabelValues(width: number, height: number, depth: number): Uint16Array<ArrayBuffer> {
  const labels = new Uint16Array(width * height * depth);
  for (let z = 0; z < depth; z++) {
    const nz = z / (depth - 1);
    for (let y = 0; y < height; y++) {
      const ny = y / (height - 1);
      for (let x = 0; x < width; x++) {
        const nx = x / (width - 1);
        const focus = ((nx - 0.32) / 0.11) ** 2 + ((ny - 0.46) / 0.14) ** 2 + ((nz - 0.52) / 0.16) ** 2 < 1;
        const cavity = ((nx - 0.56) / 0.12) ** 2 + ((ny - 0.5) / 0.19) ** 2 + ((nz - 0.5) / 0.28) ** 2 < 1;
        const outside = cavity ? 2 : 0;
        labels[(z * height + y) * width + x] = focus ? 1 : outside;
      }
    }
  }
  return labels;
}

// A knot that winds three times around and twice through a ring.
function knot(t: number): Point3D {
  const radius = 2 + Math.cos(3 * t);
  return new Point3D(radius * Math.cos(2 * t), radius * Math.sin(2 * t), Math.sin(3 * t));
}

function knotTangent(t: number): Point3D {
  return knot(t + 1e-4)
    .minus(knot(t - 1e-4))
    .normalized();
}

/** The corners of a knot as x, y and z after each other, and its triangles. */
export interface KnotArrays {
  readonly positions: Float64Array<ArrayBuffer>;
  readonly triangles: Uint32Array<ArrayBuffer>;
}

/**
 * The points and triangles of a smooth knot of tube, about a million triangles at the defaults, from points shared by
 * the triangles around them. Built with the same steps as always, so that the knot of the pictures stays the same.
 */
export function knotArrays(along = 4000, around = 125): KnotArrays {
  // Carry a frame along so that the tube does not twist, then spread the turn it has after one round over the whole
  // way, so that the end meets the start without a seam.
  const frames = new Array<Point3D>(along + 1);
  const firstTangent = knot(1e-3).minus(knot(0)).normalized();
  frames[0] = Point3D.cross(firstTangent, new Point3D(0, 0, 1)).normalized();
  for (let i = 1; i <= along; i++) {
    const tangent = knotTangent((2 * Math.PI * i) / along);
    const previous = frames[i - 1] as Point3D;
    frames[i] = previous.minus(tangent.times(Point3D.dot(previous, tangent))).normalized();
  }
  const start = knotTangent(0);
  const first = frames[0];
  const last = frames[along] as Point3D;
  const turn = Math.atan2(Point3D.dot(Point3D.cross(first, last), start), Point3D.dot(first, last));
  const positions = new Array<Point3D>(along * around);
  for (let i = 0; i < along; i++) {
    const t = (2 * Math.PI * i) / along;
    const middle = knot(t);
    const tangent = knotTangent(t);
    const frame = frames[i] as Point3D;
    const side = Point3D.cross(tangent, frame);
    for (let j = 0; j < around; j++) {
      const angle = (2 * Math.PI * j) / around - (turn * i) / along;
      positions[i * around + j] = middle.plus(
        frame
          .times(Math.cos(angle))
          .plus(side.times(Math.sin(angle)))
          .times(0.42),
      );
    }
  }
  const triangles = new Uint32Array(along * around * 6);
  let at = 0;
  for (let i = 0; i < along; i++) {
    for (let j = 0; j < around; j++) {
      const a = i * around + j;
      const b = i * around + ((j + 1) % around);
      const c = ((i + 1) % along) * around + ((j + 1) % around);
      const d = ((i + 1) % along) * around + j;
      triangles[at++] = a;
      triangles[at++] = b;
      triangles[at++] = c;
      triangles[at++] = a;
      triangles[at++] = c;
      triangles[at++] = d;
    }
  }
  const flat = new Float64Array(positions.length * 3);
  positions.forEach((point, i) => {
    flat[i * 3] = point.x;
    flat[i * 3 + 1] = point.y;
    flat[i * 3 + 2] = point.z;
  });
  return { positions: flat, triangles };
}

/** The generators the example worker runs, by name. */
export const exampleGenerators = {
  landscape: (count: number) => landscapeArrays(count),
  landscapeLas: landscapeLasBytes,
  body: bodyValues,
  field: fieldValues,
  clusters: clusterPoints,
  headLabels: headLabelValues,
  knot: knotArrays,
};

/** The name of a generator of the example worker. */
export type ExampleKind = keyof typeof exampleGenerators;
