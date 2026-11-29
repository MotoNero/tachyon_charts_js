# Showroom and configurator

Every feature on a page, and charts built without code.

## Showroom

![The showroom: a navigation of all chart types at the left, a sine line in the theme Instrument at the right](../images/showroom.png)

`examples/showroom` shows every feature on a page of its own, as the showroom of the .NET version: lines, scatter,
areas, bars and statistics, axes and themes, data from workers and files larger than memory, rasters and densities,
interaction, legends, annotations and drawings, finance, science charts, instruments, 3D charts, medical images and
maps. A theme and the language of the axes can be chosen at the top for all pages; each page exports as PNG, SVG, CSV
or video and opens in the configurator. The pages of 3D charts and of large files load when they are first opened.

## Configurator

![The configurator: templates at the left, a sine line in the middle with its TypeScript code below, the parameters of the series and the interactions at the right](../images/configurator.png)

`examples/configurator` builds a chart without writing code: choose a template or start a new chart, pick the type of
each series, its sample data and parameters, the interactions and a legend. The code of the chart shows below it in
TypeScript or JavaScript, ready to copy; the preview runs exactly this code, so the copied code draws the same chart.
Descriptions save and open as `.chart.json`, the same format as the configurator of the .NET version, with their
annotations, fonts, own themes, an overview below the chart and linked charts. Every showroom page has a link
**Open in configurator** to the same chart there.
3D series of a chart share one scene with the camera, the ranges and titles of the box and cut planes; medical
images come with their window, measurements and linked planes; maps with their projection and tiles. Live charts, such as a running oscilloscope, a spectrum analyzer or a patient monitor, take a list as second
argument: `describeChart(builder, running)` puts the functions that stop their data into it. Data from files, such as
the line from a large file (`largeModule`), are awaited: the sample writes its test file once into the private files of
the page (OPFS), and `describeChart` is then `async`.

```ts
import { applyChartSpec, ChartCatalog, chartCode, coreModule, medicalModule, readChartSpec } from '@tachyon-charts/configurator';

const catalog = new ChartCatalog([coreModule, medicalModule]);
const spec = readChartSpec(json);
const code = chartCode(spec, catalog, 'typescript');
await catalog.load(spec); // the packages of the modules the chart needs, such as medical images
element.chart = await applyChartSpec(spec, catalog, new ChartBuilder());
```
