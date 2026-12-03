# Export

PNG, SVG, CSV and video in the browser, PNG and SVG in Node.js.

## Export

![An area chart exported as PNG at 192 dpi](../images/export.png)

A chart becomes a file as in the .NET version, and the display stays as it is:

- **PNG** with the renderer of the chart, at any size and resolution, with the resolution in the file, so that a
  picture of 300 dpi prints at its size.
- **SVG** with lines, shapes and markers as vectors and text and rasters as pictures of at least 288 dpi.
- **CSV** of the data in the visible ranges, for every kind of chart: one header over all series, then a row per value
  with the name of the series and the columns of its kind, such as x and y of lines, value and layer of bars, open, high,
  low and close of candles, name and share of the slices of a pie, x, y and value of the cells of heatmaps and rasters,
  or object, x, y, z and value of a 3D scene. Times are written as the cursor shows them, categories by their names,
  missing values as empty cells. Lines of large files read the exact values of the visible range from their worker
  first. More than five million rows ask to zoom in instead.
- **Video** as WebM, sharp at its own size (1920 × 1080 and 12 Mbit/s by default, `scale` draws the chart as on a
  scaled screen): the browser encodes each frame at its exact time (VP9, else AV1), so the video plays evenly however
  long a frame takes. A video of fixed length takes `duration`, `step` moves a range or appends data before each
  frame, `onProgress` reports the share done; `startRecording` records the chart as people use it until `stop()`.

```ts
const png = await chart.exportPng({ width: 1200, height: 800, dpi: 300 });
const svg = await chart.exportSvg({ width: 1200, height: 800 });
const csv = await chart.exportCsv();
const video = await chart.recordVideo({ duration: 5, step: (frame, seconds) => moveTo(seconds) });
const recording = await chart.startRecording({ width: 1920, height: 1080 });
// ... people use the chart ...
const recorded = await recording.stop();
```

`chartToPng`, `chartToSvg`, `chartToCsv` and `recordChartVideo` of `@tachyon-charts/render-canvas` do the same for a
chart of your own. The showroom exports the page shown with the buttons in its header.

### Export in Node.js

![A day of temperatures exported in Node.js as PNG at 192 dpi, with a bold title](../images/node-export.png)

`@tachyon-charts/node` writes charts as PNG and SVG on a server or in a script, without a browser and without native
modules: a 2D canvas in plain TypeScript stands in for the one of the browser, so the Canvas 2D renderer draws the
same picture as in a page, and the PNG comes from the deflate of Node.js. The fonts of the package load as a chart asks
for them, bold, italic and Roboto Slab as well as the symbols of `@tachyon-charts/icons`. `examples/node-export` writes
a chart in both formats.

```ts
import { writeFileSync } from 'node:fs';
import { ChartBuilder } from '@tachyon-charts/core';
import { nodeTextEngine, renderChartToPng, renderChartToSvg } from '@tachyon-charts/node';

const chart = new ChartBuilder().title('Temperature').addLine(readings).toDefinition().build(nodeTextEngine()).surface;
writeFileSync('chart.png', await renderChartToPng(chart, { width: 800, height: 450, dpi: 192 }));
writeFileSync('chart.svg', await renderChartToSvg(chart, { width: 800, height: 450 }));
```
