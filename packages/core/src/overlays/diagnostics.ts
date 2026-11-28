// The numbers of the frames in the corner of the plot, as FrameDiagnostics and ShowDiagnostics of the .NET version:
// frames per second, the median and the 99th percentile of the time between frames, the time of the CPU, draw calls,
// points and uploads per frame and the backend; four times a second anew, and series may add lines of their own.
import { DipRect } from '../layout/chart-layout';
import { ChartOverlay, type OverlayCanvas } from './chart-overlay';

/** What the diagnostics read from their chart. */
export interface DiagnosedChart {
  /** The series, with the points of their data. */
  readonly series: readonly { readonly sourcePointCount: number }[];
  /** The points the series drew in the last frame. */
  readonly drawnPointCount: number;
}

const intervals = 256;
const updateMilliseconds = 250;
const margin = 6;

/** The diagnostics a chart shows while its `showDiagnostics` is on; the chart records its frames. */
export class DiagnosticsOverlay extends ChartOverlay {
  private readonly gaps = new Float64Array(intervals);
  private readonly sorted = new Float64Array(intervals);
  private windowStart = -1;
  private lastFrame = -1;
  private gapCount = 0;
  private nextGap = 0;
  private frames = 0;
  private cpu = 0;
  private drawCalls = 0;
  private uploads = 0;
  private shown: string[] = [];
  private lastDrawCalls = -1;
  private lastUploads = -1;
  private backend = '';

  /** @param chart - The chart whose frames it shows. */
  constructor(private readonly chart: DiagnosedChart) {
    super();
  }

  /** The lines shown, newest first written; empty until the first quarter second has passed. */
  get lines(): readonly string[] {
    return this.shown;
  }

  /** {@inheritDoc ChartOverlay.version} */
  override get version(): number {
    // A new frame each quarter second, so that the numbers move while nothing else does.
    return super.version + Math.floor(now() / updateMilliseconds);
  }

  /**
   * @internal Records a frame: when it started, the time the CPU spent on it, and the draw calls and uploaded bytes of
   * the device so far; a frame counts the difference to the one before, since a device in a worker reports late.
   * @param backend - The backend and adapter of the device.
   */
  record(start: number, cpu: number, drawCallsSoFar: number, uploadsSoFar: number, backend: string): void {
    const drawCalls = this.lastDrawCalls < 0 ? 0 : Math.max(0, drawCallsSoFar - this.lastDrawCalls);
    const uploads = this.lastUploads < 0 ? 0 : Math.max(0, uploadsSoFar - this.lastUploads);
    this.lastDrawCalls = drawCallsSoFar;
    this.lastUploads = uploadsSoFar;
    if (this.windowStart < 0) {
      this.windowStart = start;
    }
    // A pause longer than a second is waiting for data, not a slow frame.
    const gap = start - this.lastFrame;
    if (this.lastFrame >= 0 && gap < 1000) {
      this.gaps[this.nextGap] = gap;
      this.nextGap = (this.nextGap + 1) % intervals;
      this.gapCount = Math.min(this.gapCount + 1, intervals);
    }
    this.lastFrame = start;
    this.frames++;
    this.cpu += cpu;
    this.drawCalls += drawCalls;
    this.uploads += uploads;
    this.backend = backend;
    if (start >= this.windowStart + updateMilliseconds) {
      this.update(start);
    }
  }

  /** {@inheritDoc ChartOverlay.draw} */
  draw(canvas: OverlayCanvas): void {
    const lines = this.shown;
    if (lines.length === 0) {
      return;
    }
    const plot = canvas.layout.plotArea;
    const size = canvas.labelSize;
    const lineHeight = canvas.lineHeight(size);
    let width = 0;
    for (const line of lines) {
      width = Math.max(width, canvas.measureWidth(line, size));
    }
    const colors = canvas.colors;
    canvas.fillRectangle(
      new DipRect(plot.x + margin, plot.y + margin, width + 2 * margin, lineHeight * lines.length + margin),
      { ...colors.background, a: 225 },
    );
    lines.forEach((line, i) => {
      canvas.drawText(line, plot.x + 2 * margin, plot.y + margin + lineHeight * (i + 1), size, colors.text);
    });
  }

  // The lines of the window that ended, as FrameDiagnostics.Update of the .NET version.
  private update(time: number): void {
    const seconds = Math.max((time - this.windowStart) / 1000, 1e-6);
    const frames = Math.max(this.frames, 1);
    const lines = [`FPS ${format(this.frames / seconds, 0)}`];
    if (this.gapCount > 0) {
      const sorted = this.sorted.subarray(0, this.gapCount);
      sorted.set(this.gaps.subarray(0, this.gapCount));
      sorted.sort();
      lines.push(
        `Frame p50 ${format(sorted[Math.floor((sorted.length - 1) / 2)] ?? 0, 2)} ms`,
        `Frame p99 ${format(sorted[Math.floor((sorted.length - 1) * 0.99)] ?? 0, 2)} ms`,
      );
    }
    let sourcePoints = 0;
    for (const series of this.chart.series) {
      sourcePoints += series.sourcePointCount;
    }
    lines.push(
      `CPU ${format(this.cpu / frames, 2)} ms per frame`,
      `Draw calls ${format(this.drawCalls / frames, 0)}`,
      `Points drawn ${format(this.chart.drawnPointCount, 0)}`,
      `Points in data ${format(sourcePoints, 0)}`,
      `Upload ${format(this.uploads / frames, 0)} B per frame`,
      this.backend,
    );
    this.shown = lines;
    this.windowStart = time;
    this.frames = 0;
    this.cpu = 0;
    this.drawCalls = 0;
    this.uploads = 0;
    this.changed();
  }
}

// The clock of the page or the worker; the core knows no DOM, so it is looked up.
const clock = (globalThis as { performance?: { now(): number } }).performance;

/** @internal Milliseconds of a clock that only goes forward. */
export function now(): number {
  return clock ? clock.now() : Date.now();
}

// A number with a dot and groups of thousands by a comma, as the .NET version writes them in the invariant culture.
function format(value: number, digits: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
