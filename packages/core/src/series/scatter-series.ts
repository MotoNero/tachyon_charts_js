// One marker for every finite point of a data source (ScatterSeries of the .NET version, without the density map,
// which comes with the color axis).
import type { Axis } from '../axes/axis';
import type { ColorAxis } from '../axes/color-axis';
import {
  collectSourcePoints,
  findNearest,
  collectSourceLabels,
  readSourcePoint,
  type FoundPoint,
  type HitTestMode,
  type SelectionArea,
} from '../hit-testing/hit-test';
import type { ValueLabel } from '../pipeline/value-label';
import { emptySnapshot, type DataSnapshot, type PointSource } from '../data/source';
import { DoubleRange } from '../numerics/range';
import type { AxisScaling } from '../numerics/scaling';
import type { CommandList, MarkerShape, MarkerStyle } from '../render/commands';
import type { RenderDevice } from '../render/device';
import { packRgba8, type Rgba8 } from '../render/types';
import { ChartSeries, type SeriesFrame } from '../pipeline/chart-series';
import { DensityRaster } from './density-raster';
import { DataRanges, originOf, VertexBuffer } from './line-series';
import { pointTable, type CsvTable } from '../pipeline/csv-table';

const f = Math.fround;
const largest = 3.4028234663852886e38;
const shapes: ReadonlySet<MarkerShape> = new Set(['circle', 'square', 'triangle', 'diamond', 'cross', 'plus']);

/** How a scatter series shows its points: `auto` switches to the density map when the plot is full of points. */
export type ScatterMode = 'auto' | 'markers' | 'density';

const scatterModes: ReadonlySet<ScatterMode> = new Set(['auto', 'markers', 'density']);
// The points sampled to tell the visible density, and the share of the threshold at which the density map ends again.
const densitySampleCount = 65536;
const densityReturn = 0.8;

/**
 * One marker for every finite point of a data source. With a {@link ScatterSeries.densityAxis}, a plot full of points
 * switches from markers to a density map: the points counted per pixel, colored by the axis. Colors and sizes per point are optional; when given, they have
 * as many entries as the source has points, and changing their content needs the property set again.
 */
export class ScatterSeries extends ChartSeries {
  private fillColor: Rgba8 = { r: 80, g: 170, b: 240, a: 255 };
  private outlineColor: Rgba8 = { r: 20, g: 50, b: 70, a: 255 };
  private diameter = 7;
  private outline = 1;
  private markerShape: MarkerShape = 'circle';
  private colors: readonly Rgba8[] | undefined;
  private sizes: ArrayLike<number> | undefined;
  private appearance = 0;
  private instancesChanged = 0;
  private readonly view: DataSnapshot = emptySnapshot();
  private readonly ranges: DataRanges;
  private instances = new Float32Array(0);
  private count = 0;
  private uploadedData = -1;
  private uploadedInstances = -1;
  private device: RenderDevice | undefined;
  private readonly gpu = new VertexBuffer();
  private readonly density = new DensityRaster();
  private ownDensityAxis: ColorAxis | undefined;
  private scatterMode: ScatterMode = 'auto';
  private threshold = 1;
  private densityActive = false;
  private estimateVersion = -1;
  private readonly estimateFrame = new Float64Array(6);

  constructor(
    /** The data. */
    readonly source: PointSource,
    xAxis: Axis,
    yAxis: Axis,
  ) {
    super(xAxis, yAxis);
    this.ranges = new DataRanges(source);
  }

  /** The fill color of all markers without colors per point. */
  get color(): Rgba8 {
    return this.fillColor;
  }

  set color(value: Rgba8) {
    this.fillColor = value;
    this.instanceChanged();
  }

  /** The diameter in device-independent units of markers without sizes per point. */
  get size(): number {
    return this.diameter;
  }

  set size(value: number) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new RangeError(`The marker size must be positive and finite, not ${String(value)}.`);
    }
    this.diameter = value;
    this.instanceChanged();
  }

  /** The shape of the markers. */
  get shape(): MarkerShape {
    return this.markerShape;
  }

  set shape(value: MarkerShape) {
    if (!shapes.has(value)) {
      throw new RangeError(`"${value}" is no marker shape.`);
    }
    this.markerShape = value;
    this.appearance++;
  }

  /** The width of the border in device-independent units; 0 for none. */
  get borderThickness(): number {
    return this.outline;
  }

  set borderThickness(value: number) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`The border thickness must be finite and not negative, not ${String(value)}.`);
    }
    this.outline = value;
    this.appearance++;
  }

  /** The color of the border. */
  get borderColor(): Rgba8 {
    return this.outlineColor;
  }

  set borderColor(value: Rgba8) {
    this.outlineColor = value;
    this.appearance++;
  }

  /** Fill colors per point; `undefined` uses {@link ScatterSeries.color}. */
  get pointColors(): readonly Rgba8[] | undefined {
    return this.colors;
  }

  set pointColors(value: readonly Rgba8[] | undefined) {
    this.colors = value;
    this.instanceChanged();
  }

  /** Diameters per point in device-independent units; `undefined` uses {@link ScatterSeries.size}. */
  get pointSizes(): ArrayLike<number> | undefined {
    return this.sizes;
  }

  set pointSizes(value: ArrayLike<number> | undefined) {
    this.sizes = value;
    this.instanceChanged();
  }

  /** The scale of the density map, or `undefined` to always draw markers; it belongs to a pane of the chart. */
  get densityAxis(): ColorAxis | undefined {
    return this.ownDensityAxis;
  }

  set densityAxis(value: ColorAxis | undefined) {
    this.ownDensityAxis = value;
    this.instanceChanged();
  }

  /** How the points show; `auto` by default. */
  get mode(): ScatterMode {
    return this.scatterMode;
  }

  set mode(value: ScatterMode) {
    if (!scatterModes.has(value)) {
      throw new RangeError(`"${value}" is no scatter mode.`);
    }
    this.scatterMode = value;
    this.estimateVersion = -1;
    this.instanceChanged();
  }

  /** The visible points per pixel from which the mode `auto` shows the density; 1 by default. */
  get densityThreshold(): number {
    return this.threshold;
  }

  set densityThreshold(value: number) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new RangeError(`The threshold must be positive, not ${String(value)}.`);
    }
    this.threshold = value;
    this.estimateVersion = -1;
    this.instanceChanged();
  }

  /** Whether the last frame showed the density. */
  get isDensityActive(): boolean {
    return this.densityActive;
  }

  /** {@inheritDoc ChartSeries.colorAxis} */
  override get colorAxis(): ColorAxis | undefined {
    return this.ownDensityAxis;
  }

  /** {@inheritDoc ChartSeries.colorRange} */
  override colorRange(): DoubleRange | undefined {
    // Pixels without a point stay below the range, which lets a transparent color show the plot.
    return this.densityActive && this.density.maximum > 0
      ? new DoubleRange(1, Math.max(this.density.maximum, 2))
      : undefined;
  }

  /** {@inheritDoc ChartSeries.accentColor} */
  override get accentColor(): Rgba8 {
    return this.fillColor;
  }

  /** The visible data as a table for a CSV file: x and y. */
  override csvTable(): CsvTable | undefined {
    return pointTable(this.source, this.xAxis, this.yAxis);
  }

  /** {@inheritDoc ChartSeries.version} */
  get version(): number {
    return this.source.version + this.appearance + this.instancesChanged;
  }

  /** {@inheritDoc ChartSeries.drawnPointCount} */
  override get drawnPointCount(): number {
    return this.densityActive ? this.view.count : this.count;
  }

  /** {@inheritDoc ChartSeries.findPoint} */
  override findPoint(
    frame: SeriesFrame,
    pixelX: number,
    pixelY: number,
    maximumDistance: number,
    mode: HitTestMode,
  ): FoundPoint | undefined {
    return findNearest(this.source, originOf(this.xAxis), frame, pixelX, pixelY, maximumDistance, mode);
  }

  /** {@inheritDoc ChartSeries.collectPoints} */
  override collectPoints(frame: SeriesFrame, area: SelectionArea, indices: number[]): void {
    collectSourcePoints(this.source, originOf(this.xAxis), frame, area, indices);
  }

  /** {@inheritDoc ChartSeries.sourcePointCount} */
  override get sourcePointCount(): number {
    return this.source.metadata.count;
  }

  /** {@inheritDoc ChartSeries.readPoint} */
  override readPoint(index: number): { x: number; y: number } | undefined {
    return readSourcePoint(this.source, originOf(this.xAxis), index);
  }

  /** {@inheritDoc ChartSeries.latestValue} */
  override latestValue(): number | undefined {
    const value = this.source.latest();
    return value !== undefined && Number.isFinite(value) ? value : undefined;
  }

  /** {@inheritDoc ChartSeries.collectValueLabels} */
  override collectValueLabels(x: DoubleRange, y: DoubleRange, labels: ValueLabel[]): void {
    collectSourceLabels(this.source, originOf(this.xAxis), x, y, labels);
  }

  /** {@inheritDoc ChartSeries.dataRange} */
  override dataRange(axis: 'x' | 'y'): DoubleRange | undefined {
    return this.ranges.of(axis, this.xAxis);
  }

  /** {@inheritDoc ChartSeries.takeSnapshot} */
  override takeSnapshot(): void {
    this.source.snapshotInto(this.view);
  }

  /** {@inheritDoc ChartSeries.prepare} */
  override prepare(device: RenderDevice, frame: SeriesFrame): void {
    const snapshot = this.view;
    const axis = this.ownDensityAxis;
    if (axis && this.chooseDensity(frame)) {
      this.densityActive = true;
      this.density.update(device, frame, snapshot, originOf(this.xAxis), this.xAxis.scaling, this.yAxis.scaling);
      this.density.updateTable(device, axis);
      return;
    }
    this.densityActive = false;
    if (
      this.device === device &&
      this.uploadedData === snapshot.version &&
      this.uploadedInstances === this.instancesChanged
    ) {
      return;
    }
    if (this.device !== device) {
      this.gpu.dispose();
      this.device = device;
    }
    this.fill(snapshot);
    if (this.count > 0) {
      this.gpu.ensure(device, this.count * 16).write(0, this.instances.subarray(0, this.count * 4));
    }
    this.uploadedData = snapshot.version;
    this.uploadedInstances = this.instancesChanged;
  }

  /** {@inheritDoc ChartSeries.releaseResources} */
  override releaseResources(): void {
    this.dispose();
  }

  /** Frees the buffer on the GPU; the next frame makes it again. */
  dispose(): void {
    this.gpu.dispose();
    this.density.releaseResources();
    this.device = undefined;
  }

  /** {@inheritDoc ChartSeries.draw} */
  draw(commands: CommandList, frame: SeriesFrame): void {
    if (this.densityActive && this.ownDensityAxis) {
      this.density.draw(commands, frame, this.ownDensityAxis);
      return;
    }
    const buffer = this.gpu.buffer;
    if (!buffer || this.count === 0) {
      return;
    }
    const style: MarkerStyle = {
      shape: this.markerShape,
      borderWidthInPixels: f(this.outline * frame.dpiScale),
      borderColor: this.outlineColor,
      scaleX: f(frame.x.pixelsPerUnit),
      scaleY: f(frame.y.pixelsPerUnit),
      offsetX: f(frame.x.toPixelLinear(0)),
      offsetY: f(frame.y.toPixelLinear(0)),
      sizeScale: f(frame.dpiScale),
      clip: frame.bounds,
    };
    commands.drawMarkers(buffer, 0, this.count, style);
  }

  // A sample tells the visible density without touching all points. Between the two limits the mode stays, so that a
  // view at the threshold does not flicker.
  private chooseDensity(frame: SeriesFrame): boolean {
    if (this.scatterMode !== 'auto') {
      return this.scatterMode === 'density';
    }
    const snapshot = this.view;
    const bounds = frame.bounds;
    const last = this.estimateFrame;
    const scaleX = frame.x.pixelsPerUnit;
    const scaleY = frame.y.pixelsPerUnit;
    const offsetX = frame.x.toPixelLinear(0);
    const offsetY = frame.y.toPixelLinear(0);
    if (
      this.estimateVersion === snapshot.version &&
      last[0] === scaleX &&
      last[1] === scaleY &&
      last[2] === offsetX &&
      last[3] === offsetY &&
      last[4] === bounds.width &&
      last[5] === bounds.height
    ) {
      return this.densityActive;
    }
    const stride = Math.max(Math.trunc(snapshot.count / densitySampleCount), 1);
    const origin = originOf(this.xAxis);
    let inside = 0;
    for (let i = 0; i < snapshot.count; i += stride) {
      const pixelX = frame.x.toPixel((snapshot.x[i] as number) - origin);
      const pixelY = frame.y.toPixel(snapshot.y[i] as number);
      if (
        pixelX >= bounds.x &&
        pixelY >= bounds.y &&
        pixelX < bounds.x + bounds.width &&
        pixelY < bounds.y + bounds.height
      ) {
        inside++;
      }
    }
    const density = (inside * stride) / Math.max(bounds.width * bounds.height, 1);
    this.estimateVersion = snapshot.version;
    last[0] = scaleX;
    last[1] = scaleY;
    last[2] = offsetX;
    last[3] = offsetY;
    last[4] = bounds.width;
    last[5] = bounds.height;
    return density >= this.threshold * (this.densityActive ? densityReturn : 1);
  }

  private instanceChanged(): void {
    this.instancesChanged++;
  }

  private fill(snapshot: DataSnapshot): void {
    const points = snapshot.count;
    this.checkStyleData(points);
    if (this.instances.length < points * 4) {
      this.instances = new Float32Array(points * 4);
    }
    const words = new Uint32Array(this.instances.buffer);
    const origin = originOf(this.xAxis);
    const fallback = packRgba8(this.fillColor);
    this.count = 0;
    for (let i = 0; i < points; i++) {
      // The GPU maps linearly, so a nonlinear scale is part of the stored position.
      const x = forward(this.xAxis.scaling, (snapshot.x[i] as number) - origin);
      const y = forward(this.yAxis.scaling, snapshot.y[i] as number);
      const size = f(this.sizes ? (this.sizes[i] as number) : this.diameter);
      if (!Number.isFinite(size) || size <= 0) {
        throw new RangeError(`Point size ${String(i)} must be positive and finite.`);
      }
      if (fitsFloat(x) && fitsFloat(y)) {
        const at = this.count * 4;
        this.instances[at] = x;
        this.instances[at + 1] = y;
        this.instances[at + 2] = size;
        words[at + 3] = this.colors ? packRgba8(this.colors[i] as Rgba8) : fallback;
        this.count++;
      }
    }
  }

  private checkStyleData(points: number): void {
    if (this.colors && this.colors.length !== points) {
      throw new RangeError(`There are ${String(this.colors.length)} point colors for ${String(points)} points.`);
    }
    if (this.sizes && this.sizes.length !== points) {
      throw new RangeError(`There are ${String(this.sizes.length)} point sizes for ${String(points)} points.`);
    }
  }
}

function forward(scaling: AxisScaling | undefined, value: number): number {
  return scaling ? scaling.forward(value) : value;
}

/** Whether a value has a place in a float32 buffer. */
function fitsFloat(value: number): boolean {
  return Number.isFinite(value) && Math.abs(value) <= largest;
}
