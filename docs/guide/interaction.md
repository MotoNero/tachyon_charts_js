# Interaction and annotations

Pointer, zoom and pan, selection and measuring, legends, annotations, drawing tools, linked charts.

## Interaction

![A crosshair with the values of two lines beside it and the values of both axes at its lines](../images/crosshair-values.png)

The wheel zooms around the pointer, dragging pans, Ctrl and drag zooms into a rectangle, dragging an axis moves it and
Shift scales it, arrows and + and − move and zoom, Home or a double click shows all data again, Ctrl+Z and Ctrl+Y undo
and redo, and two fingers pan and pinch. A crosshair shows the values of the axes and of all series, a tooltip reports
the nearest point. The interactions are modifiers in a pipeline, the same as in the .NET version, and
`bindChartInput` from `@tachyon-charts/element` feeds them the pointer, wheel and key events of a canvas:

```ts
const pipeline = new ModifierPipeline();
pipeline.interaction = new ChartInteraction(chart);
pipeline.add(new ZoomPanModifier());
pipeline.add(new RubberBandZoomModifier());
pipeline.add(new CrosshairModifier());
bindChartInput(canvas, pipeline);
```

![The live chart with its diagnostics in the corner: frames per second, frame times, draw calls, points and uploads](../images/diagnostics.png)

`DiagnosticsModifier` shows the numbers of the frames in the corner of the plot with F12, as in the .NET version:
frames per second, the median and the 99th percentile of the time between frames, the time of the CPU, draw calls,
points drawn and in the data, the bytes uploaded per frame and the backend; `chart.showDiagnostics` switches them from
code. The showroom page "Live chart (interactive)" has them.

## Selecting and measuring

![Points of a scatter chart marked inside a lasso](../images/selection.png)
![Two measuring cursors on a sine with the distances in X and Y, the frequency and the slope](../images/measure-cursors.png)

`SelectionModifier` selects points while Shift is held: in a rectangle, in a drawn lasso (`mode = 'lasso'`) or the
nearest one to a click (`'point'`); it marks them and reports them by series and number (`selection`,
`onSelectionChanged`), Escape takes the selection back. `chart.selectPoints(outline)` and `chart.readPoints(selection)`
do the same from code. `MeasureCursorModifier` places two cursors with Alt and a drag and shows ΔX, ΔY, 1/ΔX and the
slope beside them; a drag near a cursor moves it, Escape hides both. While Ctrl and a drag zoom into a rectangle, the
chart shows the rectangle as a preview (`chart.zoomRectangle`).

```ts
const selection = new SelectionModifier();
selection.mode = 'lasso';
selection.onSelectionChanged = (items) => console.log(chart.readPoints(items));
pipeline.add(selection);
pipeline.add(new MeasureCursorModifier());
```

## Chart groups and overview

![A chart of a slow sine above an overview that frames the window the chart shows](../images/overview.png)

Charts described with the same `group(name)` show the same X range: zooming or panning one moves all, their plots
start and end at the same places however wide the numbers of their axes are, and the crosshair of one draws its line
in all others. An overview chart with `OverviewModifier.of(name)` shades what lies outside the window of the first
chart of the group; dragging the window moves it, dragging an edge scales it, a press beside it centers it there.
`ChartGroup.get(name)` adds and removes charts by hand and reports the crosshair (`onCursorMoved`).

```ts
chart.chart = new ChartBuilder()
  .xAxis((a) => a.numeric('x').range(3, 6))
  .yAxis((a) => a.numeric('y').autoRange())
  .addLine(signal)
  .group('signal');
overview.chart = new ChartBuilder()
  .xAxis((a) => a.numeric('x').autoRange())
  .yAxis((a) => a.numeric('y').autoRange())
  .addLine(signal)
  .addModifier(() => OverviewModifier.of('signal'));
```

## Values at the axis, at points and at the pointer

![Three temperatures with plates of their newest values at the right axis](../images/last-value.png)
![Grouped bars and a target line with their values above them](../images/value-labels.png)
![A line at the pointer with the value of each of three lines beside its point](../images/rollover.png)

`lastValue()` on a line puts a plate with its newest value at the axis, in the color of the line; plates that meet
move apart and a value outside the view sticks to the edge. `values()` on a line and `showsValues` on any series write
the values beside the points, above grouped bars and in the middle of stacked ones, and the closing price above each
candle, leaving out labels that would overlap. `RolloverModifier` draws a line at the pointer with the value of every series there, stacked where they meet;
a `CrosshairModifier` with `showsValues` lists them in a box beside the cross.

```ts
builder
  .addLine(inlet, (s) => s.name('Inlet').lastValue())
  .addLine(target, (s) => s.name('Target').values())
  .addModifier(() => new RolloverModifier());
```

## Legends

![A test bench with a legend of temperatures in the plot and a legend of pressures below it](../images/legends.png)

`legend(configure)` adds a legend of all series or of the named ones, with a title if wanted, in a corner of the plot
or beside, above or below it, where it takes room from the plot; a chart can have several. The pointer on a row
highlights its series, a line grows by 1.5 units, and a click switches the series off and on. `LegendModifier` does
this for a chart without a description, and adds a legend in the top right corner if the chart has none.

```ts
builder
  .legend((l) => l.title('Temperatures').series('Inlet', 'Core', 'Outlet').place('topLeft'))
  .legend((l) => l.title('Pressures').series('Pump', 'Filter', 'Valve').place('bottom'));
```

## Annotations

![Lines, a band, a box, a trend and a turned note with labels on plates, icons and dashes](../images/annotations.png)

Annotations mark places of the data: `HorizontalLineAnnotation` and `VerticalLineAnnotation` across the plot,
`BandAnnotation` between two values, `BoxAnnotation` between two corners, `TextAnnotation`, `LineAnnotation`,
`ArrowAnnotation`, `MarkerAnnotation` and `ImageAnnotation`. An `appearance` places a label at the start, the middle or
the end, before or after the line, level, along the line or turned by an angle, on a plate of its own color with a
frame and a sign (warning, info, arrow, marker), and draws lines dashed or dotted. With `AnnotationEditModifier`,
editable annotations move and resize with the pointer, Delete removes the chosen one, Ctrl+Z and Ctrl+Y undo and redo.

```ts
import { AnnotationEditModifier, HorizontalLineAnnotation } from '@tachyon-charts/core';

builder
  .addOverlay((chart) =>
    Object.assign(new HorizontalLineAnnotation(chart.panes[0].axes[0]), {
      y: 1.1,
      label: 'Upper limit',
      isEditable: true,
      appearance: { labelPlace: 'end', labelIcon: 'warning', dash: 'dashed' },
    }),
  )
  .addModifier(() => new AnnotationEditModifier());
```

## Symbols at annotations

![Three annotations with a thermostat, a bolt and a wrench before their labels](../images/annotation-symbols.png)

`@tachyon-charts/icons` brings the Material Symbols (Apache License 2.0): `MaterialSymbols.symbol(name, size)` puts one
before the text of a label. The font of about 10 MB loads only when a chart first draws a symbol.

```ts
import { MaterialSymbols } from '@tachyon-charts/icons';

annotation.appearance = { labelSymbol: MaterialSymbols.symbol('thermostat') };
```

## Drawing tools

![Candles with a Fibonacci retracement, a trend channel, a pitchfork and an XABCD pattern](../images/drawings.png)

`drawings(builder)` adds a `DrawingLayer` with the tools of technical analysis and the `DrawingModifier` that draws
with them: keys 1 to 9 choose trend line, Fibonacci retracement, Fibonacci extension, trend channel, pitchfork, Elliott
wave, XABCD pattern, head and shoulders and brush; clicks place the points, the brush follows a drag. A drag on a
drawing moves it, on a point of the chosen one moves the point; Delete removes it, Escape or 0 stops the tool, and
every change is a step of the undo chain (Ctrl+Z with `KeyboardNavigationModifier`). `save()` writes the drawings as
JSON and `load()` reads them back, in the same format as the .NET version.

```ts
import { candles, Drawing, drawings, KeyboardNavigationModifier } from '@tachyon-charts/core';

candles(builder, prices);
drawings(builder, (layer) => {
  layer.add(new Drawing('trendLine', [{ x: start, y: 98 }, { x: end, y: 104 }]));
  layer.onCompleted = () => localStorage.setItem('drawings', layer.save());
}).addModifier(() => new KeyboardNavigationModifier());
```
