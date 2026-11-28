// A 2D canvas in plain TypeScript, for Node.js without a browser: the part of the Canvas 2D interface that the Canvas 2D
// renderer of Tachyon Charts uses. Paths fill with smoothed edges (nonzero, four rows of samples per pixel), strokes are
// capsules around their segments, which gives the round caps and joins the renderer asks for; images draw with the
// nearest pixel. The pixels are kept premultiplied in floats and handed out as straight 8-bit RGBA, as a browser does.
import { encodePng } from './png';

type Matrix = [number, number, number, number, number, number];
type Composite = 'source-over' | 'copy' | 'lighten';
type Paint = Rgba | SoftwareGradient;

interface Rgba {
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly a: number;
}

interface State {
  transform: Matrix;
  fillStyle: Paint;
  strokeStyle: Paint;
  fillText: string | SoftwareGradient;
  strokeText: string | SoftwareGradient;
  lineWidth: number;
  lineCap: string;
  lineJoin: string;
  globalAlpha: number;
  composite: Composite;
  imageSmoothingEnabled: boolean;
  clip: Float32Array | undefined;
}

const black: Rgba = { r: 0, g: 0, b: 0, a: 1 };
const sampleRows = 4;

/** The pixels of an image, as ImageData of a browser: straight RGBA, 8 bits each, rows top first. */
export class SoftwareImageData {
  readonly data: Uint8ClampedArray;
  readonly width: number;
  readonly height: number;
  readonly colorSpace = 'srgb';

  constructor(dataOrWidth: Uint8ClampedArray | number, widthOrHeight: number, height?: number) {
    if (typeof dataOrWidth === 'number') {
      this.width = dataOrWidth;
      this.height = widthOrHeight;
      this.data = new Uint8ClampedArray(dataOrWidth * widthOrHeight * 4);
    } else {
      this.data = dataOrWidth;
      this.width = widthOrHeight;
      this.height = height ?? dataOrWidth.length / 4 / widthOrHeight;
    }
    if (this.data.length !== this.width * this.height * 4) {
      throw new RangeError('The data must hold width × height pixels.');
    }
  }
}

/** A linear gradient, as CanvasGradient. */
export class SoftwareGradient {
  private readonly stops: { offset: number; color: Rgba }[] = [];

  constructor(
    private readonly x0: number,
    private readonly y0: number,
    private readonly x1: number,
    private readonly y1: number,
  ) {}

  addColorStop(offset: number, color: string): void {
    this.stops.push({ offset, color: parseColor(color) });
    this.stops.sort((a, b) => a.offset - b.offset);
  }

  /** @internal The color at a point of the canvas, before the transform. */
  colorAt(x: number, y: number): Rgba {
    const dx = this.x1 - this.x0;
    const dy = this.y1 - this.y0;
    const length = dx * dx + dy * dy;
    const t = length > 0 ? Math.min(1, Math.max(0, ((x - this.x0) * dx + (y - this.y0) * dy) / length)) : 0;
    const stops = this.stops;
    if (stops.length === 0) {
      return { r: 0, g: 0, b: 0, a: 0 };
    }
    const first = stops[0] as { offset: number; color: Rgba };
    if (t <= first.offset) {
      return first.color;
    }
    for (let i = 1; i < stops.length; i++) {
      const to = stops[i] as { offset: number; color: Rgba };
      if (t <= to.offset) {
        const from = stops[i - 1] as { offset: number; color: Rgba };
        const share = to.offset > from.offset ? (t - from.offset) / (to.offset - from.offset) : 1;
        return {
          r: from.color.r + (to.color.r - from.color.r) * share,
          g: from.color.g + (to.color.g - from.color.g) * share,
          b: from.color.b + (to.color.b - from.color.b) * share,
          a: from.color.a + (to.color.a - from.color.a) * share,
        };
      }
    }
    return (stops.at(-1) as { offset: number; color: Rgba }).color;
  }
}

/** A canvas without a page, as OffscreenCanvas: its 2D context and a PNG of it. */
export class SoftwareCanvas {
  private context: SoftwareContext2D | undefined;
  private widthValue: number;
  private heightValue: number;

  constructor(width: number, height: number) {
    this.widthValue = Math.max(0, Math.trunc(width));
    this.heightValue = Math.max(0, Math.trunc(height));
  }

  get width(): number {
    return this.widthValue;
  }

  set width(value: number) {
    this.widthValue = Math.max(0, Math.trunc(value));
    this.context?.resize();
  }

  get height(): number {
    return this.heightValue;
  }

  set height(value: number) {
    this.heightValue = Math.max(0, Math.trunc(value));
    this.context?.resize();
  }

  /** The 2D context; there is no other. */
  getContext(kind: string): SoftwareContext2D | null {
    if (kind !== '2d') {
      return null;
    }
    this.context ??= new SoftwareContext2D(this);
    return this.context;
  }

  /** A PNG of the canvas. */
  convertToBlob(options: { type?: string } = {}): Promise<Blob> {
    if (options.type !== undefined && options.type !== 'image/png') {
      return Promise.reject(new TypeError(`Only PNG is supported, not ${options.type}.`));
    }
    const image = (this.getContext('2d') as SoftwareContext2D).getImageData(0, 0, this.width, this.height);
    const png = encodePng(image.data, image.width, image.height);
    return Promise.resolve(new Blob([png], { type: 'image/png' }));
  }
}

/** The 2D context of a {@link SoftwareCanvas}, as OffscreenCanvasRenderingContext2D, for what the renderer uses. */
export class SoftwareContext2D {
  /** @internal Premultiplied RGBA from 0 to 1. */
  pixels: Float32Array;
  private width: number;
  private height: number;
  private state: State = initialState();
  private readonly stack: State[] = [];
  private subpaths: { points: number[]; closed: boolean }[] = [];

  constructor(readonly canvas: SoftwareCanvas) {
    this.width = canvas.width;
    this.height = canvas.height;
    this.pixels = new Float32Array(this.width * this.height * 4);
  }

  /** @internal A new size clears the canvas and the state, as in a browser. */
  resize(): void {
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.pixels = new Float32Array(this.width * this.height * 4);
    this.state = initialState();
    this.stack.length = 0;
    this.subpaths = [];
  }

  get fillStyle(): string | SoftwareGradient {
    return this.state.fillText;
  }

  set fillStyle(value: string | SoftwareGradient) {
    this.state.fillText = value;
    this.state.fillStyle = typeof value === 'string' ? parseColor(value) : value;
  }

  get strokeStyle(): string | SoftwareGradient {
    return this.state.strokeText;
  }

  set strokeStyle(value: string | SoftwareGradient) {
    this.state.strokeText = value;
    this.state.strokeStyle = typeof value === 'string' ? parseColor(value) : value;
  }

  get lineWidth(): number {
    return this.state.lineWidth;
  }

  set lineWidth(value: number) {
    if (value > 0 && Number.isFinite(value)) {
      this.state.lineWidth = value;
    }
  }

  get lineCap(): string {
    return this.state.lineCap;
  }

  set lineCap(value: string) {
    this.state.lineCap = value;
  }

  get lineJoin(): string {
    return this.state.lineJoin;
  }

  set lineJoin(value: string) {
    this.state.lineJoin = value;
  }

  get globalAlpha(): number {
    return this.state.globalAlpha;
  }

  set globalAlpha(value: number) {
    if (value >= 0 && value <= 1) {
      this.state.globalAlpha = value;
    }
  }

  get globalCompositeOperation(): string {
    return this.state.composite;
  }

  set globalCompositeOperation(value: string) {
    if (value === 'source-over' || value === 'copy' || value === 'lighten') {
      this.state.composite = value;
    }
  }

  get imageSmoothingEnabled(): boolean {
    return this.state.imageSmoothingEnabled;
  }

  set imageSmoothingEnabled(value: boolean) {
    this.state.imageSmoothingEnabled = value;
  }

  save(): void {
    this.stack.push({ ...this.state, transform: [...this.state.transform] as Matrix });
  }

  restore(): void {
    const state = this.stack.pop();
    if (state) {
      this.state = state;
    }
  }

  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void {
    this.state.transform = [a, b, c, d, e, f];
  }

  transform(a: number, b: number, c: number, d: number, e: number, f: number): void {
    const [ta, tb, tc, td, te, tf] = this.state.transform;
    this.state.transform = [
      ta * a + tc * b,
      tb * a + td * b,
      ta * c + tc * d,
      tb * c + td * d,
      ta * e + tc * f + te,
      tb * e + td * f + tf,
    ];
  }

  beginPath(): void {
    this.subpaths = [];
  }

  moveTo(x: number, y: number): void {
    const [px, py] = this.apply(x, y);
    this.subpaths.push({ points: [px, py], closed: false });
  }

  lineTo(x: number, y: number): void {
    const [px, py] = this.apply(x, y);
    const last = this.subpaths.at(-1);
    if (last) {
      last.points.push(px, py);
    } else {
      this.subpaths.push({ points: [px, py], closed: false });
    }
  }

  closePath(): void {
    const last = this.subpaths.at(-1);
    if (last) {
      last.closed = true;
      const [x, y] = last.points;
      this.subpaths.push({ points: [x as number, y as number], closed: false });
    }
  }

  rect(x: number, y: number, width: number, height: number): void {
    this.moveTo(x, y);
    this.lineTo(x + width, y);
    this.lineTo(x + width, y + height);
    this.lineTo(x, y + height);
    this.closePath();
  }

  arc(x: number, y: number, radius: number, start: number, end: number, counterclockwise = false): void {
    const [a, b, c, d] = this.state.transform;
    const scale = Math.sqrt(Math.abs(a * d - b * c));
    const sweep = counterclockwise ? start - end : end - start;
    const turn = Math.min(Math.abs(sweep), Math.PI * 2);
    const steps = Math.max(8, Math.ceil((turn * Math.max(radius * scale, 1)) / 0.5));
    const direction = counterclockwise ? -1 : 1;
    for (let i = 0; i <= steps; i++) {
      const angle = start + (direction * turn * i) / steps;
      const px = x + radius * Math.cos(angle);
      const py = y + radius * Math.sin(angle);
      if (i === 0 && this.subpaths.length === 0) {
        this.moveTo(px, py);
      } else {
        this.lineTo(px, py);
      }
    }
  }

  fill(): void {
    const coverage = this.coverPath(this.subpaths);
    if (coverage) {
      this.paint(coverage, this.state.fillStyle);
    }
  }

  stroke(): void {
    const coverage = this.coverStroke();
    if (coverage) {
      this.paint(coverage, this.state.strokeStyle);
    }
  }

  clip(): void {
    const coverage = this.coverPath(this.subpaths);
    const mask = new Float32Array(this.width * this.height);
    if (coverage) {
      const { left, top, width, values } = coverage;
      for (let y = 0; y < coverage.height; y++) {
        for (let x = 0; x < width; x++) {
          mask[(top + y) * this.width + left + x] = values[y * width + x] as number;
        }
      }
    }
    const previous = this.state.clip;
    if (previous) {
      for (let i = 0; i < mask.length; i++) {
        mask[i] = (mask[i] as number) * (previous[i] as number);
      }
    }
    this.state.clip = mask;
  }

  fillRect(x: number, y: number, width: number, height: number): void {
    const kept = this.subpaths;
    this.subpaths = [];
    this.rect(x, y, width, height);
    const coverage = this.coverPath(this.subpaths);
    this.subpaths = kept;
    if (this.state.composite === 'copy') {
      this.clearAll();
    }
    if (coverage) {
      this.paint(coverage, this.state.fillStyle);
    }
  }

  clearRect(x: number, y: number, width: number, height: number): void {
    const kept = this.subpaths;
    this.subpaths = [];
    this.rect(x, y, width, height);
    const coverage = this.coverPath(this.subpaths);
    this.subpaths = kept;
    if (!coverage) {
      return;
    }
    const pixels = this.pixels;
    for (let row = 0; row < coverage.height; row++) {
      for (let column = 0; column < coverage.width; column++) {
        const share = coverage.values[row * coverage.width + column] as number;
        if (share > 0) {
          const at = ((coverage.top + row) * this.width + coverage.left + column) * 4;
          const keep = 1 - share;
          pixels[at] = (pixels[at] as number) * keep;
          pixels[at + 1] = (pixels[at + 1] as number) * keep;
          pixels[at + 2] = (pixels[at + 2] as number) * keep;
          pixels[at + 3] = (pixels[at + 3] as number) * keep;
        }
      }
    }
  }

  createLinearGradient(x0: number, y0: number, x1: number, y1: number): SoftwareGradient {
    return new SoftwareGradient(x0, y0, x1, y1);
  }

  getImageData(sx: number, sy: number, sw: number, sh: number): SoftwareImageData {
    const image = new SoftwareImageData(sw, sh);
    const data = image.data;
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const px = sx + x;
        const py = sy + y;
        if (px < 0 || py < 0 || px >= this.width || py >= this.height) {
          continue;
        }
        const from = (py * this.width + px) * 4;
        const to = (y * sw + x) * 4;
        const alpha = this.pixels[from + 3] as number;
        if (alpha > 0) {
          data[to] = Math.round(((this.pixels[from] as number) / alpha) * 255);
          data[to + 1] = Math.round(((this.pixels[from + 1] as number) / alpha) * 255);
          data[to + 2] = Math.round(((this.pixels[from + 2] as number) / alpha) * 255);
          data[to + 3] = Math.round(alpha * 255);
        }
      }
    }
    return image;
  }

  putImageData(image: SoftwareImageData, dx: number, dy: number): void {
    const data = image.data;
    for (let y = 0; y < image.height; y++) {
      for (let x = 0; x < image.width; x++) {
        const px = dx + x;
        const py = dy + y;
        if (px < 0 || py < 0 || px >= this.width || py >= this.height) {
          continue;
        }
        const from = (y * image.width + x) * 4;
        const to = (py * this.width + px) * 4;
        const alpha = (data[from + 3] as number) / 255;
        this.pixels[to] = ((data[from] as number) / 255) * alpha;
        this.pixels[to + 1] = ((data[from + 1] as number) / 255) * alpha;
        this.pixels[to + 2] = ((data[from + 2] as number) / 255) * alpha;
        this.pixels[to + 3] = alpha;
      }
    }
  }

  /** Draws a canvas, or a part of it, with the nearest pixel, as drawImage with 3, 5 or 9 arguments. */
  drawImage(source: SoftwareCanvas, ...numbers: number[]): void {
    const sourceContext = source.getContext('2d') as SoftwareContext2D;
    // The part of the source and the place on the canvas; the source is whole and keeps its size where left out.
    const whole = [0, 0, source.width, source.height];
    let given: number[];
    if (numbers.length === 2) {
      given = [...whole, ...numbers, source.width, source.height];
    } else if (numbers.length === 4) {
      given = [...whole, ...numbers];
    } else if (numbers.length === 8) {
      given = numbers;
    } else {
      throw new TypeError('drawImage takes 3, 5 or 9 arguments.');
    }
    const [sx, sy, sw, sh, dx, dy, dw, dh] = given as [number, number, number, number, number, number, number, number];
    if (!(sw > 0 && sh > 0 && dw !== 0 && dh !== 0)) {
      return;
    }
    if (this.state.composite === 'copy') {
      this.clearAll();
    }
    // The corners of the destination on the canvas, and the inverse of the transform for the pixel centers.
    const [a, b, c, d, e, f] = this.state.transform;
    const corners = [
      this.apply(dx, dy),
      this.apply(dx + dw, dy),
      this.apply(dx, dy + dh),
      this.apply(dx + dw, dy + dh),
    ];
    const left = Math.max(0, Math.floor(Math.min(...corners.map((p) => p[0]))));
    const right = Math.min(this.width, Math.ceil(Math.max(...corners.map((p) => p[0]))));
    const top = Math.max(0, Math.floor(Math.min(...corners.map((p) => p[1]))));
    const bottom = Math.min(this.height, Math.ceil(Math.max(...corners.map((p) => p[1]))));
    const determinant = a * d - b * c;
    if (determinant === 0 || right <= left || bottom <= top) {
      return;
    }
    const pixels = sourceContext.pixels;
    const sourceWidth = source.width;
    const alpha = this.state.globalAlpha;
    for (let y = top; y < bottom; y++) {
      for (let x = left; x < right; x++) {
        // The pixel center in the space of the drawing, then in the source.
        const cx = x + 0.5 - e;
        const cy = y + 0.5 - f;
        const ux = (d * cx - c * cy) / determinant;
        const uy = (-b * cx + a * cy) / determinant;
        const u = (ux - dx) / dw;
        const v = (uy - dy) / dh;
        if (u < 0 || v < 0 || u >= 1 || v >= 1) {
          continue;
        }
        const column = Math.floor(sx + u * sw);
        const row = Math.floor(sy + v * sh);
        if (column < 0 || row < 0 || column >= sourceWidth || row >= source.height) {
          continue;
        }
        const from = (row * sourceWidth + column) * 4;
        const share = alpha * this.clipAt(x, y);
        if (share > 0) {
          this.blend(
            (y * this.width + x) * 4,
            (pixels[from] as number) * share,
            (pixels[from + 1] as number) * share,
            (pixels[from + 2] as number) * share,
            (pixels[from + 3] as number) * share,
          );
        }
      }
    }
  }

  private apply(x: number, y: number): [number, number] {
    const [a, b, c, d, e, f] = this.state.transform;
    return [a * x + c * y + e, b * x + d * y + f];
  }

  private clipAt(x: number, y: number): number {
    const clip = this.state.clip;
    return clip ? (clip[y * this.width + x] as number) : 1;
  }

  private clearAll(): void {
    const clip = this.state.clip;
    if (!clip) {
      this.pixels.fill(0);
      return;
    }
    for (let i = 0; i < clip.length; i++) {
      const keep = 1 - (clip[i] as number);
      for (let k = 0; k < 4; k++) {
        this.pixels[i * 4 + k] = (this.pixels[i * 4 + k] as number) * keep;
      }
    }
  }

  // The share of each pixel the closed subpaths cover, nonzero: four rows of samples per pixel, and along each the
  // exact part of the pixel between the crossings.
  private coverPath(
    subpaths: readonly { points: number[]; closed: boolean }[],
  ): { left: number; top: number; width: number; height: number; values: Float32Array } | undefined {
    const edges: number[] = [];
    let minX = Number.POSITIVE_INFINITY;
    let minY = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    for (const { points } of subpaths) {
      const count = points.length / 2;
      if (count < 3) {
        continue;
      }
      for (let i = 0; i < count; i++) {
        const x0 = points[i * 2] as number;
        const y0 = points[i * 2 + 1] as number;
        const j = (i + 1) % count;
        const x1 = points[j * 2] as number;
        const y1 = points[j * 2 + 1] as number;
        if (!Number.isFinite(x0 + y0 + x1 + y1)) {
          continue;
        }
        if (y0 !== y1) {
          edges.push(x0, y0, x1, y1);
        }
        minX = Math.min(minX, x0);
        maxX = Math.max(maxX, x0);
        minY = Math.min(minY, y0);
        maxY = Math.max(maxY, y0);
      }
    }
    const left = Math.max(0, Math.floor(minX));
    const top = Math.max(0, Math.floor(minY));
    const right = Math.min(this.width, Math.ceil(maxX));
    const bottom = Math.min(this.height, Math.ceil(maxY));
    if (edges.length === 0 || right <= left || bottom <= top) {
      return undefined;
    }
    const width = right - left;
    const height = bottom - top;
    const values = new Float32Array(width * height);
    const crossings: { x: number; winding: number }[] = [];
    for (let row = top; row < bottom; row++) {
      for (let sample = 0; sample < sampleRows; sample++) {
        const y = row + (sample + 0.5) / sampleRows;
        crossings.length = 0;
        for (let i = 0; i < edges.length; i += 4) {
          const y0 = edges[i + 1] as number;
          const y1 = edges[i + 3] as number;
          if ((y0 <= y && y < y1) || (y1 <= y && y < y0)) {
            const x0 = edges[i] as number;
            const x1 = edges[i + 2] as number;
            crossings.push({ x: x0 + ((y - y0) / (y1 - y0)) * (x1 - x0), winding: y1 > y0 ? 1 : -1 });
          }
        }
        crossings.sort((p, q) => p.x - q.x);
        let winding = 0;
        for (let i = 0; i < crossings.length - 1; i++) {
          winding += (crossings[i] as { x: number; winding: number }).winding;
          if (winding !== 0) {
            const from = Math.max(left, (crossings[i] as { x: number }).x);
            const to = Math.min(right, (crossings[i + 1] as { x: number }).x);
            addSpan(values, (row - top) * width, left, from, to, 1 / sampleRows);
          }
        }
      }
    }
    return { left, top, width, height, values };
  }

  // The share of each pixel within half the line width of a segment, smoothed over one pixel; the segments of one
  // stroke together, so that they do not add up where they meet.
  private coverStroke():
    { left: number; top: number; width: number; height: number; values: Float32Array } | undefined {
    const [a, b, c, d] = this.state.transform;
    const half = (this.state.lineWidth * Math.sqrt(Math.abs(a * d - b * c))) / 2;
    const segments: number[] = [];
    let minX = Number.POSITIVE_INFINITY;
    let minY = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    for (const { points, closed } of this.subpaths) {
      const count = points.length / 2;
      const last = closed ? count : count - 1;
      for (let i = 0; i < last; i++) {
        const j = (i + 1) % count;
        const x0 = points[i * 2] as number;
        const y0 = points[i * 2 + 1] as number;
        const x1 = points[j * 2] as number;
        const y1 = points[j * 2 + 1] as number;
        if (!Number.isFinite(x0 + y0 + x1 + y1)) {
          continue;
        }
        segments.push(x0, y0, x1, y1);
        minX = Math.min(minX, x0, x1);
        maxX = Math.max(maxX, x0, x1);
        minY = Math.min(minY, y0, y1);
        maxY = Math.max(maxY, y0, y1);
      }
    }
    const reach = half + 1;
    const left = Math.max(0, Math.floor(minX - reach));
    const top = Math.max(0, Math.floor(minY - reach));
    const right = Math.min(this.width, Math.ceil(maxX + reach));
    const bottom = Math.min(this.height, Math.ceil(maxY + reach));
    if (segments.length === 0 || right <= left || bottom <= top) {
      return undefined;
    }
    const width = right - left;
    const height = bottom - top;
    const values = new Float32Array(width * height);
    for (let i = 0; i < segments.length; i += 4) {
      const x0 = segments[i] as number;
      const y0 = segments[i + 1] as number;
      const x1 = segments[i + 2] as number;
      const y1 = segments[i + 3] as number;
      const sx = Math.max(left, Math.floor(Math.min(x0, x1) - reach));
      const ex = Math.min(right, Math.ceil(Math.max(x0, x1) + reach));
      const sy = Math.max(top, Math.floor(Math.min(y0, y1) - reach));
      const ey = Math.min(bottom, Math.ceil(Math.max(y0, y1) + reach));
      const dx = x1 - x0;
      const dy = y1 - y0;
      const length = dx * dx + dy * dy;
      for (let y = sy; y < ey; y++) {
        const py = y + 0.5;
        for (let x = sx; x < ex; x++) {
          const px = x + 0.5;
          const t = length > 0 ? Math.min(1, Math.max(0, ((px - x0) * dx + (py - y0) * dy) / length)) : 0;
          const qx = px - (x0 + t * dx);
          const qy = py - (y0 + t * dy);
          const share = Math.min(1, Math.max(0, half + 0.5 - Math.sqrt(qx * qx + qy * qy)));
          const at = (y - top) * width + (x - left);
          if (share > (values[at] as number)) {
            values[at] = share;
          }
        }
      }
    }
    return { left, top, width, height, values };
  }

  private paint(
    coverage: { left: number; top: number; width: number; height: number; values: Float32Array },
    style: Paint,
  ): void {
    const gradient = style instanceof SoftwareGradient ? style : undefined;
    const solid = gradient ? black : (style as Rgba);
    // A gradient is given before the transform; its colors follow the pixel centers mapped back.
    const [a, b, c, d, e, f] = this.state.transform;
    const determinant = a * d - b * c;
    const alpha = this.state.globalAlpha;
    for (let row = 0; row < coverage.height; row++) {
      const y = coverage.top + row;
      for (let column = 0; column < coverage.width; column++) {
        const share = coverage.values[row * coverage.width + column] as number;
        if (share <= 0) {
          continue;
        }
        const x = coverage.left + column;
        let color = solid;
        if (gradient && determinant !== 0) {
          const cx = x + 0.5 - e;
          const cy = y + 0.5 - f;
          color = gradient.colorAt((d * cx - c * cy) / determinant, (-b * cx + a * cy) / determinant);
        }
        const weight = share * alpha * this.clipAt(x, y);
        const sourceAlpha = color.a * weight;
        if (sourceAlpha > 0 || this.state.composite === 'copy') {
          this.blend(
            (y * this.width + x) * 4,
            (color.r / 255) * sourceAlpha,
            (color.g / 255) * sourceAlpha,
            (color.b / 255) * sourceAlpha,
            sourceAlpha,
          );
        }
      }
    }
  }

  // One pixel, premultiplied: source over, a copy, or the lighter of both colors.
  private blend(at: number, r: number, g: number, b: number, a: number): void {
    const pixels = this.pixels;
    const dr = pixels[at] as number;
    const dg = pixels[at + 1] as number;
    const db = pixels[at + 2] as number;
    const da = pixels[at + 3] as number;
    switch (this.state.composite) {
      case 'copy':
        pixels[at] = r;
        pixels[at + 1] = g;
        pixels[at + 2] = b;
        pixels[at + 3] = a;
        return;
      case 'lighten':
        pixels[at] = r * (1 - da) + dr * (1 - a) + Math.max(r * da, dr * a);
        pixels[at + 1] = g * (1 - da) + dg * (1 - a) + Math.max(g * da, dg * a);
        pixels[at + 2] = b * (1 - da) + db * (1 - a) + Math.max(b * da, db * a);
        pixels[at + 3] = a + da * (1 - a);
        return;
      default:
        pixels[at] = r + dr * (1 - a);
        pixels[at + 1] = g + dg * (1 - a);
        pixels[at + 2] = b + db * (1 - a);
        pixels[at + 3] = a + da * (1 - a);
    }
  }
}

function initialState(): State {
  return {
    transform: [1, 0, 0, 1, 0, 0],
    fillStyle: black,
    strokeStyle: black,
    fillText: '#000000',
    strokeText: '#000000',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    globalAlpha: 1,
    composite: 'source-over',
    imageSmoothingEnabled: true,
    clip: undefined,
  };
}

// Adds the part of each pixel of a row between two crossings, weighted by the share of one sample row.
function addSpan(values: Float32Array, rowStart: number, left: number, from: number, to: number, weight: number): void {
  if (!(to > from)) {
    return;
  }
  const first = Math.floor(from);
  const last = Math.floor(to);
  if (first === last) {
    values[rowStart + first - left] = (values[rowStart + first - left] as number) + (to - from) * weight;
    return;
  }
  values[rowStart + first - left] = (values[rowStart + first - left] as number) + (first + 1 - from) * weight;
  for (let x = first + 1; x < last; x++) {
    values[rowStart + x - left] = (values[rowStart + x - left] as number) + weight;
  }
  if (to > last && rowStart + last - left < values.length) {
    values[rowStart + last - left] = (values[rowStart + last - left] as number) + (to - last) * weight;
  }
}

/** A CSS color of the forms the renderer writes: rgb(), rgba() and #rrggbb or #rrggbbaa. */
export function parseColor(text: string): Rgba {
  const value = text.trim();
  const call = /^rgba?\(([^)]*)\)$/u.exec(value);
  if (call) {
    const parts = (call[1] ?? '').split(',').map((part) => Number.parseFloat(part));
    return { r: parts[0] ?? 0, g: parts[1] ?? 0, b: parts[2] ?? 0, a: parts[3] ?? 1 };
  }
  if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/iu.test(value)) {
    const number = (start: number): number => Number.parseInt(value.slice(start, start + 2), 16);
    return { r: number(1), g: number(3), b: number(5), a: value.length === 9 ? number(7) / 255 : 1 };
  }
  return black;
}
