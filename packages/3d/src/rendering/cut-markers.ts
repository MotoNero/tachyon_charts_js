// The markers of a 3D chart in the 2D chart of its cut, as CutMarkerOverlay and CutMarkerModifier of the .NET version:
// a marker set by a click in the 3D chart shows on the line below, and Ctrl and a click on the line sets one there.
import {
  ChartModifier,
  ChartOverlay,
  InputModifiers,
  roundHalfEven,
  type Axis,
  type ChartSurface,
  type KeyInputEvent,
  type ModifierResult,
  type OverlayCanvas,
  type Point,
  type PointerInputEvent,
} from '@tachyon-charts/core';
import type { CutCurveFeed } from '../scene/cut-feed';
import { markerColor } from '../scene/spectrum-links';

const size = 6;
const reach = 10;
const clickReach = 4;

/** Draws the markers of the 3D chart on the line of a cut: a small triangle above each with its number. */
export class CutMarkerOverlay extends ChartOverlay {
  /**
   * @param feed - The cut whose markers show.
   * @param xAxis - The axis along the cut.
   * @param yAxis - The axis of the values.
   */
  constructor(
    private readonly feed: CutCurveFeed,
    private readonly xAxis: Axis,
    private readonly yAxis: Axis,
  ) {
    super();
  }

  /** The overlay for the first axes of a chart. */
  static for(feed: CutCurveFeed, chart: ChartSurface): CutMarkerOverlay {
    const x = chart.horizontalAxes[0];
    const y = chart.panes[0]?.axes[0];
    if (!x || !y) {
      throw new RangeError('The chart needs a horizontal and a vertical axis.');
    }
    return new CutMarkerOverlay(feed, x, y);
  }

  /** Grows when the overlay or the markers change. */
  override get version(): number {
    return super.version + this.feed.version;
  }

  /** Draws the markers. */
  override draw(canvas: OverlayCanvas): void {
    for (const marker of this.feed.markers) {
      const x = canvas.positionOf(this.xAxis, marker.along);
      const y = canvas.positionOf(this.yAxis, marker.value);
      if (x === undefined || y === undefined) {
        continue;
      }
      canvas.fillTriangle(
        { x, y },
        { x: x - size, y: y - size * 1.5 },
        { x: x + size, y: y - size * 1.5 },
        markerColor,
      );
      canvas.drawText(
        String(marker.number),
        roundHalfEven(x - 3),
        roundHalfEven(y - size * 2),
        canvas.labelSize,
        markerColor,
      );
    }
  }
}

/** Ctrl and a click on the 2D chart of a cut set a marker there or remove the one next to it; Delete removes the newest. */
export class CutMarkerModifier extends ChartModifier {
  /** The priority of this modifier unless another is given: before panning, which would take the click. */
  static readonly defaultPriority = 26;
  private pressed: Point | undefined;

  /** @param feed - The cut whose markers change. */
  constructor(private readonly feed: CutCurveFeed) {
    super(CutMarkerModifier.defaultPriority);
  }

  /** Takes Ctrl and a click on the chart. */
  override onPointer(input: PointerInputEvent): ModifierResult {
    if (
      input.kind === 'pressed' &&
      input.changedButton === 'primary' &&
      (input.modifiers & InputModifiers.control) !== 0
    ) {
      this.pressed = input.position;
      return 'capture';
    }
    const pressed = this.pressed;
    if (!pressed) {
      return 'ignored';
    }
    if (input.kind === 'released' || input.kind === 'canceled') {
      this.pressed = undefined;
      if (
        input.kind === 'released' &&
        Math.hypot(pressed.x - input.position.x, pressed.y - input.position.y) <= clickReach
      ) {
        this.toggle(input.position);
      }
      return 'release';
    }
    return 'handled';
  }

  /** Takes Delete for the newest marker. */
  override onKey(input: KeyInputEvent): ModifierResult {
    if (input.kind !== 'pressed' || input.key !== 'Delete' || this.feed.markers.length === 0) {
      return 'ignored';
    }
    this.feed.removeNewestMarker();
    this.interaction?.chart.invalidate();
    return 'handled';
  }

  /** Forgets a click that was not finished. */
  override onCaptureLost(): void {
    this.pressed = undefined;
  }

  private toggle(position: Point): void {
    const chart = this.interaction?.chart;
    const pane = chart?.currentLayout?.panes[0];
    const axis = chart?.horizontalAxes[0];
    if (!chart || !pane || !axis) {
      return;
    }
    const transform = axis.createTransform(pane.x, pane.width);
    const along = transform.toData(position.x);
    const near = Math.abs(transform.toData(position.x + reach) - along);
    if (!this.feed.removeMarkerNear(along, near)) {
      this.feed.addMarker(along);
    }
    chart.invalidate();
  }
}
