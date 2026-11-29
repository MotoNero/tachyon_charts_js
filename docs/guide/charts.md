# Chart types

Statistics, science, instruments, finance, project plans, polygons, rasters and colormaps.

## Statistics

![Three samples as box plots with outliers and as violins](../images/box-and-violin.png)
![A histogram of a skewed sample, the bins after Freedman and Diaconis](../images/histogram.png)

Histograms, box plots and violins as in the .NET version. `computeHistogram` bins values with the rules of NumPy
(a fixed count or width, Sturges, Freedman-Diaconis), and `BarSeries.fromHistogram` draws the bins. `BoxPlotSeries`
shows quartiles, whiskers within 1.5 interquartile ranges and the outliers; `ViolinSeries` the mirrored density of
each sample, a kernel density estimate with the bandwidth of Scott, with a line at the median. Samples stand at the
places of a category axis.

```ts
import { BarSeries, BoxPlotSeries, computeHistogram, ViolinSeries } from '@tachyon-charts/core';

builder.addSeries((x, y) => BarSeries.fromHistogram(computeHistogram(values, 'freedmanDiaconis'), x, y));
builder.addSeries((x, y) => new BoxPlotSeries([first, second, third], x, y));
builder.addSeries((x, y) => new ViolinSeries([first, second, third], x, y));
```

## Error bars and stems

![Thirteen measured values with error bars of five sizes and caps; one value is missing](../images/error-bars.png)

![Fading pulses as stems with round heads from the zero line](../images/stems.png)

`ErrorBarSeries` shows measured values with their errors below and above: a line with caps and a point at the value;
a missing value leaves a gap. `StemSeries` draws a line from a baseline to each point with a round head, as for the
samples of a signal. Both lie on whole pixels, so all renderers agree.

```ts
import { ErrorBarSeries, StemSeries } from '@tachyon-charts/core';

builder.addSeries((x, y) => new ErrorBarSeries(values, lower, upper, x, y));
builder.addSeries((x, y) => Object.assign(new StemSeries(samples, x, y), { baseline: 0, headSize: 6 }));
```

## Polar and radar charts

![A radar chart of two products over six qualities](../images/radar.png)

`PolarSeries` draws points by angle and radius, 0 degrees up and clockwise, as an area, a line, markers or all of
them; `PolarSeries.radar` makes a closed polygon with one corner per category. `createPolarChart` sets up hidden axes
for the angle and the radius and a `PolarGridOverlay` of rings and spokes; `RadialZoomModifier` zooms the radius
around the middle.

```ts
import { createPolarChart, DoubleRange, PolarSeries } from '@tachyon-charts/core';

const { chart, angle, radial } = createPolarChart(textEngine, new DoubleRange(0, 100), ['Speed', 'Price', 'Quality']);
chart.addSeries(PolarSeries.radar([80, 60, 90], angle, radial));
```

With a chart builder, `polar`, `smith`, `ternary` and `parallelCoordinates` set up the hidden axes, the grid and the
interactions in one call:

```ts
import { parallelCoordinates, polar, PolarSeries, smith, ternary } from '@tachyon-charts/core';

polar(builder, 100, ['Speed', 'Price', 'Quality'], (x, y) => PolarSeries.radar([80, 60, 90], x, y));
smith(builder, resistance, reactance, 100); // the marker at point 100
ternary(builder, a, b, c, ['Sand', 'Silt', 'Clay']);
parallelCoordinates(builder, columns, ['V', 'A', '°C']);
```

## Smith charts

![A series circuit of 20 ohms swept from capacitive to inductive on a Smith chart, one point marked](../images/smith.png)

`SmithSeries` draws impedances, given as resistance and reactance in ohms, at their reflection coefficient relative to
a reference impedance (50 ohms by default). `createSmithChart` sets up hidden axes and a `SmithGridOverlay` of the
circles of constant resistance and the arcs of constant reactance, normalized or in ohms (`showsOhms`).
`SmithMarkerOverlay` marks one point with its impedance, reflection coefficient and standing wave ratio;
`SmithMarkerModifier` moves it to the point next to the pointer while the button is held. With `ChartBuilder`, add the
modifier with `addModifier`: a description with modifiers gets exactly these in the chart element, one without gets the
usual zooming, panning, crosshair and tooltip.

```ts
import { createSmithChart, SmithMarkerOverlay, SmithSeries } from '@tachyon-charts/core';

const { chart, x, y } = createSmithChart(textEngine);
const series = new SmithSeries(resistance, reactance, x, y);
chart.addSeries(series);
chart.addOverlay(new SmithMarkerOverlay(series, 0));
```

## Ternary charts and parallel coordinates

![2000 rows of six measures on parallel axes](../images/parallel-coordinates.png)

`TernarySeries` places points of three parts, A at the top, B bottom left and C bottom right; the parts need not add
up to 1. `TernaryGridOverlay` draws the triangle with lines every 20 % and the names of the corners.
`ParallelCoordinatesSeries` draws one line per row across one vertical axis per measure, translucent so that the
density shows; `ParallelAxesOverlay` names the axes with their ranges, and `ParallelAxesModifier` moves an axis
dragged at its name, keeps only the rows of a range dragged along an axis and shows all rows again on a double click.

```ts
import { ParallelAxesModifier, ParallelAxesOverlay, ParallelCoordinatesSeries } from '@tachyon-charts/core';

builder
  .xAxis((a) => a.numeric('x').range(0, 1).hidden())
  .yAxis((a) => a.numeric('y').range(0, 1).hidden())
  .addSeries((x, y) => new ParallelCoordinatesSeries(columns, x, y))
  .addOverlay((chart) => new ParallelAxesOverlay(chart.series[0] as ParallelCoordinatesSeries, names))
  .addModifier(() => new ParallelAxesModifier());
```

## Oscilloscope

![Four channels of an oscilloscope with graticule, scales, trigger markers and measurements](../images/oscilloscope.png)

`ScopeDisplay` holds the state of an oscilloscope: channels with volts per division and position, time per division,
time offset, trigger level and persistence (off, variable, infinite or color grade). Each channel measures its
waveform: peak to peak, RMS, mean and frequency. `ScopeTrigger` finds a rising, falling or either edge with
hysteresis in a record of samples, in auto, normal or single mode, and shows the record with the edge at time 0.
`oscilloscope(builder, display)` describes the chart: the graticule with ten by eight divisions, scales and
measurements in the chart language, markers of the channels and the trigger. Dragging at the left moves a channel,
at the right the trigger level, elsewhere the time; the wheel steps the time base 1-2-5, over a scale, at the left
edge or with Ctrl the volts per division.

```ts
import { ChartBuilder, oscilloscope, ScopeDisplay, ScopeTrigger } from '@tachyon-charts/core';

const display = new ScopeDisplay();
display.timePerDivision = 5e-4;
display.addChannel();
const trigger = new ScopeTrigger(display);
element.chart = oscilloscope(new ChartBuilder(), display);
// For every record of samples, one microsecond apart:
trigger.process(1e-6, [samples]);
```

## Spectrum analyzer

![A spectrum of noise and three carriers with the density of 60 traces, a mask and the peak marker](../images/spectrum.png)

`SpectrumDisplay` holds the state of a spectrum analyzer: span, reference level and dB per division, the trace and
its max hold, the density of all traces so far, the marker on the peak or at a frequency, up to five further markers,
and a `FrequencyMask` whose worst violation it reports. Each trace also goes into a history of 1024 columns by
400 rows. `spectrum(builder, display)` describes the chart with graticule, mask, markers and readouts; the wheel
zooms the frequencies, at the left edge it steps the dB per division and with Ctrl the reference level; dragging
moves the frequencies or, at the mask, the mask; a click sets the marker, Ctrl+click adds or removes one.
`spectrumHistory(builder, display)` shows the history as a waterfall in Inferno, the newest spectrum at the top, over
the same frequencies; in the configurator the history stands alone or in a second chart below the trace.

```ts
import { ChartBuilder, FrequencyMask, spectrum, SpectrumDisplay } from '@tachyon-charts/core';

const display = new SpectrumDisplay();
display.mask = new FrequencyMask([0, 3e6, 3.2e6, 1e7], [-5, -5, -25, -25]);
display.showsDensity = true;
display.setView(0, 1e7, 0);
element.chart = spectrum(new ChartBuilder(), display);
display.setTrace(frequencies, levels); // for every new trace
```

## Network analyzer

![S21 and S11 of a band-pass filter with limit lines, markers and their table](../images/network.png)

`NetworkDisplay` holds the traces of a network analyzer, such as S21 and S11, as complex responses over frequency,
shown as magnitude in dB or as phase in degrees. Each trace has limit lines, slanted or flat, below or above which it
has to stay, and reports PASS or FAIL; markers read every trace at their frequency. `networkAnalyzer(builder,
display, start, stop, minimum, maximum)` describes the chart with frequency in hertz and the level in dB;
`NetworkMarkerModifier` drags a marker, Ctrl+click adds or removes one.

```ts
import { ChartBuilder, networkAnalyzer, NetworkDisplay, NetworkMarkerModifier, ZoomPanModifier } from '@tachyon-charts/core';

const display = new NetworkDisplay();
const s21 = display.addTrace('S21');
s21.setSweep(frequencies, responses); // responses as { re, im }
s21.addLimit({ kind: 'minimum', startFrequency: 1.45e9, startLevel: -1, stopFrequency: 1.55e9, stopLevel: -1 });
display.addMarker(1.5e9);
element.chart = networkAnalyzer(new ChartBuilder(), display, 1e9, 2e9, -70, 5)
  .addModifier(() => new ZoomPanModifier())
  .addModifier(() => new NetworkMarkerModifier(display));
```

## Sweep and stepping monitors

![Two ECG leads, the pulse and the breath of a patient monitor, the trace writing over the previous page](../images/sweep.png)

`SweepData` keeps samples of several channels in a ring and shows them in a window of fixed length, as a patient
monitor does: in `sweep` mode the trace writes from the left over the previous page with a small gap ahead of it, in
`stepping` mode the window starts empty when the trace reaches the right edge. `SweepSeries` draws one channel with
the lowest and highest value of each pixel column, so steep edges such as the QRS complex stay whole at any rate.
`sweep(builder, data, ranges, titles)` describes one pane per channel. Series such as these, Smith, ternary and
parallel coordinates take their colors from the palette of the theme.

```ts
import { ChartBuilder, DoubleRange, sweep, SweepData } from '@tachyon-charts/core';

const data = new SweepData(2, 25_000 * 7, 6); // two channels, seven seconds of samples, a window of six
element.chart = sweep(new ChartBuilder(), data, [new DoubleRange(-0.6, 1.4), new DoubleRange(-1, 1)], ['ECG', 'Resp']);
data.append(times, values); // values of all channels, sample after sample
```

## Pie and donut charts

![The power mix as a pie with one slice pulled out and labels inside and outside](../images/pie.png)

`PieSeries` draws one slice per value from the top clockwise, with a small gap and soft edges; an inner radius makes a
donut. Labels show name and percent, the name, the percent or the value: inside a slice when it is wide enough,
otherwise outside on lines, spread so that they do not overlap. The pointer lights a slice up and shows its value and
share, a click pulls it out and a second click back. The slices take the colors of the theme unless given their own.

```ts
import { ChartBuilder, pie } from '@tachyon-charts/core';

element.chart = pie(new ChartBuilder().title('Power mix'), [32, 18, 15], ['Wind', 'Solar', 'Gas'], (series) => {
  series.innerRadius = 0.55;
});
```

## Candles and OHLC bars

![A share price of 90 days as candles with volume below](../images/candles.png)

`CandleData` keeps the open, high, low, close and volume of each period in the order of time; the last candle can
change while its period runs (`updateLast`, `addTick`). `CandleSeries` draws them as candles, hollow or filled, or as
OHLC bars; zoomed out, periods narrower than three pixels merge into one column, so the high and the low of every
period stay visible. `VolumeSeries` draws the volume in the colors of the candles. `candles(builder, data)` adds a
readout of the candle under the pointer, or of the last one.

```ts
import { CandleData, candles, ChartBuilder, CrosshairModifier, volume, ZoomPanModifier } from '@tachyon-charts/core';

const data = new CandleData();
data.append(Date.UTC(2024, 0, 2), 100, 101.2, 99.5, 100.8, 18_000);
const builder = new ChartBuilder()
  .xAxis((a) => a.dateTime('time'))
  .yAxis((a) => a.numeric('price').autoRange())
  .yAxis((a) => a.numeric('volume').autoRange().pane(1, 0.3));
candles(builder, data, (series) => (series.style = 'candles'), 'price');
element.chart = volume(builder, data, 'volume')
  .addModifier(() => new ZoomPanModifier())
  .addModifier(() => new CrosshairModifier());
```

## Market profile

![Candles of 200 days with the volume per price level of the second half beside them](../images/market-profile.png)

`VolumeProfileSeries` spreads the volume of each visible candle evenly over the price levels from its low to its
high and draws the levels as bars from the side of the plot: the point of control, the level with the most volume,
stands out, the value area around it with 70 % of the volume less. Zooming and panning change the visible candles, and
the profile follows; the pointer on a bar shows its prices, volume and share. `volumeProfile(builder, data, configure,
yAxis)` describes it.

```ts
import { candles, volumeProfile } from '@tachyon-charts/core';

candles(builder, data, undefined, 'price');
volumeProfile(builder, data, (profile) => (profile.levels = 40), 'price');
```

## Axis breaks and time gaps

![A peak near 1000 and small values below 45 on one axis with a break between them](../images/scale-break.png)

A numeric axis leaves out ranges with `breaks`: a break keeps one hundredth of its length for its mark, the values
after it move up, and no tick lies inside it. A time axis leaves out intervals such as nights or weekends with
`gaps` and a `TimeGapMap`; `TimeGapMap.weekends` builds the weekends of a time zone. Breaks and gaps are marked on the
axis and across the plot; zooming, panning and the values under the pointer go across them.

```ts
import { DoubleRange, TimeGapMap } from '@tachyon-charts/core';

builder.yAxis((a) => a.numeric('y').range(0, 1010).breaks(new DoubleRange(45, 960)));
builder.xAxis((a) => a.dateTime('time').autoRange().gaps(TimeGapMap.weekends(first, last, 'Europe/Berlin')));
```

## Gantt charts

![A test plan of three stations with linked steps, group bars and two milestones](../images/gantt.png)

`GanttData` holds rows in groups, tasks from start to end, milestones where start and end are equal, and
dependencies. `GanttSeries` draws the tasks as bars in their rows, each group as a thin bar over its span above its
rows, milestones as diamonds; bars narrower than a pixel merge, so 100 000 tasks stay fast. `gantt(builder, data)` puts
the lines on an inverted category axis and adds the labels inside the bars, the arrows of the dependencies, the start,
end and duration of the task under the pointer, and a click on a group that collapses or opens it.

```ts
import { ChartBuilder, gantt, GanttData, ZoomPanModifier } from '@tachyon-charts/core';

const data = new GanttData();
const row = data.addRow('Cold start', 'Climate chamber');
const first = data.add({ row, start: Date.UTC(2026, 2, 2), end: Date.UTC(2026, 2, 4), label: 'Cold start' });
const builder = new ChartBuilder().xAxis((a) => a.dateTime('time').autoRange());
element.chart = gantt(builder, data).addModifier(() => new ZoomPanModifier());
```

## Polygons and heatmaps in an area

![A ring, a star and an island with two lakes as filled polygons with outlines](../images/polygons.png)

`Polygon` holds an outer `PolygonRing` and holes, with a name and a color of its own if wanted; `contains` tells
whether a point lies inside. `PolygonSeries` fills the polygons in the colors of the palette, cut into triangles with
the holes joined in, and draws their outlines; the pointer finds the polygon under it, 10 000 of them included.
`polygons(builder, shapes, configure)` describes them. A heatmap keeps only the cells inside a `mask` of polygons,
for example a measurement inside a region:

![A measured field shown only inside a wobbly region with a lake](../images/heatmap-in-an-area.png)

```ts
import { HeatmapSeries, Polygon, PolygonRing, polygons } from '@tachyon-charts/core';

const region = new Polygon(new PolygonRing(outerX, outerY), [new PolygonRing(lakeX, lakeY)], 'Region');
builder.addSeries((x, y, axis) => Object.assign(new HeatmapSeries(data, x, y, axis('color')), { mask: [region] }));
polygons(builder, [region], (series) => (series.fillAlpha = 0));
```

## Rasters and colormaps

![A field of 400 x 300 cells with two peaks and a valley in the colormap Inferno](../images/raster.png)

`RasterSeries` draws a grid of float values in a colormap: Viridis, Inferno, Magma, Plasma, Turbo and Grayscale, the
same tables as the .NET version. NaN cells stay transparent. The value range is set by the chart, on a linear or a
logarithmic scale; zoomed out, cells are averaged, zoomed in, each cell is a sharp square.

```ts
import { Colormap, DoubleRange, RasterSeries } from '@tachyon-charts/core';

builder.addSeries((x, y) => {
  const series = new RasterSeries(x, y);
  series.colormap = Colormap.builtIn('Inferno');
  series.valueRange = new DoubleRange(-0.5, 1);
  series.setValues(values, 400, 300, { left: -5, right: 5, bottom: -3.75, top: 3.75 });
  return series;
});
```

### Heatmaps and color axes

![A heatmap of 4096 × 4096 cells with a gap, colored by Inferno, with the color bar of its axis](../images/heatmap.png)

`HeatmapSeries` shows a grid of values (`HeatmapData`) in the colors of a `ColorAxis`: a color bar beside the plot
with the ticks of the values, which follows the data, can be logarithmic, and has colors for missing values and values
outside its range. Cells have equal steps or edges of their own. With equal cells on linear axes the GPU picks the cells
from one texture of all values, so that zooming and panning upload nothing; other grids and logarithmic axes are
sampled per pixel. Zooming the plot leaves the color axis alone; the wheel over the color bar changes its range.

```ts
import { ColorAxis, HeatmapData, HeatmapSeries } from '@tachyon-charts/core';

const data = new HeatmapData(4096, 4096);
data.setValues(values);
builder
  .yAxis((a) => a.numeric('y'))
  .yAxis((a) => a.color('Inferno', 'values'))
  .addSeries((x, y, axis) => new HeatmapSeries(data, x, y, axis('values') as ColorAxis));
```

### Scatter density

![50 million points in four clusters as a density map, counts on a logarithmic Inferno scale](../images/scatter-density.png)

A `ScatterSeries` with a `densityAxis` turns from markers into a density map when the plot is full of points: the
points are counted per pixel and drawn in the colors of the color axis. In the mode `auto` (the default) a sample of
the points decides, from `densityThreshold` visible points per pixel; zoomed in far enough, the markers come back, so
that single points stay visible. `mode` set to `markers` or `density` keeps one of both. The counting runs again only
when the data or the view changed.

```ts
import { ColorAxis, ScatterSeries } from '@tachyon-charts/core';

builder
  .yAxis((a) => a.numeric('y'))
  .yAxis((a) => a.color('Inferno', 'density'))
  .addSeries((x, y, axis) => {
    const series = new ScatterSeries(points, x, y);
    const density = axis('density') as ColorAxis;
    density.isLogarithmic = true;
    density.belowColor = { r: 0, g: 0, b: 0, a: 0 };
    series.densityAxis = density;
    return series;
  });
```

### Spectrograms

![A spectrogram of a sweeping tone with an overtone and pauses, in the colormap Plasma](../images/spectrogram.png)

`SpectrogramSeries` draws a waterfall of rows (`SpectrogramData`, a ring that keeps the newest rows): frequencies along
X, time along Y, the newest row at 0. A new row reaches the GPU as one row of a ring texture, and the shader turns the
ring, so nothing else moves in memory; a pixel over several cells shows their maximum, so that narrow lines stay
visible. 4096 × 4096 cells with a new row every frame draw at 60 FPS while zooming, with WebGPU and with WebGL 2.

```ts
import { ColorAxis, SpectrogramData, SpectrogramSeries } from '@tachyon-charts/core';

const data = new SpectrogramData(4096, 4096);
builder
  .yAxis((a) => a.numeric('y').range(-4096, 0))
  .yAxis((a) => a.color('Plasma', 'values'))
  .addSeries((x, y, axis) => new SpectrogramSeries(data, x, y, axis('values') as ColorAxis));
data.appendRow(spectrum);
```

### Contours

![Height lines over filled bands with their values along the lines](../images/contour.png)

`ContourSeries` draws the isolines of a grid (`HeatmapData`, the samples in the middle of the cells), found with
marching squares as in the .NET version, optionally over filled bands in the colors of its color axis. With
`showsLabels` the lines carry their values: along the line, upright, on a plate that hides the line beneath, at most
one per level and tile of the screen and never on top of each other; zooming and panning move them along.

```ts
import { ColorAxis, ContourSeries } from '@tachyon-charts/core';

builder
  .yAxis((a) => a.color('Viridis', 'values'))
  .addSeries((x, y, axis) =>
    Object.assign(new ContourSeries(data, x, y, axis('values') as ColorAxis), { isFilled: true, showsLabels: true }),
  );
```
