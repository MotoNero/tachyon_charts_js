// The density map of a scatter, as DensityRaster of the .NET version: the points counted per pixel of the plot into a
// texture of floats, drawn as a raster in the colormap of a color axis. The counting runs on the CPU over the
// snapshot, in float32 as the .NET version maps the points, and only again when the data or the frame changed.
import type { ColorAxis } from '../axes/color-axis';
import type { DataSnapshot } from '../data/source';
import type { AxisScaling } from '../numerics/scaling';
import type { SeriesFrame } from '../pipeline/chart-series';
import type { CommandList } from '../render/commands';
import type { RenderDevice } from '../render/device';
import type { GpuTexture } from '../render/resources';
import type { Colormap } from './colormap';

const f = Math.fround;

/** @internal The counts of a scatter per pixel and their texture. */
export class DensityRaster {
  /** The highest count of the last binning. */
  maximum = 0;
  /** The points that fell into the plot at the last binning. */
  count = 0;
  private device: RenderDevice | undefined;
  private texture: GpuTexture | undefined;
  private table: GpuTexture | undefined;
  private tableMap: Colormap | undefined;
  private bins = new Float32Array(0);
  private binnedVersion = -1;
  // The mapping of the last binning: scale and offset of X and Y, width and height.
  private readonly binnedFrame = new Float64Array(6);
  private readonly nextFrame = new Float64Array(6);

  /** Counts the points of the snapshot per pixel, unless data and frame are those of the last time. */
  update(
    device: RenderDevice,
    frame: SeriesFrame,
    snapshot: DataSnapshot,
    origin: number,
    xScaling: AxisScaling | undefined,
    yScaling: AxisScaling | undefined,
  ): void {
    if (this.device !== device) {
      this.releaseResources();
      this.device = device;
    }
    const bounds = frame.bounds;
    const width = Math.max(Math.trunc(bounds.width), 1);
    const height = Math.max(Math.trunc(bounds.height), 1);
    if (this.texture?.size.width !== width || this.texture.size.height !== height) {
      this.texture?.dispose();
      this.texture = device.createTexture({ size: { width, height }, format: 'r32float' });
      this.binnedVersion = -1;
    }
    // The mapping of this frame: scale and offset of X and Y, width and height; the same as last time counts nothing.
    const next = this.nextFrame;
    next[0] = f(frame.x.pixelsPerUnit);
    next[1] = f(frame.y.pixelsPerUnit);
    next[2] = f(frame.x.toPixelLinear(0) - bounds.x);
    next[3] = f(frame.y.toPixelLinear(0) - bounds.y);
    next[4] = width;
    next[5] = height;
    if (this.binnedVersion === snapshot.version && sameValues(this.binnedFrame, next)) {
      return;
    }
    this.countPoints(snapshot, origin, xScaling, yScaling);
    this.texture.write(new Uint8Array(this.bins.buffer, this.bins.byteOffset, this.bins.byteLength));
    this.binnedVersion = snapshot.version;
    this.binnedFrame.set(next);
  }

  // The points per pixel of the mapping in nextFrame, their highest count and how many fell into the plot.
  private countPoints(
    snapshot: DataSnapshot,
    origin: number,
    xScaling: AxisScaling | undefined,
    yScaling: AxisScaling | undefined,
  ): void {
    const [scaleX = 0, scaleY = 0, offsetX = 0, offsetY = 0, width = 1, height = 1] = this.nextFrame;
    const length = width * height;
    if (this.bins.length === length) {
      this.bins.fill(0);
    } else {
      this.bins = new Float32Array(length);
    }
    const bins = this.bins;
    const xs = snapshot.x;
    const ys = snapshot.y;
    let maximum = 0;
    let inside = 0;
    for (let i = 0; i < snapshot.count; i++) {
      const x = forward(xScaling, (xs[i] as number) - origin);
      const y = forward(yScaling, ys[i] as number);
      // One rounding, as the fused multiply and add of the GPU: the product of two float32 is exact in a double.
      const pixelX = f(f(x) * scaleX + offsetX);
      const pixelY = f(f(y) * scaleY + offsetY);
      if (pixelX >= 0 && pixelY >= 0 && pixelX < width && pixelY < height) {
        const at = Math.trunc(pixelY) * width + Math.trunc(pixelX);
        const bin = (bins[at] as number) + 1;
        bins[at] = bin;
        inside++;
        maximum = Math.max(maximum, bin);
      }
    }
    this.maximum = maximum;
    this.count = inside;
  }

  /** Writes the colormap of the axis into its texture when it changed. */
  updateTable(device: RenderDevice, axis: ColorAxis): void {
    const map = axis.colormap;
    if (this.table && this.tableMap === map) {
      return;
    }
    this.table?.dispose();
    this.table = device.createTexture({ size: { width: map.entries.length, height: 1 }, format: 'rgba8unorm' });
    this.table.write(map.toBytes());
    this.tableMap = map;
  }

  /** Draws the counts over the plot. */
  draw(commands: CommandList, frame: SeriesFrame, axis: ColorAxis): void {
    if (this.texture && this.table) {
      commands.drawRaster(this.texture, this.table, frame.bounds, axis.rasterStyle());
    }
  }

  /** Frees the textures; the next frame counts again. */
  releaseResources(): void {
    this.texture?.dispose();
    this.table?.dispose();
    this.texture = undefined;
    this.table = undefined;
    this.tableMap = undefined;
    this.device = undefined;
    this.binnedVersion = -1;
  }
}

function forward(scaling: AxisScaling | undefined, value: number): number {
  return scaling ? scaling.forward(value) : value;
}

function sameValues(a: Float64Array, b: Float64Array): boolean {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}
