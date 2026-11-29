// Models for the 3D pages: a large knot of tube, the pattern of an antenna, a map from measurements and a pipe bend
// from an STL file, made in code.
import { bodyValues, knotArrays, landscapeArrays, landscapeLasBytes, type KnotArrays } from './example-data';
import { exampleData } from './page-kit';
import {
  AntennaPattern3D,
  Chart3DBuilder,
  ClipPlane3D,
  MeasuredMap3D,
  ModelFile,
  ModelFileData,
  Point3D,
  PointCloud3D,
  PointFile,
  Points3D,
  Scatter3D,
  TransferFunction3D,
  Volume3D,
  VolumeData,
  VolumeFile,
  type PointCloudArrays,
} from '@tachyon-charts/3d';
import { Colormap, DoubleRange, SeededRandom } from '@tachyon-charts/core';

/** Temperature over speed and load from 160 measurements at uneven places, connected to a surface. */
export function measuredMap(chart: Chart3DBuilder): Chart3DBuilder {
  const count = 160;
  const random = new SeededRandom(4);
  const speed: number[] = [];
  const load: number[] = [];
  const temperature: number[] = [];
  for (let i = 0; i < count; i++) {
    speed.push(800 + 5200 * random.nextDouble());
    load.push(10 + 90 * random.nextDouble() * random.nextDouble());
    const a = (speed[i] as number) / 6000;
    const b = (load[i] as number) / 100;
    temperature.push(70 + 40 * a * b + 15 * Math.sin(a * 5) * b);
  }
  return chart
    .title('Temperature over speed and load')
    .xAxis(0, 6000, 'Speed in rpm')
    .yAxis(0, 100, 'Load in %')
    .zAxis(60, 120, 'Temperature in °C')
    .addMap(new MeasuredMap3D(speed, load, temperature));
}

/** The pattern of an antenna, measured every degree: a main lobe toward 30° azimuth and 20° up over side lobes. */
export function createAntenna(): AntennaPattern3D {
  const columns = 361;
  const rows = 181;
  const azimuths = Array.from({ length: columns }, (_, column) => column - 180);
  const elevations = Array.from({ length: rows }, (_, row) => row - 90);
  const radians = (degrees: number): number => (degrees * Math.PI) / 180;
  const gains = elevations.map((elevation) =>
    azimuths.map((azimuth) => {
      const a = (((azimuth - 30 + 540) % 360) - 180) / 40;
      const e = (elevation - 20) / 24;
      const main = 15 - 12 * (a * a + e * e);
      const side =
        -14 + 6 * Math.cos(radians(elevation)) * Math.cos(radians(5 * azimuth)) + 4 * Math.cos(radians(4 * elevation));
      return 10 * Math.log10(Math.pow(10, main / 10) + Math.pow(10, side / 10));
    }),
  );
  return new AntennaPattern3D(azimuths, elevations, gains);
}

const knots = new Map<string, KnotArrays>();
const knotModels = new Map<string, ModelFileData>();

/**
 * Builds the knot in the example worker, then its model in a task of its own; `createKnot` then takes it. A million
 * triangles as points of the model take a while, which so does not add to the first frame of the chart.
 */
export async function prepareKnot(along = 4000, around = 125): Promise<void> {
  const key = `${String(along)}x${String(around)}`;
  if (!knots.has(key)) {
    knots.set(key, await exampleData('knot', along, around));
  }
  if (!knotModels.has(key)) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    knotModels.set(key, createKnot(along, around));
  }
}

/**
 * Creates a smooth knot of tube with about a million triangles, from points shared by the triangles around them.
 * @param along - The number of steps along the knot.
 * @param around - The number of steps around the tube.
 */
export function createKnot(along = 4000, around = 125): ModelFileData {
  const key = `${String(along)}x${String(around)}`;
  const model = knotModels.get(key);
  if (model) {
    return model;
  }
  const arrays = knots.get(key) ?? knotArrays(along, around);
  const knot = new ModelFileData(arrays.positions, arrays.triangles);
  knotModels.set(key, knot);
  return knot;
}

/** The heights of the points of a model, its z coordinates. */
export function heightsOf(model: ModelFileData): Float64Array {
  const c = model.coordinates;
  const heights = new Float64Array(model.pointCount);
  for (let i = 0; i < heights.length; i++) {
    heights[i] = c[i * 3 + 2] as number;
  }
  return heights;
}

// The pipe bend with flanges, made as a binary STL file and read back like one from disk.
const leg = 40;
const bend = 60;
const outer = 15;
const inner = 12;
const flange = 25;
const flangeThickness = 5;

/** The length of the pipe along its middle, in mm. */
export const pipeLength = 2 * leg + (bend * Math.PI) / 2;

// The middle of the pipe: along x, a quarter circle upward, then along z.
function middle(s: number): Point3D {
  if (s <= leg) {
    return new Point3D(s, 0, 0);
  }
  const angle = (s - leg) / bend;
  if (angle <= Math.PI / 2) {
    return new Point3D(leg + bend * Math.sin(angle), 0, bend - bend * Math.cos(angle));
  }
  return new Point3D(leg + bend, 0, bend + (s - leg - (bend * Math.PI) / 2));
}

function tangent(s: number): Point3D {
  const angle = Math.min(Math.max((s - leg) / bend, 0), Math.PI / 2);
  return new Point3D(Math.cos(angle), 0, Math.sin(angle));
}

function along(place: Point3D): number {
  if (place.x <= leg) {
    return place.x;
  }
  if (place.z <= bend) {
    return leg + bend * Math.atan2(place.x - leg, bend - place.z);
  }
  return leg + (bend * Math.PI) / 2 + (place.z - bend);
}

function ring(s: number, radius: number, step: number, around: number): Point3D {
  const angle = (2 * Math.PI * step) / around;
  const up = new Point3D(0, 1, 0);
  const side = Point3D.cross(tangent(s), up);
  return middle(s).plus(
    up
      .times(Math.cos(angle))
      .plus(side.times(Math.sin(angle)))
      .times(radius),
  );
}

// A band of triangles between two rings around the middle.
function band(
  corners: Point3D[],
  s0: number,
  r0: number,
  s1: number,
  r1: number,
  around: number,
  outward: boolean,
  steps = 1,
): void {
  for (let k = 0; k < steps; k++) {
    const a = s0 + ((s1 - s0) * k) / steps;
    const b = s0 + ((s1 - s0) * (k + 1)) / steps;
    for (let j = 0; j < around; j++) {
      const p0 = ring(a, r0, j, around);
      const p1 = ring(a, r0, j + 1, around);
      const q0 = ring(b, r1, j, around);
      const q1 = ring(b, r1, j + 1, around);
      if (outward) {
        corners.push(p0, q1, p1, p0, q0, q1);
      } else {
        corners.push(p0, p1, q1, p0, q1, q0);
      }
    }
  }
}

/** Creates the pipe bend as the bytes of a binary STL file. */
export function createPipeStl(around = 96): Uint8Array<ArrayBuffer> {
  const length = pipeLength;
  const bendSteps = 48;
  // Places along the middle, with the outer radius there: a flange at each end, the bend in fine steps.
  const stations: [number, number][] = [
    [0, flange],
    [flangeThickness, flange],
    [flangeThickness, outer],
    [leg, outer],
  ];
  for (let i = 1; i <= bendSteps; i++) {
    stations.push([leg + (((bend * Math.PI) / 2) * i) / bendSteps, outer]);
  }
  stations.push([length - flangeThickness, outer], [length - flangeThickness, flange], [length, flange]);
  const corners: Point3D[] = [];
  for (let i = 0; i + 1 < stations.length; i++) {
    const [s0, r0] = stations[i] as [number, number];
    const [s1, r1] = stations[i + 1] as [number, number];
    band(corners, s0, r0, s1, r1, around, true);
  }
  band(corners, 0, inner, length, inner, around, false, bendSteps + 2);
  band(corners, 0, inner, 0, flange, around, true);
  band(corners, length, flange, length, inner, around, true);
  const count = corners.length / 3;
  const bytes = new Uint8Array(84 + count * 50);
  const view = new DataView(bytes.buffer);
  new TextEncoder().encodeInto('pipe bend, made in code', bytes);
  view.setUint32(80, count, true);
  corners.forEach((corner, i) => {
    const at = 84 + Math.trunc(i / 3) * 50 + 12 + (i % 3) * 12;
    view.setFloat32(at, corner.x, true);
    view.setFloat32(at + 4, corner.y, true);
    view.setFloat32(at + 8, corner.z, true);
  });
  return bytes;
}

/**
 * The temperature of the wall at a place in mm: hot water enters at the first flange and cools down, with a hot spot
 * on the outside of the bend.
 */
export function pipeTemperature(place: Point3D): number {
  const spot = middle(leg + (bend * Math.PI) / 4).plus(
    new Point3D(Math.sin(Math.PI / 4), 0, -Math.cos(Math.PI / 4)).times(outer),
  );
  const distance = place.minus(spot).length;
  return 92 - (34 * along(place)) / pipeLength + 26 * Math.exp((-distance * distance) / 500);
}

/** Places of sensors along the inner side of the pipe, in mm. */
export function pipeSensors(count: number): Point3D[] {
  return Array.from({ length: count }, (_, i) => {
    const s = flangeThickness + 6 + ((pipeLength - 2 * flangeThickness - 12) * i) / (count - 1);
    return middle(s).plus(Point3D.cross(tangent(s), new Point3D(0, 1, 0)).times(outer + 3));
  });
}

/** A pipe bend read from an STL file, colored by the temperature of its wall, with sensors and cut open by a plane. */
export function pipeModel(chart: Chart3DBuilder): Chart3DBuilder {
  const model = ModelFile.readStl(createPipeStl());
  const mesh = model.toValueMesh(
    model.positions.map(pipeTemperature),
    Colormap.builtIn('turbo'),
    new DoubleRange(55, 115),
    { gloss: 0.3 },
    '°C',
  );
  model.addToScale(chart.title('Pipe bend, wall temperature in °C'), mesh);
  const sensors = pipeSensors(9);
  const points = new Points3D(sensors.length);
  for (const place of sensors) {
    points.append(place.x, place.y - 1, place.z, { r: 255, g: 255, b: 255, a: 255 }, 10);
  }
  return chart.addScatter(new Scatter3D(points)).addPlane(new ClipPlane3D(new Point3D(0, 1, 0), -0.05));
}

/** The points of a scanned landscape, as the example worker computes them (example-data.ts). */
export function createLandscape(count: number, report: (share: number) => void = () => undefined): PointCloudArrays {
  return landscapeArrays(count, report);
}

/** A scanned landscape of a number of points; a large one forms after the first picture. */
export function landscape(chart: Chart3DBuilder, count: number): Chart3DBuilder {
  const cloud =
    count <= PointCloud3D.previewLimit
      ? new PointCloud3D(createLandscape(count))
      : new PointCloud3D(() => exampleData('landscape', count));
  return chart.title('Scanned landscape').xAxis(-1, 1, 'x').yAxis(-1, 1, 'y').zAxis(-1, 1, 'z').addCloud(cloud);
}

const lasFiles = new Map<number, Blob>();

/** Writes the landscape as a LAS file in the example worker; `landscapeLas` then takes it. */
export async function prepareLandscapeLas(count: number): Promise<void> {
  if (!lasFiles.has(count)) {
    lasFiles.set(count, new Blob([await exampleData('landscapeLas', count)]));
  }
}

/** The landscape as a LAS file of format 2 with colors of 16 bits, as a scanner writes it: millimeters from an origin. */
export function landscapeLas(count: number): Blob {
  return lasFiles.get(count) ?? new Blob([landscapeLasBytes(count)]);
}

/** A cloud read from a LAS file, with the progress of reading above the box. */
export function cloudFromLas(chart: Chart3DBuilder, file: Blob): Chart3DBuilder {
  return chart
    .title('Scanned landscape')
    .xAxis(-1, 1, 'x')
    .yAxis(-1, 1, 'y')
    .zAxis(-1, 1, 'z')
    .addCloud(new PointCloud3D((report) => PointFile.read(file, 'landscape.las', report)));
}

const bodies = new Map<number, Uint16Array<ArrayBuffer>>();

/** Computes a body in the example worker; `createBody` then takes it. */
export async function prepareBody(side: number): Promise<void> {
  if (!bodies.has(side)) {
    bodies.set(side, await exampleData('body', side));
  }
}

/** A body on a raster of a side, as 16-bit values like a scanner stores them. */
export function createBody(side: number): VolumeData {
  const values = bodies.get(side) ?? bodyValues(side);
  return new VolumeData(values, side, side, side);
}

/** Clear outside, bluish tissue, a light shell and red spots. */
export function createTransfer(): TransferFunction3D {
  const clear = { r: 30, g: 60, b: 140, a: 255 };
  const tissue = { r: 70, g: 150, b: 190, a: 255 };
  const shell = { r: 240, g: 190, b: 120, a: 255 };
  const spot = { r: 255, g: 90, b: 60, a: 255 };
  return new TransferFunction3D([
    { share: 0, color: clear, opacity: 0 },
    { share: 0.12, color: clear, opacity: 0 },
    { share: 0.3, color: tissue, opacity: 0.003 },
    { share: 0.6, color: tissue, opacity: 0.006 },
    { share: 0.76, color: shell, opacity: 0.03 },
    { share: 0.86, color: spot, opacity: 0.5 },
    { share: 1, color: spot, opacity: 0.9 },
  ]);
}

const unit = new DoubleRange(-1, 1);

function inBox(chart: Chart3DBuilder, title: string): Chart3DBuilder {
  return chart.title(title).xAxis(-1, 1, 'x').yAxis(-1, 1, 'y').zAxis(-1, 1, 'z');
}

/** Three slices through the body, clear below 4 % of the values. */
export function volumeSlices(chart: Chart3DBuilder, side: number): Chart3DBuilder {
  return inBox(chart, 'Slices through a body').addVolume(
    new Volume3D(createBody(side), unit, unit, unit, { sliceThreshold: 0.04 }),
  );
}

/** The highest value along each ray, in Inferno. */
export function volumeMaximum(chart: Chart3DBuilder, side: number): Chart3DBuilder {
  return inBox(chart, 'Highest value along each ray').addVolume(
    new Volume3D(createBody(side), unit, unit, unit, {
      mode: 'maximum',
      showsSlices: false,
      sliceThreshold: 0.05,
      colormap: Colormap.builtIn('inferno'),
    }),
  );
}

/** The surface where the values cross 45 % of their range, cut open by a plane. */
export function volumeSurface(chart: Chart3DBuilder, side: number): Chart3DBuilder {
  const data = createBody(side);
  const volume = new Volume3D(data, unit, unit, unit, { mode: 'surface', showsSlices: false });
  volume.isoValue = data.valueRange.min + 0.45 * (data.valueRange.max - data.valueRange.min);
  return inBox(chart, 'Surface of equal value')
    .addVolume(volume)
    .addPlane(new ClipPlane3D(new Point3D(1, 1, 0), -0.1));
}

/** Looking through the body with a transfer function. */
export function volumeThrough(chart: Chart3DBuilder, side: number): Chart3DBuilder {
  return inBox(chart, 'Through a body').addVolume(
    new Volume3D(createBody(side), unit, unit, unit, { transfer: createTransfer(), showsSlices: false }),
  );
}

/** The body as a NIfTI-1 file of 16 bits, 0.8 mm apart across and 1.6 mm along, packed with gzip as scanners keep it. */
export async function bodyNifti(side: number): Promise<Blob> {
  const body = createBody(side);
  const offset = 352;
  const bytes = new Uint8Array(offset + body.values.length * 2);
  const view = new DataView(bytes.buffer);
  view.setInt32(0, 348, true);
  [3, side, side, side, 1, 1, 1, 1].forEach((dim, i) => {
    view.setInt16(40 + 2 * i, dim, true);
  });
  view.setInt16(70, 512, true);
  view.setFloat32(80, 0.8, true);
  view.setFloat32(84, 0.8, true);
  view.setFloat32(88, 1.6, true);
  view.setFloat32(108, offset, true);
  bytes.set([110, 43, 49], 344);
  new Uint16Array(bytes.buffer, offset, body.values.length).set(body.values);
  const packed = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Response(packed).blob();
}

/** A volume read from a NIfTI file, to scale, as the highest value along each ray. */
export async function volumeFromNifti(chart: Chart3DBuilder, file: Blob): Promise<Chart3DBuilder> {
  const read = await VolumeFile.readNifti(file);
  const [x, y, z] = read.extent;
  const volume = new Volume3D(read.data, new DoubleRange(0, x), new DoubleRange(0, y), new DoubleRange(0, z), {
    mode: 'maximum',
    showsSlices: false,
    sliceThreshold: 0.05,
    colormap: Colormap.builtIn('inferno'),
  });
  return read.addToScale(chart.title('A body from a NIfTI file'), volume);
}
