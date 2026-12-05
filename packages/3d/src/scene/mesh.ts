// Surfaces from triangles with a color per corner, as Mesh3D, Vertex3D and ColorScale3D of the .NET version.
import type { Colormap, DoubleRange, Rgba8 } from '@tachyon-charts/core';
import { Point3D } from './matrix';
import type { Material3D } from './surface';

/** A corner of a mesh: its place in units of the axes and its color. */
export interface Vertex3D {
  /** The place. */
  readonly position: Point3D;
  /** The color. */
  readonly color: Rgba8;
}

/** The scale of colors a mesh shows beside the box, with the values of its ends. */
export interface ColorScale3D {
  /** The colors from the lowest to the highest value. */
  readonly colormap: Colormap;
  /** The values of the ends. */
  readonly range: DoubleRange;
  /** A title above the scale. */
  readonly title?: string;
}

/** The options of a mesh. */
export interface Mesh3DOptions {
  /** How the mesh takes the light. */
  readonly material?: Material3D;
  /** The scale of colors beside the box. */
  readonly colorScale?: ColorScale3D;
  /** Whether the mesh takes the next color of the theme instead of the colors of its corners; false by default. */
  readonly takesThemeColor?: boolean;
  /** A value per corner, for its label. */
  readonly values?: ArrayLike<number>;
}

/** The corners of a mesh as typed arrays: x, y and z after each other, and red, green, blue and alpha after each other. */
export interface Mesh3DArrays {
  /** The places in units of the axes, three numbers per corner. */
  readonly positions: Float64Array;
  /** The colors, four bytes per corner. */
  readonly colors: Uint8Array;
}

/**
 * A surface from triangles: three corners per triangle, given by their numbers. The corners are held in typed arrays,
 * so that a model of millions of triangles takes no object per corner.
 */
export class Mesh3D {
  /** The places of the corners in units of the axes, x, y and z after each other. */
  readonly positions: Float64Array;
  /** The colors of the corners, red, green, blue and alpha after each other. */
  readonly colors: Uint8Array;
  /** Three numbers of corners per triangle. */
  readonly indices: Uint32Array;
  /** How the mesh takes the light. */
  readonly material: Material3D | undefined;
  /** The scale of colors beside the box. */
  readonly colorScale: ColorScale3D | undefined;
  /** Whether the mesh takes the next color of the theme. */
  readonly takesThemeColor: boolean;
  /** A value per corner. */
  readonly values: ArrayLike<number> | undefined;
  /** The mesh does not change. */
  readonly version = 0;
  private corners: readonly Vertex3D[] | undefined;

  /**
   * @param vertices - The corners, as objects or as typed arrays of places and colors.
   * @param indices - Three numbers of corners per triangle.
   * @param options - Material, color scale and values.
   * @throws RangeError for typed arrays of other lengths, or a value list of another length than the corners.
   */
  constructor(vertices: readonly Vertex3D[] | Mesh3DArrays, indices: ArrayLike<number>, options: Mesh3DOptions = {}) {
    if ('positions' in vertices) {
      if (vertices.positions.length % 3 !== 0 || vertices.colors.length !== (vertices.positions.length / 3) * 4) {
        throw new RangeError(
          `There are ${String(vertices.colors.length)} color bytes for ${String(vertices.positions.length)} coordinates.`,
        );
      }
      this.positions = vertices.positions;
      this.colors = vertices.colors;
    } else {
      this.positions = new Float64Array(vertices.length * 3);
      this.colors = new Uint8Array(vertices.length * 4);
      vertices.forEach((vertex, i) => {
        this.positions[i * 3] = vertex.position.x;
        this.positions[i * 3 + 1] = vertex.position.y;
        this.positions[i * 3 + 2] = vertex.position.z;
        this.colors.set([vertex.color.r, vertex.color.g, vertex.color.b, vertex.color.a], i * 4);
      });
      this.corners = vertices;
    }
    this.indices = indices instanceof Uint32Array ? indices : Uint32Array.from(indices);
    if (options.values && options.values.length !== this.count) {
      throw new RangeError(`There are ${String(options.values.length)} values for ${String(this.count)} points.`);
    }
    this.material = options.material;
    this.colorScale = options.colorScale;
    this.takesThemeColor = options.takesThemeColor ?? false;
    this.values = options.values;
  }

  /** The number of corners. */
  get count(): number {
    return this.positions.length / 3;
  }

  /** The corners as objects, made on the first call. */
  get vertices(): readonly Vertex3D[] {
    this.corners ??= Array.from({ length: this.count }, (_, i) => this.vertex(i));
    return this.corners;
  }

  /** The place of a corner. */
  position(index: number): Point3D {
    const p = this.positions;
    return new Point3D(p[index * 3] as number, p[index * 3 + 1] as number, p[index * 3 + 2] as number);
  }

  private vertex(index: number): Vertex3D {
    const c = this.colors;
    const at = index * 4;
    return {
      position: this.position(index),
      color: { r: c[at] as number, g: c[at + 1] as number, b: c[at + 2] as number, a: c[at + 3] as number },
    };
  }
}

/**
 * @internal The triangles whose three corners are all finite; positions x, y and z after each other. When every corner
 * is finite, the triangles come back as they are, without a copy.
 */
export function validIndices(positions: Float64Array | Float32Array, indices: Uint32Array): Uint32Array {
  let finite = finiteCorners(positions);
  const whole = indices.length - (indices.length % 3);
  const corners = positions.length / 3;
  if (!finite) {
    let highest = 0;
    for (let i = 0; i < whole; i++) {
      highest = Math.max(highest, indices[i] as number);
    }
    if (highest < corners) {
      return whole === indices.length ? indices : indices.subarray(0, whole);
    }
    finite = new Uint8Array(corners).fill(1);
  }
  return keepFinite(indices, finite, whole);
}

// Whether each corner is finite, once per corner instead of for every triangle around it; undefined when all are.
function finiteCorners(positions: Float64Array | Float32Array): Uint8Array | undefined {
  let finite: Uint8Array | undefined;
  for (let corner = 0; corner * 3 < positions.length; corner++) {
    const at = corner * 3;
    const ok =
      Number.isFinite(positions[at]) && Number.isFinite(positions[at + 1]) && Number.isFinite(positions[at + 2]);
    if (!ok) {
      finite ??= new Uint8Array(positions.length / 3).fill(1, 0, corner);
    } else if (finite) {
      finite[corner] = 1;
    }
  }
  return finite;
}

// The triangles whose corners are all finite and lie in the positions.
function keepFinite(indices: Uint32Array, finite: Uint8Array, whole: number): Uint32Array {
  const valid = new Uint32Array(whole);
  let count = 0;
  for (let i = 0; i + 2 < indices.length; i += 3) {
    const a = indices[i] as number;
    const b = indices[i + 1] as number;
    const c = indices[i + 2] as number;
    if (finite[a] === 1 && finite[b] === 1 && finite[c] === 1) {
      valid[count] = a;
      valid[count + 1] = b;
      valid[count + 2] = c;
      count += 3;
    }
  }
  return valid.subarray(0, count);
}

function addTo(sums: Float64Array, at: number, x: number, y: number, z: number): void {
  sums[at] = (sums[at] as number) + x;
  sums[at + 1] = (sums[at + 1] as number) + y;
  sums[at + 2] = (sums[at + 2] as number) + z;
}

/**
 * @internal A normal per corner: the sum of the faces around it, weighted by their size, made length 1; positions and
 * normals x, y and z after each other.
 */
export function calculateNormals(positions: Float64Array | Float32Array, indices: Uint32Array): Float32Array {
  const sums = new Float64Array(positions.length);
  for (let i = 0; i + 2 < indices.length; i += 3) {
    const a = (indices[i] as number) * 3;
    const b = (indices[i + 1] as number) * 3;
    const c = (indices[i + 2] as number) * 3;
    const ax = positions[a] as number;
    const ay = positions[a + 1] as number;
    const az = positions[a + 2] as number;
    const ux = (positions[b] as number) - ax;
    const uy = (positions[b + 1] as number) - ay;
    const uz = (positions[b + 2] as number) - az;
    const vx = (positions[c] as number) - ax;
    const vy = (positions[c + 1] as number) - ay;
    const vz = (positions[c + 2] as number) - az;
    const fx = uy * vz - uz * vy;
    const fy = uz * vx - ux * vz;
    const fz = ux * vy - uy * vx;
    if (Number.isFinite(fx) && Number.isFinite(fy) && Number.isFinite(fz)) {
      addTo(sums, a, fx, fy, fz);
      addTo(sums, b, fx, fy, fz);
      addTo(sums, c, fx, fy, fz);
    }
  }
  const normals = new Float32Array(positions.length);
  for (let at = 0; at < sums.length; at += 3) {
    const x = sums[at] as number;
    const y = sums[at + 1] as number;
    const z = sums[at + 2] as number;
    const length = Math.sqrt(x * x + y * y + z * z);
    if (length > 0) {
      normals[at] = x / length;
      normals[at + 1] = y / length;
      normals[at + 2] = z / length;
    }
  }
  return normals;
}
