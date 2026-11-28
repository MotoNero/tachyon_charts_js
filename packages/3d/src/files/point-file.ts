// Clouds of points from XYZ, PLY and LAS files, read with code of its own, as PointFile, XyzReader, PlyReader and
// LasReader of the .NET version. All readers know the number of points before they fill the arrays, so a file of 100
// million points is never held twice; files are read in slices, so they may be larger than one buffer. LAZ is not
// supported.
import type { PointCloudArrays } from '../scene/point-cloud';
import { PointFileError } from './file-error';

export { PointFileError } from './file-error';

const sliceBytes = 1 << 23;
const longestPlyHeader = 1 << 20;
const largestCount = 2 ** 31 - 1;

/** Tells how far the reading has come, from 0 to 1. */
export type ReadProgress = (share: number) => void;

function allocate(count: number, hasColors: boolean): PointCloudArrays {
  if (count <= 0) {
    throw new PointFileError('The file holds no points.');
  }
  if (count > largestCount) {
    throw new PointFileError(`The file holds ${String(count)} points, more than one list can take.`);
  }
  try {
    return {
      x: new Float64Array(count),
      y: new Float64Array(count),
      z: new Float64Array(count),
      ...(hasColors ? { colors: new Uint8Array(count * 4) } : {}),
    };
  } catch (error) {
    throw new PointFileError(`There is not enough memory for ${String(count)} points.`, { cause: error });
  }
}

const numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
const wordPattern = /^[+-]?(?:Infinity|NaN)$/;

/** @internal The numbers of a line, separated by blanks, tabs, commas or semicolons, up to the first word that is none. */
export function takeNumbers(line: string, most = Infinity): number[] {
  const values: number[] = [];
  for (const word of line.split(/[ \t,;]+/)) {
    if (word.length === 0) {
      continue;
    }
    if (values.length >= most || !(numberPattern.test(word) || wordPattern.test(word))) {
      break;
    }
    values.push(Number(word));
  }
  return values;
}

function hasData(line: string): boolean {
  return line.length > 0 && !line.startsWith('#') && !line.startsWith('/');
}

// Calls back for each line from a byte on, trimmed, with its number from 1; returns early when told to.
async function forEachLine(
  file: Blob,
  start: number,
  read: (line: string, number: number) => boolean | undefined,
  report?: ReadProgress,
): Promise<void> {
  const decoder = new TextDecoder();
  let rest = '';
  let number = 1;
  for (let at = start; at < file.size; at += sliceBytes) {
    const end = Math.min(at + sliceBytes, file.size);
    const text = rest + decoder.decode(new Uint8Array(await file.slice(at, end).arrayBuffer()), { stream: true });
    const lines = text.split('\n');
    rest = lines.pop() ?? '';
    for (const line of lines) {
      if (read(line.trim(), number++) === false) {
        return;
      }
    }
    report?.((end - start) / Math.max(file.size - start, 1));
  }
  rest += decoder.decode();
  if (rest.length > 0) {
    read(rest.trim(), number);
  }
}

function toByte(value: number): number {
  return Math.trunc(Math.min(Math.max(value, 0), 255));
}

/** Reads text with x, y and z per line, optionally followed by red, green and blue from 0 to 255. */
async function readXyz(file: Blob, report?: ReadProgress): Promise<PointCloudArrays> {
  // Two passes: the first one only counts, so that the arrays fit exactly.
  let count = 0;
  let hasColors = false;
  await forEachLine(
    file,
    0,
    (line) => {
      if (hasData(line)) {
        hasColors ||= count === 0 && takeNumbers(line).length >= 6;
        count++;
      }
      return undefined;
    },
    report &&
      ((share) => {
        report(share / 2);
      }),
  );
  const data = allocate(count, hasColors);
  let at = 0;
  await forEachLine(
    file,
    0,
    (line, number) => {
      if (!hasData(line)) {
        return undefined;
      }
      const values = takeNumbers(line, 6);
      if (values.length < 3) {
        throw new PointFileError(`Line ${String(number)} needs three numbers: x, y and z.`);
      }
      data.x[at] = values[0] as number;
      data.y[at] = values[1] as number;
      data.z[at] = values[2] as number;
      if (data.colors) {
        if (values.length < 6) {
          throw new PointFileError(`Line ${String(number)} needs red, green and blue like the first line.`);
        }
        data.colors.set(
          [toByte(values[3] as number), toByte(values[4] as number), toByte(values[5] as number), 255],
          at * 4,
        );
      }
      at++;
      return undefined;
    },
    report &&
      ((share) => {
        report(0.5 + share / 2);
      }),
  );
  return data;
}

// The smallest record per format of LAS, and where the colors start. Formats without colors hold -1.
const lasSizes = [20, 28, 26, 34, 57, 63, 30, 36, 38, 59, 67];
const lasColors = [-1, -1, 20, 28, -1, 28, -1, 30, 30, -1, 30];
const lasHeader = 227;
const lasLongHeader = 375;

/** Reads a LAS file of the versions 1.0 to 1.4. The header gives the number and size of the records. */
// What the header of a LAS file says about its points.
interface LasLayout {
  readonly offset: number;
  readonly record: number;
  readonly count: number;
  readonly scale: [number, number, number];
  readonly origin: [number, number, number];
  readonly colorAt: number;
}

// The header of a LAS file, checked against the size of the file.
function readLasHeader(header: DataView, length: number): LasLayout {
  const sign = header.byteLength >= 4 ? String.fromCodePoint(...new Uint8Array(header.buffer, 0, 4)) : '';
  if (header.byteLength < lasHeader || sign !== 'LASF') {
    throw new PointFileError("This is no LAS file: it does not start with 'LASF'.");
  }
  const format = header.getUint8(104);
  if ((format & 0xc0) !== 0) {
    throw new PointFileError('The points are compressed like in LAZ, which is not supported.');
  }
  if (format > 10) {
    throw new PointFileError(`The point format ${String(format)} is unknown.`);
  }
  const offset = header.getUint32(96, true);
  const record = header.getUint16(105, true);
  const count = lasCount(header, length);
  const smallest = lasSizes[format] as number;
  if (record < smallest) {
    throw new PointFileError(
      `A record of format ${String(format)} needs ${String(smallest)} bytes, the header says ${String(record)}.`,
    );
  }
  if (offset < lasHeader || offset + count * record > length) {
    throw new PointFileError(
      `The file is cut off: ${String(count)} points from byte ${String(offset)} need ${String(offset + count * record)} bytes, but it has ${String(length)}.`,
    );
  }
  const vector = (at: number): [number, number, number] => [
    header.getFloat64(at, true),
    header.getFloat64(at + 8, true),
    header.getFloat64(at + 16, true),
  ];
  const scale = vector(131);
  const origin = vector(155);
  if (
    scale.some((value) => !Number.isFinite(value) || value === 0) ||
    !Number.isFinite(origin[0] + origin[1] + origin[2])
  ) {
    throw new PointFileError('The scale or offset in the header of the LAS file is invalid.');
  }
  return { offset, record, count, scale, origin, colorAt: lasColors[format] as number };
}

// The number of points: from 1.4 on the long count of the long header, else the count of the short one.
function lasCount(header: DataView, length: number): number {
  const minor = header.getUint8(25);
  const headerSize = header.getUint16(94, true);
  if (minor >= 4 && headerSize >= lasLongHeader && header.byteLength >= lasLongHeader) {
    const longCount = header.getBigUint64(247, true);
    if (longCount > BigInt(length)) {
      throw new PointFileError(`The file is cut off or damaged: the header claims ${String(longCount)} points.`);
    }
    return Number(longCount);
  }
  return header.getUint32(107, true);
}

// The format asks for 16 bits per color, yet many files store 8. The first points tell which it is.
function lasColorShift(view: DataView, take: number, layout: LasLayout): number {
  for (let i = 0; i < Math.min(take, 4096); i++) {
    const at = i * layout.record + layout.colorAt;
    if (view.getUint16(at, true) > 255 || view.getUint16(at + 2, true) > 255 || view.getUint16(at + 4, true) > 255) {
      return 8;
    }
  }
  return 0;
}

// The points of a slice of records into their places, from `done` on.
function storeLasPoints(
  view: DataView,
  take: number,
  layout: LasLayout,
  data: PointCloudArrays,
  done: number,
  shift: number,
): void {
  const { record, scale, origin, colorAt } = layout;
  for (let i = 0; i < take; i++) {
    const at = i * record;
    data.x[done + i] = view.getInt32(at, true) * scale[0] + origin[0];
    data.y[done + i] = view.getInt32(at + 4, true) * scale[1] + origin[1];
    data.z[done + i] = view.getInt32(at + 8, true) * scale[2] + origin[2];
    if (data.colors) {
      const c = at + colorAt;
      const place = (done + i) * 4;
      data.colors[place] = (view.getUint16(c, true) >> shift) & 255;
      data.colors[place + 1] = (view.getUint16(c + 2, true) >> shift) & 255;
      data.colors[place + 2] = (view.getUint16(c + 4, true) >> shift) & 255;
      data.colors[place + 3] = 255;
    }
  }
}

async function readLas(file: Blob, report?: ReadProgress): Promise<PointCloudArrays> {
  const length = file.size;
  const header = new DataView(await file.slice(0, Math.min(lasLongHeader, length)).arrayBuffer());
  const layout = readLasHeader(header, length);
  const { offset, record, count } = layout;
  const data = allocate(count, layout.colorAt >= 0);
  const perRead = Math.max(1, Math.floor(sliceBytes / record));
  let shift = -1;
  for (let done = 0; done < count;) {
    const take = Math.min(perRead, count - done);
    const start = offset + done * record;
    const view = new DataView(await file.slice(start, start + take * record).arrayBuffer());
    if (shift < 0) {
      shift = layout.colorAt >= 0 ? lasColorShift(view, take, layout) : 0;
    }
    storeLasPoints(view, take, layout, data, done, shift);
    done += take;
    report?.(done / count);
  }
  return data;
}

type PlyType = 'int8' | 'uint8' | 'int16' | 'uint16' | 'int32' | 'uint32' | 'float32' | 'float64';

const plyTypes: Readonly<Record<string, PlyType>> = {
  char: 'int8',
  int8: 'int8',
  uchar: 'uint8',
  uint8: 'uint8',
  short: 'int16',
  int16: 'int16',
  ushort: 'uint16',
  uint16: 'uint16',
  int: 'int32',
  int32: 'int32',
  uint: 'uint32',
  uint32: 'uint32',
  float: 'float32',
  float32: 'float32',
  double: 'float64',
  float64: 'float64',
};

const plySizes: Readonly<Record<PlyType, number>> = {
  int8: 1,
  uint8: 1,
  int16: 2,
  uint16: 2,
  int32: 4,
  uint32: 4,
  float32: 4,
  float64: 8,
};

interface PlyProperty {
  readonly name: string;
  readonly type: PlyType;
  readonly offset: number;
}

function readPlyValue(view: DataView, at: number, type: PlyType, little: boolean): number {
  switch (type) {
    case 'int8':
      return view.getInt8(at);
    case 'uint8':
      return view.getUint8(at);
    case 'int16':
      return view.getInt16(at, little);
    case 'uint16':
      return view.getUint16(at, little);
    case 'int32':
      return view.getInt32(at, little);
    case 'uint32':
      return view.getUint32(at, little);
    case 'float32':
      return view.getFloat32(at, little);
    default:
      return view.getFloat64(at, little);
  }
}

// What the header of a PLY file says: the format, the properties of a vertex and where the vertices start.
interface PlyHeader {
  format: 'ascii' | 'little' | 'big' | undefined;
  readonly properties: PlyProperty[];
  element: string | undefined;
  elementCount: number;
  vertices: number;
  offset: number;
  fixedSize: boolean;
  skipped: number;
  skippedBytes: number;
  vertexDone: boolean;
  vertexRecord: number;
  position: number;
}

// The lines of the header up to its end, read from its start.
function readPlyHeader(head: Uint8Array): PlyHeader {
  const header: PlyHeader = {
    format: undefined,
    properties: [],
    element: undefined,
    elementCount: 0,
    vertices: -1,
    offset: 0,
    fixedSize: true,
    skipped: 0,
    skippedBytes: 0,
    vertexDone: false,
    vertexRecord: 0,
    position: 0,
  };
  if (readPlyLine(head, header) !== 'ply') {
    throw new PointFileError("This is no PLY file: the first line must be 'ply'.");
  }
  for (let line = readPlyLine(head, header); line !== 'end_header'; line = readPlyLine(head, header)) {
    applyPlyLine(header, line);
  }
  closePlyElement(header);
  if (!header.format) {
    throw new PointFileError('The header of the PLY file names no format.');
  }
  if (header.vertices < 0) {
    throw new PointFileError("The PLY file has no element 'vertex'.");
  }
  return header;
}

function readPlyLine(head: Uint8Array, header: PlyHeader): string {
  const end = head.indexOf(10, header.position);
  if (end < 0) {
    throw new PointFileError(
      header.position >= longestPlyHeader
        ? 'The header of the PLY file does not end.'
        : 'The header of the PLY file ends early.',
    );
  }
  const line = new TextDecoder().decode(head.subarray(header.position, end)).replace(/\r$/, '');
  header.position = end + 1;
  return line;
}

// One line of the header: the format, an element, a property; comments and object information count for nothing.
function applyPlyLine(header: PlyHeader, line: string): void {
  const words = line.split(' ').filter((word) => word.length > 0);
  const first = words[0];
  if (first === undefined || first === 'comment' || first === 'obj_info') {
    return;
  }
  if (first === 'format' && words.length >= 2) {
    header.format = plyFormat(words[1] as string);
  } else if (first === 'element' && words.length >= 3) {
    openPlyElement(header, words[1] as string, words[2] as string);
  } else if (first === 'property' && words.length >= 3) {
    addPlyProperty(header, words[1] as string, words[2] as string);
  } else {
    throw new PointFileError(`The PLY header holds an unknown line: '${line}'.`);
  }
}

function plyFormat(name: string): 'ascii' | 'little' | 'big' {
  if (name === 'ascii') {
    return 'ascii';
  }
  if (name === 'binary_little_endian') {
    return 'little';
  }
  if (name === 'binary_big_endian') {
    return 'big';
  }
  throw new PointFileError(`The PLY format '${name}' is unknown.`);
}

function openPlyElement(header: PlyHeader, name: string, text: string): void {
  closePlyElement(header);
  if (!/^\d+$/.test(text)) {
    throw new PointFileError(`The element '${name}' has no valid number: '${text}'.`);
  }
  header.elementCount = Number(text);
  if (header.elementCount > largestCount) {
    throw new PointFileError(`The file is cut off or damaged: the element '${name}' claims ${text} entries.`);
  }
  header.element = name;
  if (name === 'vertex') {
    header.vertices = header.elementCount;
  }
}

function addPlyProperty(header: PlyHeader, kind: string, name: string): void {
  if (kind === 'list') {
    if (header.element === 'vertex') {
      throw new PointFileError('Vertices with lists are not supported.');
    }
    header.fixedSize = false;
    return;
  }
  const type = plyTypes[kind];
  if (!type) {
    throw new PointFileError(`The PLY type '${kind}' is unknown.`);
  }
  if (header.element === 'vertex') {
    header.properties.push({ name, type, offset: header.offset });
  }
  header.offset += plySizes[type];
}

// The end of an element: the size of a vertex, or the entries and bytes of an element before the vertices to skip.
function closePlyElement(header: PlyHeader): void {
  if (header.element === 'vertex') {
    header.vertexRecord = header.offset;
    header.vertexDone = true;
  } else if (header.element !== undefined && !header.vertexDone) {
    if (!header.fixedSize) {
      throw new PointFileError(
        `The element '${header.element}' with lists comes before the vertices, which is not supported.`,
      );
    }
    header.skipped += header.elementCount;
    header.skippedBytes += header.elementCount * header.offset;
  }
  header.offset = 0;
  header.fixedSize = true;
}

// Where x, y, z and the colors are among the properties; colors only when all three are there.
interface PlyColumns {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly colors: readonly [number, number, number] | undefined;
  readonly areShares: boolean;
}

function plyColumns(properties: readonly PlyProperty[]): PlyColumns {
  const find = (name: string): number | undefined => {
    const index = properties.findIndex((property) => property.name === name);
    return index >= 0 ? index : undefined;
  };
  const x = find('x');
  const y = find('y');
  const z = find('z');
  if (x === undefined || y === undefined || z === undefined) {
    throw new PointFileError('The vertices of the PLY file need the properties x, y and z.');
  }
  const red = find('red') ?? find('diffuse_red');
  const green = find('green') ?? find('diffuse_green');
  const blue = find('blue') ?? find('diffuse_blue');
  if (red === undefined || green === undefined || blue === undefined) {
    return { x, y, z, colors: undefined, areShares: false };
  }
  const redType = (properties[red] as PlyProperty).type;
  return { x, y, z, colors: [red, green, blue], areShares: redType === 'float32' || redType === 'float64' };
}

// The values of a vertex into its place; colors as bytes, from shares of one where they are floats.
function storePlyVertex(data: PointCloudArrays, columns: PlyColumns, values: readonly number[], at: number): void {
  data.x[at] = values[columns.x] as number;
  data.y[at] = values[columns.y] as number;
  data.z[at] = values[columns.z] as number;
  if (data.colors && columns.colors) {
    const colorOf = (value: number): number => toByte(columns.areShares ? value * 255 : value);
    const [red, green, blue] = columns.colors;
    data.colors.set(
      [colorOf(values[red] as number), colorOf(values[green] as number), colorOf(values[blue] as number), 255],
      at * 4,
    );
  }
}

// The vertices of a PLY file as text: the entries of earlier elements skipped, one vertex per line.
async function readPlyText(
  file: Blob,
  header: PlyHeader,
  data: PointCloudArrays,
  report: ReadProgress | undefined,
): Promise<void> {
  const { skipped, vertices, properties } = header;
  const columns = plyColumns(properties);
  let at = 0;
  await forEachLine(
    file,
    header.position,
    (line) => {
      if (at < skipped) {
        at++;
      } else if (at < skipped + vertices && line.length > 0) {
        const values = takeNumbers(line, properties.length);
        if (values.length < properties.length) {
          throw new PointFileError(
            `Point ${String(at - skipped + 1)} of the PLY file needs ${String(properties.length)} numbers.`,
          );
        }
        storePlyVertex(data, columns, values, at - skipped);
        at++;
      } else if (at >= skipped + vertices) {
        return false;
      }
      return undefined;
    },
    report,
  );
  if (at < skipped + vertices) {
    throw new PointFileError(`The file is cut off: it holds ${String(at - skipped)} of ${String(vertices)} points.`);
  }
}

// The vertices of a binary PLY file, in slices of records.
async function readPlyBinary(
  file: Blob,
  header: PlyHeader,
  data: PointCloudArrays,
  report: ReadProgress | undefined,
): Promise<void> {
  const { vertices, vertexRecord, properties } = header;
  const columns = plyColumns(properties);
  const little = header.format === 'little';
  const perRead = Math.max(1, Math.floor(sliceBytes / Math.max(vertexRecord, 1)));
  const values = new Array<number>(properties.length).fill(0);
  const start = header.position + header.skippedBytes;
  for (let done = 0; done < vertices;) {
    const take = Math.min(perRead, vertices - done);
    const from = start + done * vertexRecord;
    const view = new DataView(await file.slice(from, from + take * vertexRecord).arrayBuffer());
    for (let record = 0; record < take; record++) {
      const base = record * vertexRecord;
      properties.forEach((property, i) => {
        values[i] = readPlyValue(view, base + property.offset, property.type, little);
      });
      storePlyVertex(data, columns, values, done + record);
    }
    done += take;
    report?.(done / vertices);
  }
}

/** Reads the vertices of a PLY file, as text or binary in either byte order; faces and other parts stay unread. */
async function readPly(file: Blob, report?: ReadProgress): Promise<PointCloudArrays> {
  const head = new Uint8Array(await file.slice(0, Math.min(longestPlyHeader, file.size)).arrayBuffer());
  const header = readPlyHeader(head);
  const columns = plyColumns(header.properties);
  const { vertices, vertexRecord, skippedBytes } = header;
  const remaining = file.size - header.position;
  if (header.format !== 'ascii' && skippedBytes + vertices * vertexRecord > remaining) {
    throw new PointFileError(
      `The file is cut off: ${String(vertices)} points need ${String(vertices * vertexRecord)} bytes, but ${String(remaining)} are left.`,
    );
  }
  if (header.format === 'ascii' && vertices > remaining) {
    throw new PointFileError(`The file is cut off: it cannot hold ${String(vertices)} points as text.`);
  }
  const data = allocate(vertices, columns.colors !== undefined);
  if (header.format === 'ascii') {
    await readPlyText(file, header, data, report);
  } else {
    await readPlyBinary(file, header, data, report);
  }
  return data;
}

/** Reads clouds of points from XYZ, PLY and LAS files. */
export interface PointFileReaders {
  /**
   * Reads a file by the extension of its name: `.xyz`, `.txt`, `.pts` and `.csv` as text, `.ply`, `.las`.
   * @throws {@link PointFileError} for a damaged file or one of an unknown kind.
   */
  read(file: Blob, name?: string, report?: ReadProgress): Promise<PointCloudArrays>;
  /** Reads text with x, y and z per line, optionally followed by red, green and blue from 0 to 255. */
  readXyz(file: Blob, report?: ReadProgress): Promise<PointCloudArrays>;
  /** Reads a PLY file, as text or binary in either byte order. */
  readPly(file: Blob, report?: ReadProgress): Promise<PointCloudArrays>;
  /** Reads a LAS file of the versions 1.0 to 1.4. */
  readLas(file: Blob, report?: ReadProgress): Promise<PointCloudArrays>;
}

/** Reads clouds of points from XYZ, PLY and LAS files. */
export const PointFile: PointFileReaders = {
  /**
   * Reads a file by the extension of its name: `.xyz`, `.txt`, `.pts` and `.csv` as text, `.ply`, `.las`.
   * @throws {@link PointFileError} for a damaged file or one of an unknown kind.
   */
  read(file: Blob, name = file instanceof File ? file.name : '', report?: ReadProgress): Promise<PointCloudArrays> {
    const dot = name.lastIndexOf('.');
    const extension = dot < 0 ? '' : name.slice(dot).toUpperCase();
    switch (extension) {
      case '.XYZ':
      case '.TXT':
      case '.PTS':
      case '.CSV':
        return readXyz(file, report);
      case '.PLY':
        return readPly(file, report);
      case '.LAS':
        return readLas(file, report);
      case '.LAZ':
        return Promise.reject(
          new PointFileError('LAZ files are compressed and not supported. Convert the file to LAS first.'),
        );
      default:
        return Promise.reject(
          new PointFileError(`The kind of file '${extension}' is unknown. Known are XYZ, PLY and LAS.`),
        );
    }
  },

  /** Reads text with x, y and z per line, optionally followed by red, green and blue from 0 to 255. */
  readXyz,

  /** Reads a PLY file, as text or binary in either byte order. */
  readPly,

  /** Reads a LAS file of the versions 1.0 to 1.4. */
  readLas,
};
